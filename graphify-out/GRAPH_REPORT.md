# Graph Report - ancord  (2026-12-18)

## Corpus Check
- 201 files · ~164,864 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .toml 29, .xml 13, (none) 10)

## Summary
- 1942 nodes · 4653 edges · 201 communities (61 shown, 140 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 145 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af739f83`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ws.ts
- 15. Uživatelská identita, profil a funkce konverzace
- push.test.ts
- index.ts
- ancord – protokol (verze 1)
- server.rs
- ancord node
- package.json
- cloudflare.ts
- Registry
- config.ts
- Me.svelte
- Anonymita: co je potřeba dodělat v klientu
- types.ts
- RealPushSender
- core.rs
- handler.ts
- deploy.ts
- .emit
- Link
- TestNode
- .with
- snapshot.ts
- contract.rs
- src-tauri/src/store.rs
- VirtualList.svelte
- screens.test.ts
- 4. Skrytí IP
- push_id
- app.svelte.ts
- android_keystore.rs
- android_sync.rs
- app
- 9. Challenge protokoly
- Melo v2 – architektura
- src/e2e.rs
- Šest nodů v Dockeru (C3)
- local.sh
- .unwrap
- SyncReceiver.kt
- Chat.svelte
- tauri.conf.json
- crypto.ts
- 13. Klient (Android a desktop)
- App.svelte
- scheduler.ts
- ratchet.py
- ancord klient (Android a desktop)
- ancord Worker
- scripts/tsconfig.json
- bootstrap.sh
- cleanup.sh
- compilerOptions
- Core
- biometric_unlocks_only_a_passphrase_profile_and_password_still_works
- BiometricKey.kt
- ancord
- RO
- ancord
- default.json
- build.rs
- UiEvent
- ancord-client
- b64uDecodeLen
- MainActivity
- Settings.svelte
- ScanActivity
- Shared
- install.sh
- registry.ts
- ConnectionIssue
- src-tauri/src/net.rs
- routing.ts

## God Nodes (most connected - your core abstractions)
1. `Core` - 79 edges
2. `b64uEncode()` - 55 edges
3. `HttpError` - 48 edges
4. `b64uDecodeLen()` - 45 edges
5. `utf8()` - 40 edges
6. `UiEvent` - 34 edges
7. `push_id()` - 32 edges
8. `run()` - 31 edges
9. `StoreError` - 31 edges
10. `Registry` - 30 edges

## Surprising Connections (you probably didn't know these)
- `5.4 Push notifikace` --references--> `push_id()`  [INFERRED]
  ARCHITECTURE.md → spec/reference/pairwise.py
- `12.4 Pořadí prací a milníky` --references--> `CloudflareClient`  [INFERRED]
  ARCHITECTURE.md → worker/src/cloudflare.ts
- `4. Push bez spojení identity` --references--> `push_id()`  [INFERRED]
  client/ANONYMITA.md → spec/reference/pairwise.py
- `graphify` --references--> `json()`  [INFERRED]
  CLAUDE.md → worker/src/http.ts
- `E2E test (B1 až B4)` --references--> `push_id()`  [INFERRED]
  README.md → spec/reference/pairwise.py

## Import Cycles
- 2-file cycle: `client/src-tauri/src/core.rs -> client/src-tauri/src/net.rs -> client/src-tauri/src/core.rs`

## Communities (201 total, 140 thin omitted)

### Community 1 - "ws.ts"
Cohesion: 0.23
Nodes (16): ensureSchedule(), liveConnectedNodes(), startNext(), broadcastDirectory(), ensureDirectory(), epochOf(), parseUnreachable(), recordReports() (+8 more)

### Community 2 - "15. Uživatelská identita, profil a funkce konverzace"
Cohesion: 0.13
Nodes (15): 15.10 Adresa ke sdílení, 15.11 Push klíče klienta, 15.12 Online klient, 15.13 Stráž schránky (proof-of-work proti zahlcení), 15.14 Obsah zprávy a zobrazované jméno, 15.1 Identita uživatele, 15.2 Profil, 15.3 Zprávy klient → node (+7 more)

### Community 3 - "push.test.ts"
Cohesion: 0.10
Nodes (47): vitest, sharedMockClient(), loadConfig(), validate(), withOverrides(), Domain, randomBytes(), resetRouteCache() (+39 more)

### Community 4 - "index.ts"
Cohesion: 0.13
Nodes (44): verifyNodeRequest(), clock, ErrorCode, errorResponse(), HttpError, STATUS, unwrap(), clientInfo() (+36 more)

### Community 5 - "ancord – protokol (verze 1)"
Cohesion: 0.09
Nodes (22): 11. Konfigurační parametry, 12. Testovací vektory, 1.1 Kódování, 1.2 Kanonické JSON, 1.3 Podpisy a doménová separace, 1.4 Chyby, 1. Konvence, 2. Identita nodu (+14 more)

### Community 8 - "server.rs"
Cohesion: 0.06
Nodes (13): BuildTask, Config, RustPlugin, bandwidth_source(), BW_PATH, MAX_WITNESS_BYTES, proof(), PROOF_PATH (+5 more)

### Community 10 - "ancord node"
Cohesion: 0.18
Nodes (11): ancord node, Bezpečnostní poznámky, CLI klient: běžné použití, CLI klient: konverzace podle veřejného klíče (jednotlivé kroky), CLI klient: zprávy se sdíleným tajemstvím, Docker, E2E test (B1 až B4), Instalace pro uživatele (+3 more)

### Community 12 - "package.json"
Cohesion: 0.05
Nodes (34): dependencies, @tauri-apps/api, devDependencies, jsdom, svelte, svelte-check, @sveltejs/vite-plugin-svelte, @tauri-apps/cli (+26 more)

### Community 13 - "cloudflare.ts"
Cohesion: 0.09
Nodes (13): apply, cf(), Envelope, main(), ApiEnvelope, CloudflareClient, createCloudflareClient(), isManagedHostname() (+5 more)

### Community 14 - "Registry"
Cohesion: 0.18
Nodes (4): Result, toResult(), AuthCtx, Registry

### Community 15 - "config.ts"
Cohesion: 0.11
Nodes (20): base, cache, ChallengeKind, DeepPartial, isObject(), merge(), ProfileName, PROFILES (+12 more)

### Community 18 - "Me.svelte"
Cohesion: 0.09
Nodes (22): errText(), saveLabel(), act(), address, copied, name, nameSaved, qr (+14 more)

### Community 19 - "Anonymita: co je potřeba dodělat v klientu"
Cohesion: 0.12
Nodes (15): 1.1 `ancord-core::net`, 1.2 Aplikace (`client/src-tauri/src/net.rs`), 1.3 CLI (`ancord-cli`), 1.4 Kritérium přijetí, 1. Relay místo přímého připojení (povinné, první krok), 3.1 Implementace, 3.2 Kritérium přijetí, 3. Režim Tor (volitelný, doporučený pro ohrožené uživatele) (+7 more)

### Community 21 - "types.ts"
Cohesion: 0.11
Nodes (22): Args, installDevBackend(), Result, b64u(), createMockBackend(), digits(), fakeQr(), MockOptions (+14 more)

### Community 22 - "RealPushSender"
Cohesion: 0.40
Nodes (3): b64urJson(), pemToDer(), RealPushSender

### Community 24 - "core.rs"
Cohesion: 0.06
Nodes (15): BIO_FILE, ContactRec, conv_id(), IDENTITY_KEY, MAX_TEXT, msg_key(), NAME_KEY, now() (+7 more)

### Community 25 - "handler.ts"
Cohesion: 0.09
Nodes (33): NodeAuth, aesGcmDecrypt(), aesGcmEncrypt(), Env, PushJob, queue(), AdmitOptions, AdmitResult (+25 more)

### Community 29 - "deploy.ts"
Cohesion: 0.08
Nodes (21): dir, sizes, apply, blockers, cf(), Envelope, fail(), GENERATED_SECRETS (+13 more)

### Community 32 - "Link"
Cohesion: 0.25
Nodes (4): Cmd, Flush, Typing, Link

### Community 37 - "snapshot.ts"
Cohesion: 0.12
Nodes (27): Json, DirectoryBody, DirectoryNode, eligibleForDirectory(), SignedDirectory, excludedIds(), BeginInput, capacityOf() (+19 more)

### Community 39 - "contract.rs"
Cohesion: 0.10
Nodes (20): BiometricStatus, Contact, ConversationPage, ConversationSummary, DeliveryState, Delivered, Pending, Queued (+12 more)

### Community 40 - "src-tauri/src/store.rs"
Cohesion: 0.05
Nodes (47): FAST, FAST, auto(), AutoDeviceKey, CONTEXT, device_mode_reports_no_passphrase(), DeviceKey, Env (+39 more)

### Community 41 - "VirtualList.svelte"
Cohesion: 0.07
Nodes (22): 2.1 Pravidla, 2.2 Změny v `ancord-core::online`, 2.3 Kolik spojení, 2.4 Výběr nodu a časování, 2.5 Kritérium přijetí, 2. Kompartmenty: oddělená spojení (povinné), HeightIndex, bottom (+14 more)

### Community 42 - "screens.test.ts"
Cohesion: 0.43
Nodes (6): disposeListeners(), installMockBackend(), fresh(), click(), settle(), start()

### Community 44 - "4. Skrytí IP"
Cohesion: 0.33
Nodes (6): 4. Skrytí IP, Důsledky, Metadata a anonymita vůči nodům, Node bez veřejné IP, Uživatelé, Závislost na Cloudflare a cena

### Community 48 - "push_id"
Cohesion: 0.10
Nodes (33): 13.4 Jádro: crate `ancord-core`, 6.1 Anchory, 6.2 Šifrování a transport, 6.3 Online doručení a presence, 6.4 Identita uživatele a funkce konverzace, 6. Data plane (nody, Rust), 10.1 Registrace tokenu, 10.2 `POST /wake` (+25 more)

### Community 49 - "app.svelte.ts"
Cohesion: 0.25
Nodes (24): acceptContact(), addContact(), boot(), changePassphrase(), createIdentity(), declineContact(), deleteConversation(), enterReady() (+16 more)

### Community 51 - "android_keystore.rs"
Cohesion: 0.12
Nodes (7): AndroidBiometric, AndroidKeystoreDeviceKey, Bridge, call(), call_on(), io(), JNI_OnLoad()

### Community 53 - "android_sync.rs"
Cohesion: 0.22
Nodes (3): Java_cz_melonet_ancord_SyncReceiver_nativeSync(), LogSink, run()

### Community 54 - "app"
Cohesion: 0.16
Nodes (13): app, tabOf(), totalUnread(), View, current, tabs, unread, area (+5 more)

### Community 55 - "9. Challenge protokoly"
Cohesion: 0.40
Nodes (5): 9.1 `cpu` – časovaný sekvenční hash-chain, 9.2 `space_commit` a `space_open` – Proof of Space s Merkle commitmentem, 9.3 `bandwidth` – R2 blob (download a upload), 9.4 `witness` – peer witness, 9. Challenge protokoly

### Community 56 - "Melo v2 – architektura"
Cohesion: 0.09
Nodes (21): 10. Profily dev/prod a bootstrap, 11. Fáze, 12.1 Struktura projektu, 12.2 Pravidla práce, 12.3 Co musí dodat uživatel, 12.4 Pořadí prací a milníky, 12.5 Vývojové prostředí (`dev/`), 12.6 Instalace nodu pro kohokoli (`install/`) (+13 more)

### Community 57 - "src/e2e.rs"
Cohesion: 0.09
Nodes (15): ChanSink, client(), Egress, free_port(), is_loopback_port(), LocalNet, NODES, online() (+7 more)

### Community 59 - "Šest nodů v Dockeru (C3)"
Cohesion: 0.20
Nodes (9): dev, Failover, Kontrola, Lokální běh bez Dockeru a Cloudflare, Nový node, výměna klíče, Postup, Požadavky na server, Úklid (+1 more)

### Community 61 - ".unwrap"
Cohesion: 0.24
Nodes (16): add_sends_a_name_only_intro_and_an_incoming_request_is_accepted_or_declined(), biometric_is_refused_for_a_profile_without_passphrase(), contact_shows_the_key_until_the_peer_name_arrives_and_a_label_wins(), contacts_reject_garbage_self_and_duplicates(), display_name_is_cleaned_persisted_and_sent_with_queued_messages(), identity_contacts_and_settings_survive_a_restart(), identity_is_created_once_and_address_has_the_scheme(), legacy_placeholder_names_are_not_kept_as_labels() (+8 more)

### Community 65 - "Chat.svelte"
Cohesion: 0.07
Nodes (36): 13.14 Milníky fáze D, contactName(), byName(), collator, connLabel, connText(), dayLabel(), fold() (+28 more)

### Community 66 - "tauri.conf.json"
Cohesion: 0.10
Nodes (20): minSdkVersion, app, security, windows, withGlobalTauri, build, beforeBuildCommand, beforeDevCommand (+12 more)

### Community 70 - "crypto.ts"
Cohesion: 0.06
Nodes (70): keyOf(), main(), out, PKCS8, seedOf(), write(), requestPayload(), advance() (+62 more)

### Community 71 - "13. Klient (Android a desktop)"
Cohesion: 0.13
Nodes (16): 13.10 Platformní specifika, 13.11 Rozpočet výkonu (cíle, měří se), 13.12 Struktura `client/`, 13.13 Testování, 13.15 Mimo rozsah v1 klienta, 13.1 Cíle a pořadí priorit, 13.2 Volba technologie, 13.3 Vrstvy a hranice důvěry (+8 more)

### Community 72 - "App.svelte"
Cohesion: 0.09
Nodes (21): hasMain, top, isTopLevel(), unlock(), unlockWithBiometric(), { title, subtitle, onback, hideBackOnWide = false, large = false, lead, right }, Name, { name, size = 22 } (+13 more)

### Community 73 - "scheduler.ts"
Cohesion: 0.12
Nodes (42): blobKey(), ensureBlob(), ALLOWED_COLUMNS, bwRecord, ChallengeRow, challengeTick(), combineBandwidth(), Dim (+34 more)

### Community 75 - "ratchet.py"
Cohesion: 0.05
Nodes (42): 9. Otevřené body, H, 13.2 Ratchet (klient ↔ klient), b64u(), ed_sign(), hchacha20(), qr(), hkdf64() (+34 more)

### Community 77 - "ancord klient (Android a desktop)"
Cohesion: 0.20
Nodes (9): ancord klient (Android a desktop), Android release APK, Architektura UI, Pravidla (§13.5), Příkazy, Stav proti milníkům (§13.14), Síť, Vzhled (0.2.0) (+1 more)

### Community 79 - "ancord Worker"
Cohesion: 0.25
Nodes (7): ancord Worker, Konfigurace, Nasazení (fáze C1 a C2), Příkazy, Správa (`Authorization: Bearer $ADMIN_TOKEN`), Struktura, Tajemství (`wrangler secret put`, nikdy do gitu)

### Community 83 - "scripts/tsconfig.json"
Cohesion: 0.29
Nodes (6): ../tsconfig.json, compilerOptions, lib, types, extends, include

### Community 86 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, module, moduleResolution, noUncheckedIndexedAccess, noUnusedLocals, skipLibCheck, strict, target (+4 more)

### Community 87 - "Core"
Cohesion: 0.10
Nodes (35): Core, address_get(), address_qr(), apply_protection(), AppSink, biometric_disable(), biometric_enable(), biometric_status() (+27 more)

### Community 89 - "biometric_unlocks_only_a_passphrase_profile_and_password_still_works"
Cohesion: 0.15
Nodes (3): biometric_unlocks_only_a_passphrase_profile_and_password_still_works(), BiometricKey, FakeBio

### Community 90 - "BiometricKey.kt"
Cohesion: 0.10
Nodes (3): BiometricKey, AuthenticationCallback, KeystoreKey

### Community 91 - "ancord"
Cohesion: 0.20
Nodes (9): Nody, ancord, Cloudflare (firemní zóna melonet.cz), graphify, Konvence, Postup, Příkazy, Struktura (+1 more)

### Community 97 - "ancord"
Cohesion: 0.18
Nodes (9): ancord, Architecture, Contributing, License, Principles, Quick start (local, no Cloudflare needed), Repository layout, Security (+1 more)

### Community 98 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 100 - "UiEvent"
Cohesion: 0.14
Nodes (12): ConnectionState, Connecting, Offline, Online, UiEvent, ConnectionIssue, ConnectionState, ContactRequest (+4 more)

### Community 106 - "b64uDecodeLen"
Cohesion: 0.15
Nodes (23): RFC-8785, canonicalBytes(), canonicalJson(), BwDir, signBwToken(), verifyBwToken(), hmacSha256(), verifySig() (+15 more)

### Community 113 - "Settings.svelte"
Cohesion: 0.15
Nodes (11): ThemeChoice, { checked, onchange, label }, locks, pwBad, pwBusy, pwDone, pwNew, pwNew2 (+3 more)

### Community 117 - "Shared"
Cohesion: 0.12
Nodes (4): Inner, lock_err(), Shared, update_message()

### Community 125 - "install.sh"
Cohesion: 0.67
Nodes (5): die(), fetch(), say(), install.sh script, verify()

### Community 127 - "registry.ts"
Cohesion: 0.11
Nodes (35): bwAuthorize(), Config, genesisSet(), Signer, requiredBits(), timeoutSignal(), log(), RegCtx (+27 more)

### Community 128 - "ConnectionIssue"
Cohesion: 0.29
Nodes (7): ConnectionIssue, NodeRejected, NodeUnreachable, ProtocolMismatch, RouteUntrusted, WorkerError, WorkerUnreachable

### Community 130 - "src-tauri/src/net.rs"
Cohesion: 0.11
Nodes (11): classify(), MAX_BACKOFF_S, NetConfig, PING_EVERY, run(), set_state(), Sink, start() (+3 more)

### Community 132 - "routing.ts"
Cohesion: 0.33
Nodes (8): ClientGeo, distanceKm(), haversineKm(), pickP2C(), selectNodes(), Snapshot, SnapshotNode, weightedIndex()

## Knowledge Gaps
- **47 isolated node(s):** `ConnectionIssue`, `ConnectionState`, `ContactRequest`, `ContactUpdate`, `DeliveryState` (+42 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 736 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **140 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `13.14 Milníky fáze D` connect `Chat.svelte` to `src-tauri/src/net.rs`, `TestNode`, `13. Klient (Android a desktop)`, `App.svelte`, `MainActivity`, `push_id`, `ScanActivity`?**
  _High betweenness centrality (0.350) - this node is a cross-community bridge._
- **What connects `ConnectionIssue`, `ConnectionState`, `ContactRequest` to the rest of the system?**
  _47 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ScanActivity.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `run()` connect `src-tauri/src/net.rs` to `Link`, `Chat.svelte`, `Shared`, `.emit`?**
  _High betweenness centrality (0.255) - this node is a cross-community bridge._
- **Should `15. Uživatelská identita, profil a funkce konverzace` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `push_id()` connect `push_id` to `Chat.svelte`, `15. Uživatelská identita, profil a funkce konverzace`, `13. Klient (Android a desktop)`, `ancord node`, `ratchet.py`, `4. Skrytí IP`, `Anonymita: co je potřeba dodělat v klientu`, `Melo v2 – architektura`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `push.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09871031746031746 - nodes in this community are weakly interconnected._