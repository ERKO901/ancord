# Anonymita: co je potřeba dodělat v klientu

**Stav (2026-12-18):** server je hotový: Worker má `/connect` (výběr nodu, failover a relay jedním požadavkem), relay `/relay/<node_id>` a `/route?exclude=`, node zahazuje IP hlavičky. **Klient zatím nic z toho nepoužívá.** Pořád se připojuje přímo na `wss://node-<id>/client` a všechno posílá jedním spojením, takže operátor gateway nodu dál vidí IP uživatele, jeho adresu i všechny jeho konverzace. Dokud se neudělá aspoň bod 1, serverová změna nic nechrání.

Týká se jen klientského kódu: jádra `node/crates/ancord-core` (síť a `online`), CLI `node/crates/ancord-cli` a aplikace `client/src-tauri` (desktop i Android). Milník D9 (`ARCHITECTURE.md` §13.14). Pozadí: `ARCHITECTURE.md` §4, `spec/PROTOCOL.md` §8, §8.2 a §8.3, `spec/THREAT_MODEL.md` §6.

## Co dodělat (přehled)

**1. Relay: povinné, nejdřív** (§1)
- [ ] `ancord-core::net`: `connect_url()` a `connect_via_worker()` (`/connect`, ticket z hlaviček odpovědi), výčet `Transport { Relay, Direct }` místo `url_for` v `connect_any`, `default_url` → `direct_url` (jen vývoj)
- [ ] rozlišit chyby `/connect` `502` / `503` / `426` / `404` a selhání kanálu (znovu s odstupem, znovu s `exclude`, nezkoušet znovu)
- [ ] `client/src-tauri/src/net.rs`: `NetConfig.transport`, release jen relay, `build.rs` odmítne release s `ANCORD_NODE_URL`
- [ ] `ConnectionIssue::RelayRejected` v `classify`
- [ ] `e2e.rs` přes relay (`wrangler dev`) místo lokálního forwardu
- [ ] `ancord-cli`: výchozí relay, `--via` jen pro testy a s varováním, e2e B1–B3 aspoň jednou přes relay
- [ ] testy a kritéria z §1.4

**2. Kompartmenty: povinné** (§2)
- [ ] `ancord-core::online`: `Compartment { Profile, Conversations, OneShot }`, `Link`, rozdělit `attach` na `attach_profile` a `attach_conversations`, `start` jen na `OneShot`, chyba při operaci na špatném spojení
- [ ] `handle` zahodí rámce pro mailboxy mimo kompartment
- [ ] rozdělit podle kompartmentu `keepalives()`, `message_status`, odesílací frontu
- [ ] `client/src-tauri/src/net.rs`: místo jedné síťové úlohy jedno spojení na kompartment, stav ratchetu dál vlastní jediná úloha
- [ ] `conversations_per_link` (desktop 1, Android 4), stálé náhodné skupiny uložené v úložišti, volba v nastavení
- [ ] každý kompartment vlastní `ek` a `/connect` s `exclude=` (mimo Tor), paměť „kompartment → node“
- [ ] náhodné prodlevy: připojování 0–3 s, nový mailbox 30 s – 5 min, ping 25 s ± 5 s, vlastní backoff na kompartment
- [ ] `sync_once` (Android) s kompartmenty v limitu
- [ ] testy a kritéria z §2.5

**3. Push: spolu s D7** (§4)
- [ ] UnifiedPush endpoint zvlášť pro každý `push_id`
- [ ] registrace zvlášť, v náhodném pořadí a s prodlevami; po wake připojit všechny kompartmenty

**4. Tor: volitelný režim** (§3)
- [ ] `arti-client`, `TorClient`, stav v UI, volba v nastavení (výchozí vypnuto)
- [ ] `IsolationToken` na kompartment, žádné DNS mimo Tor, fail closed (i `sync_once`)
- [ ] vlastní TLS konfigurace bez obnovení session a bez poolu spojení na kompartment (platí i mimo Tor)
- [ ] testy a kritéria z §3.2

**5. Drobnosti** (§5)
- [ ] pevný `user-agent: ancord`, bez `Accept-Language` a cookies
- [ ] kontrola logů a hlášení chyb (žádná IP, `ek`, tickety ani `node_id` k vykopírování)

