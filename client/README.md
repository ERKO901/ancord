# ancord klient (Android a desktop)

Tauri 2 + Svelte 5 + TypeScript (`strict`) + čisté CSS. Návrh je v `ARCHITECTURE.md` §13. Hotové jsou **D1 (kostra), D2 (úložiště, desktop), D3 (online klient) a velká část D4 (UI)**: Rust shell umí identitu, adresu, QR, kontakty (bezpečnostní číslo), nastavení, šifrované úložiště a zprávy přes síť (živě, offline fronta, psaní, stav doručení).

## Stav proti milníkům (§13.14)

| | Stav |
|---|---|
| D0 vyčlenění `ancord-core` | **hotovo** (viz `ARCHITECTURE.md` §13.4); shell závisí na `ancord-core`, ne na `ancord-node` |
| D1 kostra | shell, CSP, capabilities (příkazy jen z kontraktu), identita + adresa + QR. Test hranic důvěry běží ve vitestu; skutečné spuštění okna a změření instalátoru a startu zatím ne |
| D2 úložiště a klíče | **hotovo pro desktop**: `src-tauri/src/store.rs` (redb, XChaCha20-Poly1305 po záznamech s AAD, HKDF klíč tabulky, `master_key` zabalený klíčem zařízení a volitelně Argon2id z hesla), klíč zařízení v Keychain / Credential Manager / Secret Service (`keyring`), bez něj souborový `device.key` 0600 (jen při zakládání profilu, existující profil se bez svého keychainu neotevře). Identita, kontakty a nastavení přežijí restart, profil s heslem se při `lock` zahodí z paměti, klíče (`SigningKey`, `StaticSecret`) se při uvolnění nulují. Automatický zámek po nečinnosti dělá UI (`App.svelte`). **Zbývá:** Android Keystore (D6), ověření Secret Service na stroji bez desktopu (bod 16 v §9) |
| D3 online klient | **hotovo**: `src-tauri/src/net.rs` (jedna úloha s `ancord_core::online::Online`, `/route`, admission s připnutým klíčem Workeru, znovupřipojení s backoffem, ping po 25 s), `core.rs` (`Persist` nad šifrovaným redb: přijatá zpráva se zapíše do `messages` před `ack`, stav ratchetu bez historie v `conversations`; fronta `queued` → `pending` → `delivered`/`unknown` podle `status` anchorů). E2E test `src/e2e.rs`: dva klienti přes `dev/local.sh 3` (Worker ve `wrangler dev` a 3 nody). **Zbývá:** přeměření paměti (PSS) s reálnými daty (bod 12 v §9), `sync_once` (D6), souběžné založení konverzace (bod 17 v §9) |
| D4 UI | **hotovo**: seznam, konverzace s virtuálním seznamem, kontakty, bezpečnostní číslo, moje adresa, nastavení, zámek, světlé/tmavé téma. Test každé obrazovky s mock IPC (`test/screens.test.ts`); otevření konverzace s 10 000 zprávami: ~4 ms nad čekáním testu, vykresleno 11 řádků (jsdom, **ne** reálný WebView; WebKitGTK/WebView2 se měří v D8) |
| D5 desktop hardening | **hotovo, kromě částí, které toto prostředí neumí**: single-instance, `set_content_protected` podle „Zvýšené ochrany“ (na Linuxu bez účinku), `PR_SET_DUMPABLE=0` při startu (Linux; test `core_dumps_are_disabled`), test `deps_audit` (`Cargo.lock`) a `test/deps.test.ts` (`package-lock.json`: žádná telemetrie, crash reporter ani ambientní pluginy), odchozí spojení: E2E test `src/e2e.rs` vzorkuje sokety procesu a klient smí mluvit jen s Workerem a přesměrováním k nodům. Packaging: `npx tauri build --bundles deb` projde (3,1 MiB). **Zbývá:** instalátory pro Windows a macOS (potřebují cílový OS, nezkoušeno), WER/macOS crash reporter, tray/autostart (volitelné, nedělá se) |
| D6 Android | **rozpracováno, jen Rust část**: `net::sync_once` / `Core::sync_once` (`/route` → připojení → `attach` → odpojení, ack až po uložení, odmítne běžet vedle online úlohy); E2E test v `src/e2e.rs` (příjem offline zprávy, podruhé 0 = bez duplicit). Limit 20 s hlídá jen fázi spojení, `attach` se kvůli bezpečnosti stavu nepřerušuje (tvrdý limit musí vynutit volající). **Prototyp 13.10 ověřen** na emulátoru (bod 13 v §9): `SyncReceiver.kt` → JNI `android_sync.rs` → `sync_once` bez Activity a WebView; build: `tauri android build --debug --target x86_64 --apk` s `ANDROID_HOME`, `NDK_HOME` (26.3), `JAVA_HOME` a vypálenými `ANCORD_WORKER_URL`, `ANCORD_WORKER_PUBKEY`, `ANCORD_NODE_URL` (Worker a nody z `dev/local.sh` přes `adb reverse`). **Ochrana okna hotová** (`MainActivity.kt`: `FLAG_SECURE` před `super.onCreate`, `setRecentsScreenshotEnabled(false)`, `setHideOverlayWindows` s oprávněním `HIDE_OVERLAY_WINDOWS` v manifestu, `setAccessibilityDataSensitive`, `setContentSensitivity`; na emulátoru API 36 okno nese `SECURE` a `HIDE_NON_SYSTEM_OVERLAY_WINDOWS`, `adb screencap` je černý). **Zbývá:** Keystore, UnifiedPush receiver, skener QR, kontrola WebView |
| D7–D8 | není |
| D9 anonymita | serverová část hotová (relay Workeru, PROTOCOL §8.2); klient zatím připojuje přímo, takže operátor gateway vidí IP. Co udělat: **`ANONYMITA.md`** |

