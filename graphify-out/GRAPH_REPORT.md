# Graph Report - ancord  (2026-12-18)

## Corpus Check
- 201 files · ~166,461 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .toml 29, .xml 13, (none) 10)

## Summary
- 3068 nodes · 8160 edges · 132 communities (107 shown, 25 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 431 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aab373ed`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- channel.rs
- StoreError
- push.test.ts
- index.ts
- ancord – protokol (verze 1)
- ratchet.rs
- sign.rs
- BuildTask.kt
- data.rs
- ancord node
- Channel
- package.json
- cloudflare.ts
- Registry
- crypto.ts
- canonical.rs
- CliError
- Onboarding.svelte
- Anonymita: co je potřeba dodělat v klientu
- NodeSocket
- types.ts
- ratchet.py
- ancord-core/src/net.rs
- core.rs
- push/store.ts
- user.rs
- client.rs
- deploy.ts
- n2n.rs
- Sink
- config.ts
- ancord-node/src/store.rs
- control.rs
- b64uEncode
- .with
- registry.ts
- b64u_encode
- contract.rs
- src-tauri/src/store.rs
- VirtualList.svelte
- screens.test.ts
- ancord-core/src/guard.rs
- Cmd
- NodeState
- peer.rs
- Store
- push_id
- app.svelte.ts
- handler.rs
- android_keystore.rs
- space.rs
- android_sync.rs
- Icon.svelte
- pair
- Melo v2 – architektura
- src/e2e.rs
- Profile
- local-forward.py
- ancord-node/src/profile.rs
- .unwrap
- server.rs
- SyncReceiver.kt
- Session
- Chat.svelte
- tauri.conf.json
- dataplane.rs
- three_nodes_register_challenge_route_and_admit
- .save
- vectors.test.ts
- 13. Klient (Android a desktop)
- App.svelte
- scheduler.ts
- message.rs
- pairwise.py
- devDependencies
- WorkerError
- register.rs
- cpu.ts
- scripts
- ContactDetail.svelte
- sha256
- scripts/tsconfig.json
- bootstrap.sh
- cleanup.sh
- compilerOptions
- Core
- BiometricKey
- BiometricKey.kt
- ancord
- Composer.svelte
- RO
- DeviceKey
- ancord klient (Android a desktop)
- default.json
- build.rs
- UiEvent
- Egress
- ancord-client
- encoding.ts
- ancord-node/src/main.rs
- MainActivity
- reach.rs
- Settings.svelte
- cpu.rs
- ThemeChoice
- ScanActivity
- Shared
- ticket.rs
- ancord-core/src/lib.rs
- Step
- install.sh
- identity.rs
- registration.ts
- ConnectionIssue
- super
- tests/e2e.rs
- routing.ts
- SeedRng
- vectors.rs
- space_bench.rs

## God Nodes (most connected - your core abstractions)
1. `NodeState` - 150 edges
2. `CliError` - 93 edges
3. `Core` - 79 edges
4. `Session` - 64 edges
5. `DataError` - 59 edges
6. `b64uEncode()` - 55 edges
7. `unix_now()` - 53 edges
8. `HttpError` - 50 edges
9. `NodeSocket` - 49 edges
10. `UserKeys` - 49 edges

## Surprising Connections (you probably didn't know these)
- `5.4 Push notifikace` --references--> `push_id()`  [INFERRED]
  ARCHITECTURE.md → spec/reference/pairwise.py
- `4. Push bez spojení identity` --references--> `push_id()`  [INFERRED]
  client/ANONYMITA.md → spec/reference/pairwise.py
- `E2E test (B1 až B4)` --references--> `push_id()`  [INFERRED]
  node/README.md → spec/reference/pairwise.py
- `Konfigurace nodu` --references--> `push_id()`  [INFERRED]
  node/README.md → spec/reference/pairwise.py
- `12.4 Pořadí prací a milníky` --references--> `CloudflareClient`  [INFERRED]
  ARCHITECTURE.md → worker/src/cloudflare.ts

## Import Cycles
- 1-file cycle: `node/crates/ancord-node/src/challenge/space.rs -> node/crates/ancord-node/src/challenge/space.rs`
- 2-file cycle: `node/crates/ancord-node/src/presence.rs -> node/crates/ancord-node/src/state.rs -> node/crates/ancord-node/src/presence.rs`
- 2-file cycle: `client/src-tauri/src/core.rs -> client/src-tauri/src/net.rs -> client/src-tauri/src/core.rs`

## Communities (132 total, 25 thin omitted)

### Community 1 - "channel.rs"
Cohesion: 0.09
Nodes (31): CHAN_FRAME_AAD, CHAN_KEYS_INFO, CHAN_LABEL, ChannelError, BadPublicKey, Decrypt, Exhausted, Padding (+23 more)

### Community 2 - "StoreError"
Cohesion: 0.13
Nodes (16): FAST, FAST, FAST, io(), KdfParams, KeychainDeviceKey, read_wrap(), StoreError (+8 more)

### Community 3 - "push.test.ts"
Cohesion: 0.10
Nodes (46): vitest, clock, sharedMockClient(), Domain, randomBytes(), resetRouteCache(), pushDeps, allMeasured() (+38 more)

### Community 4 - "index.ts"
Cohesion: 0.09
Nodes (57): workerSigner(), PushJob, ErrorCode, errorResponse(), STATUS, unwrap(), clientInfo(), expandIpv6() (+49 more)

### Community 5 - "ancord – protokol (verze 1)"
Cohesion: 0.07
Nodes (28): 11. Konfigurační parametry, 12. Testovací vektory, 1.1 Kódování, 1.2 Kanonické JSON, 1.3 Podpisy a doménová separace, 1.4 Chyby, 1. Konvence, 2. Identita nodu (+20 more)

### Community 6 - "ratchet.rs"
Cohesion: 0.07
Nodes (48): aad(), bootstrap_secret(), conversation_heals_after_a_state_leak(), dh(), Direction, InitiatorToResponder, ResponderToInitiator, ENC_HEADER_LEN (+40 more)

### Community 7 - "sign.rs"
Cohesion: 0.10
Nodes (21): auth_header(), DOMAIN_CHAN_CLIENT, DOMAIN_CHAN_NODE, DOMAIN_DIRECTORY, DOMAIN_HEARTBEAT, DOMAIN_INBOX_GUARD, DOMAIN_N2N_RESP, DOMAIN_PROFILE (+13 more)

### Community 8 - "BuildTask.kt"
Cohesion: 0.13
Nodes (3): BuildTask, Config, RustPlugin

### Community 9 - "data.rs"
Cohesion: 0.05
Nodes (62): profile_id(), ack(), ack_local(), anchors_in(), blocking(), check_ts(), DataError, BadRequest (+54 more)

### Community 10 - "ancord node"
Cohesion: 0.18
Nodes (11): ancord node, Bezpečnostní poznámky, CLI klient: běžné použití, CLI klient: konverzace podle veřejného klíče (jednotlivé kroky), CLI klient: zprávy se sdíleným tajemstvím, Docker, E2E test (B1 až B4), Instalace pro uživatele (+3 more)

### Community 11 - "Channel"
Cohesion: 0.16
Nodes (8): Channel, channel_roundtrip_detects_reorder_replay_and_tamper(), derive(), different_transcript_yields_different_keys(), Ephemeral, frame_counter_exhaustion_is_fatal(), FrameCipher, SessionKeys

### Community 12 - "package.json"
Cohesion: 0.11
Nodes (15): dependencies, @tauri-apps/api, name, private, type, version, points, jsdom (+7 more)

### Community 13 - "cloudflare.ts"
Cohesion: 0.09
Nodes (13): apply, cf(), Envelope, main(), ApiEnvelope, CloudflareClient, createCloudflareClient(), isManagedHostname() (+5 more)

### Community 14 - "Registry"
Cohesion: 0.12
Nodes (8): Result, toResult(), AuthCtx, BeginResult, ConfirmInput, ConfirmResult, unbanNode(), Registry

### Community 15 - "crypto.ts"
Cohesion: 0.07
Nodes (29): NodeAuth, verifyNodeRequest(), LEAF_BYTES, ED25519, HOSTNAME_ID_CHARS, hostnameOf(), nodeIdOf(), PKCS8_ED25519_PREFIX (+21 more)

### Community 16 - "canonical.rs"
Cohesion: 0.27
Nodes (8): canonical_bytes(), canonical_json(), CanonicalError, NotSafeInteger, MAX_SAFE, write_string(), write_value(), heartbeat()

### Community 17 - "CliError"
Cohesion: 0.12
Nodes (20): update_message(), open(), admission(), admit(), admit_unchecked(), CliError, Admission, AllFailed (+12 more)

### Community 18 - "Onboarding.svelte"
Cohesion: 0.17
Nodes (10): { size = 40, tile = true }, busy, create(), pass, pass2, slide, slides, step (+2 more)

### Community 19 - "Anonymita: co je potřeba dodělat v klientu"
Cohesion: 0.11
Nodes (15): 1.1 `ancord-core::net`, 1.2 Aplikace (`client/src-tauri/src/net.rs`), 1.3 CLI (`ancord-cli`), 1.4 Kritérium přijetí, 1. Relay místo přímého připojení (povinné, první krok), 3.1 Implementace, 3.2 Kritérium přijetí, 3. Režim Tor (volitelný, doporučený pro ohrožené uživatele) (+7 more)

### Community 20 - "NodeSocket"
Cohesion: 0.14
Nodes (23): b64u_encode(), ack_inbox(), lookup_profile(), message_status(), NodeSocket, now_s(), process_inbox(), publish_guard() (+15 more)

### Community 21 - "types.ts"
Cohesion: 0.12
Nodes (22): Args, Result, b64u(), createMockBackend(), digits(), fakeQr(), MockOptions, BiometricStatus (+14 more)

### Community 22 - "ratchet.py"
Cohesion: 0.16
Nodes (19): 9. Otevřené body, 13.2 Ratchet (klient ↔ klient), b64u(), bootstrap_seed(), dh(), header_aad(), header_key0(), header_nonce() (+11 more)

### Community 23 - "ancord-core/src/net.rs"
Cohesion: 0.09
Nodes (19): Accepted, Event, Message, Typing, HistoryEntry, INBOX_POW_BITS, InboxBatch, keepalive_after_real_message_only_and_not_shown() (+11 more)

### Community 24 - "core.rs"
Cohesion: 0.07
Nodes (15): BIO_FILE, ContactRec, conv_id(), IDENTITY_KEY, MAX_TEXT, msg_key(), NAME_KEY, now() (+7 more)

### Community 25 - "push/store.ts"
Cohesion: 0.12
Nodes (21): aesGcmDecrypt(), aesGcmEncrypt(), processPushBatch(), b64urJson(), CachedToken, createPushSender(), LogPushSender, pemToDer() (+13 more)

### Community 26 - "user.rs"
Cohesion: 0.08
Nodes (30): addresses_parse_with_or_without_the_scheme_and_reject_garbage(), dh(), ENVELOPE_HEAD, envelope_key(), ENVELOPE_VERSION, expand(), FirstRatchetKey, Own (+22 more)

### Community 27 - "client.rs"
Cohesion: 0.08
Nodes (34): attach_rid(), authenticate(), Bucket, close(), CLOSE_AUTH_TIMEOUT, CLOSE_BAD_FRAME, CLOSE_OVERLOADED, CLOSE_UNAUTHORIZED (+26 more)

### Community 29 - "deploy.ts"
Cohesion: 0.08
Nodes (21): dir, sizes, apply, blockers, cf(), Envelope, fail(), GENERATED_SECRETS (+13 more)

### Community 30 - "n2n.rs"
Cohesion: 0.22
Nodes (14): call(), call_once(), Established, Refused, Session, Exchange, Done, UnknownSession (+6 more)

### Community 31 - "Sink"
Cohesion: 0.15
Nodes (13): session_conv(), Cmd, Flush, Typing, Link, NetConfig, run(), set_state() (+5 more)

### Community 32 - "config.ts"
Cohesion: 0.13
Nodes (18): base, cache, ChallengeKind, DeepPartial, isObject(), loadConfig(), merge(), ProfileName (+10 more)

### Community 33 - "ancord-node/src/store.rs"
Cohesion: 0.08
Nodes (35): from_record(), ack_leaves_tombstone_that_blocks_late_put(), bump(), decode(), decode_guard(), decode_profile(), delivered_put_upgrades_pending(), encode() (+27 more)

### Community 34 - "control.rs"
Cohesion: 0.12
Nodes (7): KEEPALIVE, on_directory(), Outcome, Banned, Reconnect, Reregister, run()

### Community 35 - "b64uEncode"
Cohesion: 0.22
Nodes (6): canonicalBytes(), b64uEncode(), deletePush(), registerPush(), nowS(), TestNode

### Community 36 - ".with"
Cohesion: 0.19
Nodes (3): ready_keys(), save_contact_rec(), clean_name()

### Community 37 - "registry.ts"
Cohesion: 0.09
Nodes (48): ensureSchedule(), slotsOf(), Config, Signer, timeoutSignal(), RegCtx, broadcastDirectory(), DirectoryBody (+40 more)

### Community 38 - "b64u_encode"
Cohesion: 0.14
Nodes (5): BeginResponse, ConfirmResponse, nonce_b64(), signed_header(), WorkerClient

### Community 39 - "contract.rs"
Cohesion: 0.11
Nodes (19): BiometricStatus, ConnectionState, Connecting, Offline, Online, Contact, ConversationPage, ConversationSummary (+11 more)

### Community 40 - "src-tauri/src/store.rs"
Cohesion: 0.10
Nodes (21): auto(), CONTEXT, device_mode_reports_no_passphrase(), Env, Fake, FileDeviceKey, foreign_device_key_does_not_open(), keychain_is_preferred_and_file_is_not_created() (+13 more)

### Community 41 - "VirtualList.svelte"
Cohesion: 0.07
Nodes (22): 2.1 Pravidla, 2.2 Změny v `ancord-core::online`, 2.3 Kolik spojení, 2.4 Výběr nodu a časování, 2.5 Kritérium přijetí, 2. Kompartmenty: oddělená spojení (povinné), HeightIndex, bottom (+14 more)

### Community 42 - "screens.test.ts"
Cohesion: 0.43
Nodes (6): disposeListeners(), installMockBackend(), fresh(), click(), settle(), start()

### Community 43 - "ancord-core/src/guard.rs"
Cohesion: 0.15
Nodes (8): Guard, MAX_BITS, payload(), stamp(), STAMP_LEN, stamp_nonce(), stamp_valid(), TS_SKEW_S

### Community 44 - "Cmd"
Cohesion: 0.09
Nodes (22): Cmd, Connect, History, Inbox, Init, Keygen, Lookup, Online (+14 more)

### Community 45 - "NodeState"
Cohesion: 0.07
Nodes (30): handoff_if_needed(), purge_expired(), run(), add_subscriber(), after_store(), announce(), coalesce(), current_presence() (+22 more)

### Community 46 - "peer.rs"
Cohesion: 0.13
Nodes (28): Json, ack(), anchored_mailbox(), ApiError, deliver(), directory(), dispatch(), exchange() (+20 more)

### Community 47 - "Store"
Cohesion: 0.19
Nodes (8): prefix_end(), Store, Table, Contacts, Conversations, Identity, Messages, Settings

### Community 48 - "push_id"
Cohesion: 0.07
Nodes (48): 13.4 Jádro: crate `ancord-core`, 6.1 Anchory, 6.2 Šifrování a transport, 6.3 Online doručení a presence, 6.4 Identita uživatele a funkce konverzace, 6. Data plane (nody, Rust), 10.1 Registrace tokenu, 10.2 `POST /wake` (+40 more)

### Community 49 - "app.svelte.ts"
Cohesion: 0.24
Nodes (25): acceptContact(), addContact(), boot(), changePassphrase(), createIdentity(), declineContact(), deleteConversation(), enterReady() (+17 more)

### Community 50 - "handler.rs"
Cohesion: 0.25
Nodes (13): answer(), bandwidth(), cpu(), MAX_BW_BYTES, MAX_CPU_ITERS, MAX_INDICES, MAX_LANES, space_commit() (+5 more)

### Community 51 - "android_keystore.rs"
Cohesion: 0.14
Nodes (6): AndroidBiometric, Bridge, call(), call_on(), io(), JNI_OnLoad()

### Community 52 - "space.rs"
Cohesion: 0.10
Nodes (19): Backing, Mem, CHUNK, D0, DI, LEAF_BYTES, leaf_hash(), node_hash() (+11 more)

### Community 53 - "android_sync.rs"
Cohesion: 0.27
Nodes (3): Java_cz_melonet_ancord_SyncReceiver_nativeSync(), LogSink, run()

### Community 54 - "Icon.svelte"
Cohesion: 0.18
Nodes (9): tabOf(), totalUnread(), View, Name, { name, size = 22 }, paths, current, tabs (+1 more)

### Community 55 - "pair"
Cohesion: 0.19
Nodes (11): both_sides_agree_and_the_one_time_prekey_is_consumed(), each_conversation_gets_a_fresh_secret_and_third_parties_cannot_open(), keys_survive_a_roundtrip_through_the_file(), pair(), profile_checks_time_and_proof_of_work(), push_ids_are_stable_and_bound_to_the_mailbox(), rotation_deletes_old_prekeys_so_old_handshakes_cannot_be_opened_later(), safety_number_is_symmetric_and_pair_specific() (+3 more)

### Community 56 - "Melo v2 – architektura"
Cohesion: 0.07
Nodes (28): 10. Profily dev/prod a bootstrap, 11. Fáze, 12.1 Struktura projektu, 12.2 Pravidla práce, 12.3 Co musí dodat uživatel, 12.4 Pořadí prací a milníky, 12.5 Vývojové prostředí (`dev/`), 12.6 Instalace nodu pro kohokoli (`install/`) (+20 more)

### Community 57 - "src/e2e.rs"
Cohesion: 0.18
Nodes (11): free_port(), is_loopback_port(), LocalNet, NODES, online(), received(), repo(), state_of() (+3 more)

### Community 58 - "Profile"
Cohesion: 0.11
Nodes (13): ProofError, BadRequest, InvalidProof, is_for(), MAX_OTKS, parse_pk(), pow_nonce(), Profile (+5 more)

### Community 60 - "ancord-node/src/profile.rs"
Cohesion: 0.16
Nodes (9): local.sh script, put(), put_local(), to_record(), put_local(), to_record(), PutOutcome, Duplicate (+1 more)

### Community 61 - ".unwrap"
Cohesion: 0.22
Nodes (18): add_sends_a_name_only_intro_and_an_incoming_request_is_accepted_or_declined(), biometric_is_refused_for_a_profile_without_passphrase(), biometric_unlocks_only_a_passphrase_profile_and_password_still_works(), contact_shows_the_key_until_the_peer_name_arrives_and_a_label_wins(), contacts_reject_garbage_self_and_duplicates(), display_name_is_cleaned_persisted_and_sent_with_queued_messages(), identity_contacts_and_settings_survive_a_restart(), identity_is_created_once_and_address_has_the_scheme() (+10 more)

### Community 62 - "server.rs"
Cohesion: 0.13
Nodes (10): bandwidth_source(), BW_PATH, MAX_WITNESS_BYTES, proof(), PROOF_PATH, router(), scrub_client_metadata(), scrub_removes_every_client_ip_and_location_header() (+2 more)

### Community 64 - "Session"
Cohesion: 0.09
Nodes (29): create_user(), load_session(), load_user(), lock_file(), save_session(), save_user(), write_private(), Cli (+21 more)

### Community 65 - "Chat.svelte"
Cohesion: 0.09
Nodes (30): 13.14 Milníky fáze D, contactName(), byName(), collator, connLabel, connText(), dayLabel(), fold() (+22 more)

### Community 66 - "tauri.conf.json"
Cohesion: 0.10
Nodes (20): minSdkVersion, app, security, windows, withGlobalTauri, build, beforeBuildCommand, beforeDevCommand (+12 more)

### Community 67 - "dataplane.rs"
Cohesion: 0.08
Nodes (50): unix_now(), Identity, anchors_of(), anchors_send_signed_wake_only_for_new_messages_with_push_id(), call_peer(), caller_rejects_responder_that_cannot_prove_identity(), cluster(), cluster_with_worker() (+42 more)

### Community 68 - "three_nodes_register_challenge_route_and_admit"
Cohesion: 0.16
Nodes (9): address(), eventually(), free_port(), NodeProc, Proc, spawn_node(), three_nodes_register_challenge_route_and_admit(), worker_dir() (+1 more)

### Community 69 - ".save"
Cohesion: 0.24
Nodes (6): StorePersist, deliver(), keepalive_if_due(), Prepared, transmit(), transmit_with_push()

### Community 70 - "vectors.test.ts"
Cohesion: 0.08
Nodes (41): keyOf(), main(), out, PKCS8, seedOf(), write(), requestPayload(), canonicalJson() (+33 more)

### Community 71 - "13. Klient (Android a desktop)"
Cohesion: 0.13
Nodes (16): 13.10 Platformní specifika, 13.11 Rozpočet výkonu (cíle, měří se), 13.12 Struktura `client/`, 13.13 Testování, 13.15 Mimo rozsah v1 klienta, 13.1 Cíle a pořadí priorit, 13.2 Volba technologie, 13.3 Vrstvy a hranice důvěry (+8 more)

### Community 72 - "App.svelte"
Cohesion: 0.07
Nodes (30): hasMain, top, app, errText(), isTopLevel(), unlockWithBiometric(), installDevBackend(), { title, subtitle, onback, hideBackOnWide = false, large = false, lead, right } (+22 more)

### Community 73 - "scheduler.ts"
Cohesion: 0.12
Nodes (47): ALLOWED_COLUMNS, bwAuthorize(), bwRecord, ChallengeRow, challengeTick(), combineBandwidth(), Dim, DIM_COL (+39 more)

### Community 74 - "message.rs"
Cohesion: 0.27
Nodes (9): Content, FRAME_V1, MAX_NAME_BYTES, MAX_NAME_CHARS, name_and_text_round_trip(), names_are_cleaned_and_limited(), pack(), text_starting_with_the_marker_is_escaped_by_a_frame() (+1 more)

### Community 75 - "pairwise.py"
Cohesion: 0.10
Nodes (22): b64u(), ed_sign(), hchacha20(), qr(), hkdf64(), main(), frame(), pad() (+14 more)

### Community 76 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, jsdom, svelte, svelte-check, @sveltejs/vite-plugin-svelte, @tauri-apps/cli, @tsconfig/svelte, @types/node (+3 more)

### Community 77 - "WorkerError"
Cohesion: 0.20
Nodes (4): WorkerError, Api, Protocol, Transport

### Community 78 - "register.rs"
Cohesion: 0.14
Nodes (8): hostname_matches(), activate(), register(), Registration, run(), start(), Tunnel, backoff()

### Community 79 - "cpu.ts"
Cohesion: 0.29
Nodes (10): advance(), advanceNative(), computeCheckpoints(), CpuParams, CpuVerdict, laneStart(), verifyCpu(), pickIndices() (+2 more)

### Community 80 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, budget, build, check, dev, preview, tauri, test (+1 more)

### Community 81 - "ContactDetail.svelte"
Cohesion: 0.25
Nodes (6): confirmDelete, contact, copied, editing, label, safety

### Community 82 - "sha256"
Cohesion: 0.38
Nodes (3): leading_zero_bits(), solve(), valid()

### Community 83 - "scripts/tsconfig.json"
Cohesion: 0.29
Nodes (6): ../tsconfig.json, compilerOptions, lib, types, extends, include

### Community 86 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, module, moduleResolution, noUncheckedIndexedAccess, noUnusedLocals, skipLibCheck, strict, target (+4 more)

### Community 87 - "Core"
Cohesion: 0.10
Nodes (35): Core, address_get(), address_qr(), apply_protection(), AppSink, biometric_disable(), biometric_enable(), biometric_status() (+27 more)

### Community 90 - "BiometricKey.kt"
Cohesion: 0.11
Nodes (3): BiometricKey, AuthenticationCallback, KeystoreKey

### Community 91 - "ancord"
Cohesion: 0.25
Nodes (7): ancord, Cloudflare (firemní zóna melonet.cz), graphify, Konvence, Postup, Příkazy, Struktura

### Community 92 - "Composer.svelte"
Cohesion: 0.43
Nodes (6): area, onInput(), onKey(), setTyping(), submit(), text

### Community 95 - "DeviceKey"
Cohesion: 0.38
Nodes (3): AndroidKeystoreDeviceKey, AutoDeviceKey, DeviceKey

### Community 97 - "ancord klient (Android a desktop)"
Cohesion: 0.05
Nodes (34): ancord klient (Android a desktop), Android release APK, Architektura UI, Pravidla (§13.5), Příkazy, Stav proti milníkům (§13.14), Síť, Vzhled (0.2.0) (+26 more)

### Community 98 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 100 - "UiEvent"
Cohesion: 0.15
Nodes (10): UiEvent, ConnectionIssue, ConnectionState, ContactRequest, ContactUpdate, DeliveryState, MessageReceived, Typing (+2 more)

### Community 106 - "encoding.ts"
Cohesion: 0.12
Nodes (28): RFC-8785, Json, blobKey(), BwDir, ensureBlob(), signBwToken(), verifyBwToken(), hmacSha256() (+20 more)

### Community 109 - "ancord-node/src/main.rs"
Cohesion: 0.24
Nodes (5): NodeError, main(), resolve_worker_key(), run(), shutdown_signal()

### Community 112 - "reach.rs"
Cohesion: 0.20
Nodes (5): MAX_REPORTED, PeerHealth, pull_directory(), PULL_MIN_INTERVAL_S, Reach

### Community 113 - "Settings.svelte"
Cohesion: 0.17
Nodes (10): { checked, onchange, label }, locks, pwBad, pwBusy, pwDone, pwNew, pwNew2, pwOld (+2 more)

### Community 114 - "cpu.rs"
Cohesion: 0.53
Nodes (5): compute_checkpoints(), CpuError, BadParams, lane_checkpoints(), lane_start()

### Community 115 - "ThemeChoice"
Cohesion: 0.40
Nodes (4): Settings, ThemeChoice, Dark, Light

### Community 117 - "Shared"
Cohesion: 0.12
Nodes (3): Inner, lock_err(), Shared

### Community 118 - "ticket.rs"
Cohesion: 0.12
Nodes (14): DirectoryBody, DirectoryNode, DirectoryParams, node_id_of(), TicketBody, TicketError, BadSignature, Expired (+6 more)

### Community 122 - "Step"
Cohesion: 0.40
Nodes (4): Step, Frame, Line, Quit

### Community 125 - "install.sh"
Cohesion: 0.67
Nodes (5): die(), fetch(), say(), install.sh script, verify()

### Community 126 - "identity.rs"
Cohesion: 0.08
Nodes (11): System, Claimed, Config, HOSTNAME_ID_CHARS, hostname_of(), KEY_FILE, key_persists_with_private_mode(), loose_permissions_are_rejected() (+3 more)

### Community 127 - "registration.ts"
Cohesion: 0.18
Nodes (17): MockCloudflareClient, genesisSet(), HttpError, reqB64(), requireMethod(), activate(), assertAsnNotPenalized(), assertLimits() (+9 more)

### Community 128 - "ConnectionIssue"
Cohesion: 0.29
Nodes (7): ConnectionIssue, NodeRejected, NodeUnreachable, ProtocolMismatch, RouteUntrusted, WorkerError, WorkerUnreachable

### Community 129 - "super"
Cohesion: 0.18
Nodes (4): base32_encode(), anchors(), deterministic_and_bounded(), weight()

### Community 130 - "tests/e2e.rs"
Cohesion: 0.04
Nodes (12): classify(), MAX_BACKOFF_S, PING_EVERY, STATUS_EVERY, SYNC_LIMIT, main(), PUSH_FILE, MAX_SUBSCRIPTIONS (+4 more)

### Community 132 - "routing.ts"
Cohesion: 0.33
Nodes (8): ClientGeo, distanceKm(), haversineKm(), pickP2C(), selectNodes(), Snapshot, SnapshotNode, weightedIndex()

### Community 188 - "vectors.rs"
Cohesion: 0.28
Nodes (23): b64u_decode(), b64u_decode_array(), arr(), bob_profile_push_id(), canonical(), channel_client_node(), channel_node_node(), channel_padding() (+15 more)

### Community 194 - "space_bench.rs"
Cohesion: 0.23
Nodes (12): attack(), Attacker, build(), CHAIN, log2_arg(), main(), open_round(), OPENINGS (+4 more)

## Knowledge Gaps
- **134 isolated node(s):** `@tauri-apps/cli`, `@tsconfig/svelte`, `@types/node`, `jsdom`, `svelte-check` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 925 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `push_id()` connect `push_id` to `Chat.svelte`, `13. Klient (Android a desktop)`, `ancord node`, `pairwise.py`, `Anonymita: co je potřeba dodělat v klientu`, `ratchet.py`, `Melo v2 – architektura`?**
  _High betweenness centrality (0.321) - this node is a cross-community bridge._
- **What connects `@tauri-apps/cli`, `@tsconfig/svelte`, `@types/node` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ScanActivity.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `13.14 Milníky fáze D` connect `Chat.svelte` to `b64uEncode`, `13. Klient (Android a desktop)`, `MainActivity`, `push_id`, `app.svelte.ts`, `ScanActivity`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `channel.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.09365079365079365 - nodes in this community are weakly interconnected._
- **Why does `wake()` connect `push_id` to `b64uEncode`, `push.test.ts`, `13. Klient (Android a desktop)`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `StoreError` be split into smaller, more focused modules?**
  _Cohesion score 0.12643678160919541 - nodes in this community are weakly interconnected._