**Předpoklady mimo klient** (nejsou úkolem klienta, jen na ně klient čeká): relay nasazený v produkčním Workeru a změřený (`ARCHITECTURE.md` §9 bod 1). Pro režim Tor navíc WAF bez challenge pro Tor exity a rate limit, který počítá se sdíleným exitem (`worker/README.md`).

## Proč to nejde vyřešit jen na serveru

| Kdo | Dnes (přímé připojení, jedno spojení) | Po D9 |
|---|---|---|
| Operátor gateway nodu | IP klienta (`cf-connecting-ip`, `x-forwarded-for`), adresa `pk` (zveřejnění profilu), všechny konverzace (`subscribe`), s kým zakládá konverzace (`lookup_profile`) | maskovací adresa relay, jen mailboxy jednoho kompartmentu, `pk` jen v kompartmentu profilu |
| Spolupracující nody (gateway + anchory) | sociální graf: `pk` ↔ mailboxy ↔ gateway protistrany | jen korelace podle času, kterou zmírňují náhodné prodlevy |
| Cloudflare a Worker | IP, který node, kdy, kolik | totéž; v režimu Tor ani IP |

Cíl: **žádný node nezná IP uživatele a žádný jednotlivý node nemá adresu uživatele pohromadě s jeho konverzacemi.** Volitelně (Tor): IP nezná ani Cloudflare. Server neví, která spojení patří jednomu člověku, a nesmí to vědět. Proto relay musí použít a provoz rozdělit klient.

## 1. Relay místo přímého připojení (povinné, první krok)

### 1.1 `ancord-core::net`
- Klient se připojuje **jedním požadavkem** `wss://<host Workeru>/connect?ek=<ek>[&exclude=…]` (PROTOCOL §8.3). Worker vybere node, při nedostupnosti sám zkusí další a vrátí `101` s hlavičkami `x-ancord-node-id` a `x-ancord-ticket`. Samostatný `/route` ani výběr z trasy klient nepotřebuje.
- Nová funkce `connect_url(worker: &str, ek: &str, exclude: &[String]) -> String`. `https://` v URL Workeru převede na `wss://` a `http://` (jen vývoj) na `ws://`; parametry se kódují procentově.
- Po upgradu klient přečte obě hlavičky (`tokio_tungstenite::connect_async` vrací `Response` s hlavičkami) a **dřív, než cokoli pošle**, ověří ticket připnutým klíčem Workeru proti `x-ancord-node-id` a svému `ek`. Chybí-li hlavička nebo ticket neprojde, spojení zavře. Pak `admit` stejně jako dnes, včetně kontroly, že `hello.node_id` je `nid` ticketu.
- Dvoukroková varianta `/route` + `relay_url(worker, node)` = `wss://<host Workeru>/relay/<node_id>?t=<ticket>` zůstává jako záloha pro případ, že by Cloudflare vlastní hlavičky `101` zahazoval (`ARCHITECTURE.md` §9 bod 1e), a pro CLI.
- `connect_any` dostane místo closure `url_for(&hostname)` výčet:
  ```rust
  pub enum Transport {
      /// Výchozí a v release jediný: `/connect` přes Worker (PROTOCOL §8.3).
      Relay { worker: String },
      /// Jen vývoj a testy: přímé `wss://<hostname>/client` nebo šablona s `{hostname}`.
      Direct { template: Option<String> },
  }
  ```
  `admit` zůstává beze změny. Ověření ticketu připnutým klíčem Workeru, ověření identity nodu (`npk` ↔ `node_id`, podpis přepisu) a šifrovaný `auth` platí stejně, relay je pro kanál průhledný. **Žádnou kontrolu kvůli relay nevypouštět.** Relay je Cloudflare, tedy strana, proti které kanál §14.1 chrání.
- Chyby `/connect`: `502` znamená, že Worker nespojil žádný node (failover už proběhl), klient zkusí znovu s odstupem. `503` je síť bez živých nodů, také s odstupem. `426` a `404` jsou chyba klienta nebo vypnutý relay a nezkoušet je dokola. Když po `101` selže kanál nebo `auth`, klient zavolá `/connect` znovu s novým `ek` a `exclude=<ten node>`. (U dvoukrokové varianty: `401` = nový `/route`, `502` = další node z trasy.) `tokio_tungstenite` vrací stav v `Error::Http(response)`, je potřeba ho rozlišit a nepřevádět na text.
- `default_url` přejmenovat na `direct_url` a označit, že je jen pro vývoj.

### 1.2 Aplikace (`client/src-tauri/src/net.rs`)
- `NetConfig::node_url` nahradit `transport: Transport`. **Release build smí jen `Transport::Relay`.** `ANCORD_NODE_URL` se v release ignoruje stejně jako ostatní proměnné prostředí, a pokud je vypálená při buildu, build selže (`build.rs`: `ANCORD_NODE_URL` + `--release` = chyba). Jinak hrozí, že se omylem vydá APK, které posílá IP operátorům.
- `e2e.rs` používá `node_url` s lokálním forwardem. Přejít na `Transport::Relay { worker: "http://127.0.0.1:<wport>" }`: relay v `wrangler dev` funguje (ověřeno, `PROOF_ORIGIN` určuje, kam relay jde). E2E pak testuje stejnou cestu jako produkce.
- `classify` (`ConnectionIssue`): přidat `RelayRejected` pro `401`/`426` a chybějící nebo neplatný ticket v odpovědi, `502` mapovat na stávající „node nedostupný“.

### 1.3 CLI (`ancord-cli`)
- Výchozí je relay. `--via <šablona>` zůstává jen pro testy nodu (`tests/`, `dev/local.sh`) a při použití vypíše varování na stderr: „přímé připojení: operátor nodu uvidí vaši IP“.
- E2E test B1–B3 (`node/tests`) má vést aspoň jednu konverzaci přes relay, aby se relay testoval i proti skutečnému nodu.

### 1.4 Kritérium přijetí
- Test v `ancord-core` (bez sítě): `connect_url` a `relay_url` pro `https`, `http`, speciální znaky a URL Workeru s koncovým `/`; odmítnutí odpovědi bez ticketu, s ticketem pro jiný node nebo jiný `ek`.
- E2E (lokálně, `wrangler dev` + 3 nody): dva klienti si vymění zprávy jen přes relay. Kontrola: nody nedostaly žádné spojení na `/client` jinak než od Workeru. Ověřit tak, že `dev/local-forward.py` v testu zapisuje `user-agent` příchozích spojení na `/client` a všechna mají `ancord-relay/1`.
- Release build s `ANCORD_NODE_URL` neprojde.
- `grep` v release binárce: žádná šablona `wss://{hostname}`.