## Příkazy

```
npm install
npm run dev        # UI v prohlížeči s mock backendem (src/lib/mock), bez Rustu
npm run check      # svelte-check + vitest + build + rozpočet bundle
npm run tauri dev  # okno aplikace (vyžaduje WebKitGTK 4.1 na Linuxu)
```

Rust shell (`cd src-tauri`): `cargo clippy --all-targets -- -D warnings`, `cargo test`. Má vlastní workspace, `node/` se tím nemění. `cargo test` zahrnuje E2E test D3: spustí `dev/local.sh 3` na volných portech (potřebuje `npm install` ve `worker/`, jinak se přeskočí; `ANCORD_SKIP_E2E=1` ho vypne), trvá kolem minuty.

## Android release APK

Podepsaný release (`arm64-v8a`, minSdk 26) s vypálenou adresou a klíčem produkčního Workeru:

```
export JAVA_HOME=… ANDROID_HOME=… NDK_HOME=…/ndk/26.3.11579264
export PATH=$NDK_HOME/toolchains/llvm/prebuilt/linux-x86_64/bin:$PATH CC_aarch64_linux_android=aarch64-linux-android26-clang
ANCORD_WORKER_URL=https://ancord.melonet.cz ANCORD_WORKER_PUBKEY=<b64u z ARCHITECTURE.md> \
  npx tauri android build --apk --target aarch64
```

Výstup: `src-tauri/gen/android/app/build/outputs/apk/universal/release/`. Podpis čte `gen/android/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`; soubor je v `.gitignore`) nebo proměnné `ANCORD_KEYSTORE`, `ANCORD_KEYSTORE_PASSWORD`, `ANCORD_KEY_ALIAS`. **Keystore do gitu nepatří a nejde obnovit**: s jiným klíčem se aplikace nedá aktualizovat přes existující instalaci, jen přeinstalovat. Verze je v `package.json`, `tauri.conf.json` a `src-tauri/Cargo.toml` (musí se shodovat).

## Vzhled (0.2.0)

Spodní navigace (Chaty, Kontakty, Profil, Nastavení; na širokém okně pod seznamem), úvod o čtyřech krocích, barevné avatary, hledání a filtr nepřečtených, oddělovače dnů a seskupené bubliny v konverzaci, profil s QR a sdílením, stránka O ancordu, přepínače v nastavení. Jen UI: IPC kontrakt se nezměnil. Ikona a značka: `client/src/lib/ui/Logo.svelte`, zdroj ikony se generuje `npx tauri icon` ze SVG.

## Síť

Adresa a veřejný klíč Workeru jsou kořeny důvěry (§13.3) a zapékají se při buildu: `ANCORD_WORKER_URL`, `ANCORD_WORKER_PUBKEY` (b64u, z `/.well-known/ancord-key` při nasazení), volitelně `ANCORD_NODE_URL` (šablona adresy nodu, výchozí `wss://{hostname}/client`) a `ANCORD_POW_BITS` (obtížnost profilu, výchozí 10). Debug build je čte i za běhu z prostředí, release ne. Bez URL a klíče zůstane klient offline a zprávy čekají ve frontě.

**Pozor:** přímé připojení na `wss://{hostname}/client` prozradí IP uživatele operátorovi nodu. Release má jít jen přes relay Workeru (`ANONYMITA.md` §1); `ANCORD_NODE_URL` je jen pro vývoj.

Proti `dev/local.sh`:
```
ANCORD_WORKER_URL=http://127.0.0.1:8787 \
ANCORD_WORKER_PUBKEY=$(curl -s http://127.0.0.1:8787/.well-known/ancord-key | sed 's/.*"pubkey":"\([^"]*\)".*/\1/') \
ANCORD_NODE_URL='ws://127.0.0.1:8790/{hostname}/client' npm run tauri dev
```

## Architektura UI

- `src/lib/types.ts` – IPC kontrakt (příkazy, události). Rust strana je `src-tauri/src/contract.rs`; `test/contract.test.ts` hlídá, že seznamy příkazů v TS, `build.rs`, `lib.rs` a capabilities jsou shodné.
- `src/lib/ipc.ts` – jediná cesta do Rustu. Mimo Tauri (`vite dev`) se v dev buildu nahradí `src/lib/mock/backend.ts`; v release buildu je ta větev odstraněná.
- `src/lib/app.svelte.ts` – stav (runes), události z Rustu, zámek vymaže obsah z paměti UI.
- `src/lib/ui/VirtualList.svelte` + `virtual.ts` – vlastní virtuální seznam s proměnnou výškou řádků.
- `src/styles/tokens.css` – design tokeny (tmavé a světlé téma). Žádné webové fonty, ikony jsou v bundlu.

## Pravidla (§13.5)

Zprávy jsou čistý text (žádné HTML, Markdown, náhledy). UI nemá síť: CSP `connect-src ipc:`, žádný `fetch`. Klíče, tickety a adresy nodů UI nikdy nedostane.


## Žádosti o kontakt

Nový kontakt se přidává jen podle adresy: odešle se žádost s mým jménem (úvodní rámec, `spec/PROTOCOL.md` §15.14). Příjemce ji vidí v Kontaktech v sekci Žádosti už se jménem a může ji přijmout (`contact_accept`, odesílatel pak dostane jeho jméno) nebo odmítnout (`contact_decline`, kontakt i zprávy se smažou). Odpověď na žádost ji také přijímá. Odesílatel do přijetí vidí jen začátek klíče.