## 2. Kompartmenty: oddělená spojení (povinné)

Relay skryje IP. Gateway ale v kanálu dál vidí, co spojení dělá. Klient proto rozdělí provoz do **kompartmentů**. Každý kompartment je samostatné spojení s vlastním `ek`, vlastním `/route` a vlastním ticketem a podle možnosti vede na jiný node.

### 2.1 Pravidla
| Kompartment | Co smí dělat | Co nesmí |
|---|---|---|
| **Profil** (1) | `publish_profile`, `publish_guard`, `subscribe` a `fetch` schránky (`inbox_id(pk)`), zpracování obálek (`process_inbox`, `ack_inbox`) | odebírat nebo psát do mailboxu jakékoli konverzace |
| **Konverzace** (1 na konverzaci, nebo skupina, viz 2.3) | `subscribe`, `fetch`, `ack`, `send`, `typing`, `status` jen pro mailboxy svých konverzací (příchozí i odchozí) | zveřejnit profil, sáhnout na schránku, hledat profil |
| **Jednorázový** (na jednu operaci) | `lookup_profile(peer)` a odeslání úvodní obálky (`start_conversation`) | cokoli dalšího; po operaci se zavře |

Proč takhle:
- Kompartment profilu nese `pk` (profil je podepsaný) a schránku, ta je `inbox_id(pk)` a s adresou spojená tak jako tak. Kdyby přes něj šly i konverzace, gateway by je spojila s adresou.
- Založení konverzace (`lookup_profile(peer)` + obálka do schránky protistrany) prozradí, že *někdo* píše adrese `peer`. Přes jednorázové spojení gateway neví, kdo. Kdyby šlo přes kompartment konverzace, gateway by spojila mailbox s `peer`. Kdyby šlo přes kompartment profilu, spojila by `pk` s `peer`, tedy celou hranu sociálního grafu.
- Nová konverzace z obálky (příjemce): obálku zpracuje kompartment profilu, ale `subscribe` nového mailboxu a odpověď už jdou kompartmentem konverzace.

### 2.2 Změny v `ancord-core::online`
`Online` dnes drží jedno spojení a v `attach` dělá všechno najednou. Navrhované rozdělení:
- `Online` zůstane vlastníkem stavu (`keys`, `conversations`) a nedrží spojení. Jeho metody dostanou `&mut NodeSocket` a **parametr kompartmentu**, takže chybné použití selže v kódu, ne až na síti:
  ```rust
  pub enum Compartment { Profile, Conversations(Vec<usize>), OneShot }
  pub struct Link { ws: NodeSocket, kind: Compartment, node_id: String }
  ```
  `attach_profile(&mut Link)` (profil, stráž, schránka), `attach_conversations(&mut Link)` (odběr a `fetch` jen konverzací v `kind`), `start(&mut Link /* OneShot */, peer)`. Vrací `CliError::Session("wrong compartment")`, když se operace volá na špatném spojení. Testy jednotlivých metod tím pokrývají i pravidla z 2.1.
- `handle` (rámec od gateway) přijme jen rámce pro mailboxy, které kompartment odebírá. Rámec pro cizí mailbox zahodí, aby škodlivá gateway nemohla zjistit, ke kterému spojení mailbox patří.
- Všechno, co dnes iteruje přes všechny konverzace na jednom socketu, se rozdělí podle kompartmentu: `attach`, `keepalives()` (`online.rs`), dotazy na stav doručení (`message_status` v `client/src-tauri/src/net.rs`) a odesílací fronta.
- `MAX_SUBSCRIPTIONS = 32` platí na spojení. S kompartmenty po jedné konverzaci limit zmizí a `skipped` v `attach` přestane existovat.

### 2.3 Kolik spojení
Spojení na konverzaci je nejsilnější varianta, ale stojí jedno WSS na konverzaci (ping po 25 s, baterie na Androidu). Navrhuji parametr `conversations_per_link`:
- výchozí **1** na desktopu (spojení jsou levná),
- na Androidu v popředí výchozí **4** s **náhodným a stálým** přiřazením konverzací do skupin (skupina se nemění při každém připojení, jinak by gateway z různých kombinací postupně poskládala všechny konverzace jednoho uživatele),
- `sync_once` (Android na pozadí) otevře kompartment profilu a kompartmenty skupin postupně s náhodnou prodlevou (2.4), v rámci limitu 20 s.

Dvě konverzace ve stejné skupině gateway spojí (stejný uživatel), ale s adresou je nespojí. Uživatel to má vidět v nastavení („Úroveň soukromí: maximální = spojení na konverzaci“).

### 2.4 Výběr nodu a časování
- Každý kompartment volá `/connect` s **novým `ek`** a parametrem `exclude=<node_id,…>` (PROTOCOL §8, §8.3) se seznamem nodů, na kterých už má jiné kompartmenty. Worker pak vrátí nejbližší jiné nody. Bez `exclude` by Worker kvůli výběru podle vzdálenosti vracel stále stejné nody. Pozor: Worker (Cloudflare) tím vidí, že spojení patří k sobě, ale to vidí už podle IP (mimo Tor). V režimu Tor proto `exclude` neposílat a různost nodů hlídat jen v klientu (kolizi přijmout nebo zkusit `/route` znovu). Ticket je vázaný na `ek`, takže tickety nejdou sdílet a Worker nemá nic, čím by spojení jednoho klienta svázal (kromě IP, což je Cloudflare, viz bod 3).
- Klient si pamatuje, na kterém nodu je který kompartment. Z trasy přednostně vybírá node, na kterém nemá jiný kompartment. V malé síti to nemusí jít a pak přijme kolizi. Kompartment profilu a kompartment konverzace na stejném nodu jsou nejhorší kombinace, té se vyhnout vždy, když to síť umožňuje. Jde o snahu, ne o záruku.
- **Časová korelace.** Kompartmenty se nepřipojují ani neodpojují současně. Po startu, po wake i po výpadku sítě se připojují v náhodném pořadí s náhodnou prodlevou 0–3 s mezi sebou (na pozadí kratší, ať se vejde do limitu). Typing a odpověď se do jiného kompartmentu neposílají, každá konverzace má vlastní, takže tohle platí samo.
- **Nová konverzace se nepřihlašuje hned.** Po `start` v jednorázovém spojení a po přijetí obálky v kompartmentu profilu počkat náhodně 30 s až 5 min (na pozadí do dalšího probuzení), než se nový mailbox přihlásí v kompartmentu konverzace. Jinak gateway profilu („pk má nový kontakt v čase T“) a gateway konverzace („nový mailbox v T+ε“) spojí obě události. Zprávy mezitím čekají na anchorech, nic se neztratí.
- Reconnect jednoho kompartmentu nesmí strhnout ostatní: každý má vlastní backoff.
- Ping (25 s) každého spojení s náhodnou odchylkou ±5 s, aby pingy jednoho klienta nešly v taktu.

### 2.5 Kritérium přijetí
- Jednotkové testy `Online`: každá operace na nepovoleném kompartmentu vrátí chybu. `handle` zahodí rámec pro mailbox mimo kompartment.
- E2E se záznamem na straně nodu (testovací node loguje `(spojení, operace, mailbox_id/pk)` jen v testu): uživatel A má 3 konverzace. Na žádném spojení se neobjeví `pk` nebo schránka A spolu s mailboxem konverzace. `lookup_profile` protistrany se nikdy neobjeví na spojení, které odebírá mailbox. Každé spojení má jiný `ek`.
- Test, že po restartu zůstane přiřazení konverzací do skupin stejné.

## 3. Režim Tor (volitelný, doporučený pro ohrožené uživatele)

Relay skryje IP před nody, ne před Cloudflare a Workerem. Cloudflare vidí IP každého `/route`, `/relay` a `/push/register` a umí je spojit, protože přicházejí ze stejné IP. Kdo potřebuje IP skrýt i před Cloudflare, zapne Tor.

### 3.1 Implementace
- Crate `arti-client` (Tor v Rustu, bez externího procesu), feature `tokio` + `rustls`. Vlastní `TorClient` sdílený v procesu, bootstrap při zapnutí režimu a stav v UI („Připojování k Toru…“).
- Veškerý provoz klienta (`/route`, `/directory`, `/relay` WSS, `/push/register`; klíč Workeru se nestahuje, je připnutý) jde přes `TorClient::connect((host, 443))` a TLS nad ním (`tokio-rustls`). WebSocket přes `tokio_tungstenite::client_async` nad TLS streamem, HTTP přes `hyper` nad stejným streamem (reqwest neumí vlastní konektor jednoduše). **[ověřit]** aktuální API `arti-client` v době implementace. Rozhraní se mezi verzemi mění.
- **Izolace okruhů:** každý kompartment (a každé jednorázové spojení) má vlastní `IsolationToken`, tedy jiný okruh a jiný exit. Jinak by Cloudflare viděl všechna spojení jednoho uživatele ze stejného exitu a spojil je. `/route` pro kompartment jde stejným okruhem jako jeho relay.
- **Žádné DNS mimo Tor:** jména resolvuje exit (`connect((host, port))` se jménem, ne s IP). V režimu Tor nesmí nic sáhnout na systémový resolver. Test: v režimu Tor se síťová vrstva sestaví bez `reqwest::Client` a bez `tokio::net::lookup_host`, ideálně oddělenou feature, aby to hlídal kompilátor.
- **Žádné sdílení TLS ani spojení mezi kompartmenty.** Obnovení TLS session (session ticket, PSK) nebo sdílený pool spojení (reqwest/hyper, HTTP/2 coalescing na `ancord.<zóna>`) by Cloudflare prozradil, že dvě spojení patří k sobě, i přes různé okruhy Toru. Každý kompartment proto má vlastní `rustls::ClientConfig` s vypnutým obnovením (`resumption = Resumption::disabled()`), vlastní spojení bez poolu a HTTP/1.1. `/route` kompartmentu jde jeho vlastním spojením. Platí to i mimo Tor: tam spojení svazuje už IP, ale pravidlo má platit jednotně. Test: dvě spojení nesdílejí TLS session (žádné `resumed` v handshake).
- **Fail closed:** když je Tor zapnutý a nepřipojí se, klient je offline. Nikdy tiše nepřejde na přímé spojení. Totéž `sync_once`: bez Toru nic nestahuje.
- Android: `arti` přidá ~10 MB a bootstrap trvá sekundy. `sync_once` po wake v režimu Tor potřebuje uložený stav adresáře Toru (`arti` cache v `dataDir`) a delší limit (30–45 s). Výchozí stav je vypnuto, zapíná se v nastavení s vysvětlením (pomalejší, víc baterie).
- Volitelně později: nody jako onion služby (`arti` onion service). Data plane by pak úplně obešel Cloudflare. Mimo rozsah D9.

### 3.2 Kritérium přijetí
- E2E proti produkčnímu Workeru z Toru (až bude WAF připravený, spouští se jen po potvrzení uživatele): zpráva projde, `/route` a `/relay` bez challenge.
- Test fail closed: Tor nedostupný, klient zůstane offline a neudělá žádné přímé spojení (kontrola odchozích spojení jako v D5).

## 4. Push bez spojení identity

Worker dnes vidí, že `push_id` schránky (veřejný, v profilu, tedy spojený s `pk`) a `push_id` všech konverzací mají stejný token. Z toho zná počet konverzací uživatele a čas, kdy ho která budí (`spec/THREAT_MODEL.md` §3).
- **UnifiedPush (D7):** pro každý `push_id` zaregistrovat **vlastní endpoint** (`UnifiedPush.register(instance = push_id)`). Distributor dává endpoint na instanci, takže Worker nevidí shodu tokenů. Tohle je hlavní důvod, proč dávat přednost UnifiedPush před FCM.
- **Registrace:** každý `push_id` zvlášť, v náhodném pořadí, s náhodnou prodlevou (sekundy až minuty), a v režimu Tor každá registrace jiným okruhem. Stejný `ts` u všech registrací je otisk, `ts` je skutečný čas odeslání každé z nich.
- **FCM (pokud se někdy použije):** token je jeden na instalaci, shodě se vyhnout nejde. V UI to musí být popsané jako slabší soukromí.
- Po wake se nepřipojovat jen do kompartmentu, který byl buzen. Připojit všechny (v náhodném pořadí, 2.4), aby gateway z wake nepoznala, kterou konverzaci Worker budil.

## 5. Drobnosti, které jinak anonymitu prozradí
- **Žádné identifikující hlavičky.** Relay je stejně zahazuje, ale v režimu Tor jde `/route` přímo na Worker. `reqwest` ani `tungstenite` nesmí posílat `User-Agent` s verzí OS, `Accept-Language` ani cookies. Nastavit pevný `user-agent: ancord` a vypnout cookie store.
- **Čas:** klient v protokolu posílá `ts` (push registrace, podpisy). Nepřidávat milisekundy ani časové pásmo.
- **Logy:** release build nikam neloguje IP, `node_id` kompartmentů, `ek` ani tickety (`eprintln!` za `debug_assertions` už je; zkontrolovat nové kódy). Hlášení chyb v UI neukazuje `node_id` tak, aby šlo kopírovat do bug reportu bez vědomí uživatele.
- **Adresář nodů v cache:** obsahuje jen veřejná data. Nijak se nemění.
- **Velikost zpráv:** padding kanálu je 256 B. Pro text stačí. Pro budoucí přílohy (mimo rozsah v1) bude potřeba padding na velikostní třídy.

## 6. Pořadí prací
1. **Relay (§1).** Malá změna, velký přínos. Vydat hned, jak bude relay v produkčním Workeru změřený. Starší verze klienta fungují dál, ale prozrazují IP.
2. **Kompartmenty (§2).** Nejvíc práce: `ancord-core::online` a `client/src-tauri/src/net.rs`.
3. **Push (§4)** spolu s D7.
4. **Tor (§3)** jako samostatná volba v nastavení.

## 7. Co zůstává (i po D9)
- Cloudflare (a Worker) zná IP bez režimu Tor. Akceptované riziko návrhu.
- Zánik procesu (Android) odpojí všechny kompartmenty najednou a jejich presence zaniknou ve stejném okamžiku. Prodlevy to nezakryjí.
- Spolupracující nody a Cloudflare mohou korelovat podle času (globální pasivní pozorovatel). Proti tomu by pomohl jen konstantní cover traffic, který je mimo rozsah.
- Node vidí colo Cloudflare v `cf-ray`, tedy přibližný region klienta (bez Toru). Výběr nejbližších nodů v `/route` tutéž informaci dává z podstaty.
- V malé síti (3–20 nodů) se kompartmenty nevyhnou sdíleným nodům. Ochrana roste s počtem nezávislých operátorů.
- Kompromitované zařízení: mimo model (13.9).
