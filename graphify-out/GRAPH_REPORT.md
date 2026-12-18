# Graph Report - ancord  (2026-12-18)

## Corpus Check
- 201 files · ~164,536 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .toml 29, .xml 13, (none) 10)

## Summary
- 3074 nodes · 8122 edges · 135 communities (105 shown, 30 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 429 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7003850f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AutoDeviceKey
- CloudflareClient
- push.test.ts
- index.ts
- ancord – protokol (verze 1)
- Ratchet
- sign.rs
- BuildTask.kt
- data.rs
- ratchet.py
- channel.rs
- package.json
- RealCloudflareClient
- Registry
- config.ts
- vectors.rs
- ancord-core/src/net.rs
- Me.svelte
- errText
- NodeSocket
- types.ts
- Session
- tests/e2e.rs
- core.rs
- push/store.ts
- .initiate_with
- DataError
- deploy.ts
- dataplane.rs
- Cmd
- StoreError
- ancord-node/src/store.rs
- control.rs
- b64uEncode
- .with
- registry.ts
- b64u_decode_array
- contract.rs
- Store
- VirtualList.svelte
- ancord-core/src/guard.rs
- user.rs
- NodeState
- peer.rs
- client.rs
- push_id
- app.svelte.ts
- handler.rs
- android_keystore.rs
- space.rs
- android_sync.rs
- Icon.svelte
- local-forward.py
- Melo v2 – architektura
- src/e2e.rs
- Profile
- Šest nodů v Dockeru (C3)
- ancord-node/src/profile.rs
- .unwrap
- server.rs
- SyncReceiver.kt
- ratchet.rs
- Chat.svelte
- tauri.conf.json
- identity.rs
- three_nodes_register_challenge_route_and_admit
- UserKeys
- crypto.ts
- 13. Klient (Android a desktop)
- App.svelte
- scheduler.ts
- .new
- pairwise.py
- src-tauri/src/store.rs
- ancord klient (Android a desktop)
- duration
- ancord Worker
- pair
- seal_header
- CliError
- scripts/tsconfig.json
- bootstrap.sh
- cleanup.sh
- compilerOptions
- Core
- run
- BiometricKey
- BiometricKey.kt
- ancord
- mailbox_push_key
- RO
- MockCloudflareClient
- ancord node
- default.json
- build.rs
- UiEvent
- ancord-core/src/lib.rs
- ancord-client
- bandwidth.ts
- ancord-node/src/main.rs
- MainActivity
- reach.rs
- Settings.svelte
- Channel
- sha256
- ScanActivity
- .store
- message.rs
- scoring.ts
- KdfParams
- b64u_encode
- Step
- ContactDetail.svelte
- Composer.svelte
- install.sh
- serialize
- registration.ts
- ConnectionIssue
- super
- src-tauri/src/net.rs
- routing.ts
- Egress
- path

## God Nodes (most connected - your core abstractions)
1. `NodeState` - 150 edges
2. `CliError` - 93 edges
3. `Core` - 79 edges
4. `Session` - 64 edges
5. `DataError` - 59 edges
6. `b64uEncode()` - 55 edges
7. `unix_now()` - 53 edges
8. `NodeSocket` - 49 edges
9. `UserKeys` - 49 edges
10. `HttpError` - 48 edges

## Surprising Connections (you probably didn't know these)
- `5.4 Push notifikace` --references--> `push_id()`  [INFERRED]
  ARCHITECTURE.md → spec/reference/pairwise.py
- `4. Push bez spojení identity` --references--> `push_id()`  [INFERRED]
  client/ANONYMITA.md → spec/reference/pairwise.py
- `E2E test (B1 až B4)` --references--> `push_id()`  [INFERRED]
  README.md → spec/reference/pairwise.py
- `Konfigurace nodu` --references--> `push_id()`  [INFERRED]
  README.md → spec/reference/pairwise.py
- `12.4 Pořadí prací a milníky` --references--> `CloudflareClient`  [INFERRED]
  ARCHITECTURE.md → worker/src/cloudflare.ts

## Import Cycles
- 1-file cycle: `crates/ancord-node/src/challenge/space.rs -> crates/ancord-node/src/challenge/space.rs`
- 2-file cycle: `crates/ancord-node/src/presence.rs -> crates/ancord-node/src/state.rs -> crates/ancord-node/src/presence.rs`
- 2-file cycle: `client/src-tauri/src/core.rs -> client/src-tauri/src/net.rs -> client/src-tauri/src/core.rs`

## Communities (135 total, 30 thin omitted)

### Community 3 - "push.test.ts"
Cohesion: 0.09
Nodes (52): vitest, ApiEnvelope, createCloudflareClient(), MockCall, sharedMockClient(), loadConfig(), validate(), withOverrides() (+44 more)

### Community 4 - "index.ts"
Cohesion: 0.11
Nodes (54): NodeAuth, verifyNodeRequest(), clock, verifySig(), b64uDecodeLen(), ErrorCode, errorResponse(), HttpError (+46 more)

### Community 5 - "ancord – protokol (verze 1)"
Cohesion: 0.07
Nodes (27): 11. Konfigurační parametry, 12. Testovací vektory, 1.1 Kódování, 1.2 Kanonické JSON, 1.3 Podpisy a doménová separace, 1.4 Chyby, 1. Konvence, 2. Identita nodu (+19 more)

### Community 6 - "Ratchet"
Cohesion: 0.12
Nodes (18): dh(), expand(), kdf_rk(), message_key(), MessageKey, next_chain_key(), Opened, Ratchet (+10 more)

### Community 7 - "sign.rs"
Cohesion: 0.10
Nodes (21): auth_header(), DOMAIN_CHAN_CLIENT, DOMAIN_CHAN_NODE, DOMAIN_DIRECTORY, DOMAIN_HEARTBEAT, DOMAIN_INBOX_GUARD, DOMAIN_N2N_RESP, DOMAIN_PROFILE (+13 more)

### Community 8 - "BuildTask.kt"
Cohesion: 0.13
Nodes (3): BuildTask, Config, RustPlugin

### Community 9 - "data.rs"
Cohesion: 0.09
Nodes (35): ack(), ack_local(), anchors_in(), blocking(), DEFAULT_FETCH, fan_out(), fetch(), find_node() (+27 more)

### Community 10 - "ratchet.py"
Cohesion: 0.17
Nodes (19): 13.2 Ratchet (klient ↔ klient), b64u(), bootstrap_seed(), dh(), header_aad(), header_key0(), header_nonce(), hkdf() (+11 more)

### Community 11 - "channel.rs"
Cohesion: 0.09
Nodes (32): CHAN_FRAME_AAD, CHAN_KEYS_INFO, CHAN_LABEL, ChannelError, BadPublicKey, Decrypt, Exhausted, Padding (+24 more)

### Community 12 - "package.json"
Cohesion: 0.06
Nodes (33): dependencies, @tauri-apps/api, devDependencies, jsdom, svelte, svelte-check, @sveltejs/vite-plugin-svelte, @tauri-apps/cli (+25 more)

### Community 13 - "RealCloudflareClient"
Cohesion: 0.17
Nodes (8): apply, cf(), Envelope, main(), isManagedHostname(), MANAGED_COMMENT, RealCloudflareClient, TUNNEL_NAME_PREFIX

### Community 14 - "Registry"
Cohesion: 0.12
Nodes (7): Result, toResult(), AuthCtx, BeginResult, ConfirmInput, ConfirmResult, Registry

### Community 15 - "config.ts"
Cohesion: 0.09
Nodes (26): base, cache, ChallengeKind, Config, DeepPartial, isObject(), merge(), ProfileName (+18 more)

### Community 16 - "vectors.rs"
Cohesion: 0.06
Nodes (45): canonical_bytes(), canonical_json(), CanonicalError, NotSafeInteger, MAX_SAFE, write_string(), write_value(), b64u_decode() (+37 more)

### Community 17 - "ancord-core/src/net.rs"
Cohesion: 0.10
Nodes (18): open(), admission(), admit(), admit_unchecked(), AllFailed, connect_any(), HistoryEntry, INBOX_POW_BITS (+10 more)

### Community 18 - "Me.svelte"
Cohesion: 0.18
Nodes (9): address, copied, name, nameSaved, qr, qrSrc, savedName, saveName() (+1 more)

### Community 19 - "errText"
Cohesion: 0.11
Nodes (21): 13.14 Milníky fáze D, 1.2 Aplikace (`client/src-tauri/src/net.rs`), errText(), unlock(), unlockWithBiometric(), ConnectionIssue, bio, busy (+13 more)

### Community 20 - "NodeSocket"
Cohesion: 0.14
Nodes (20): b64u_encode(), ack_inbox(), Connection, message_status(), NodeSocket, publish_guard(), publish_profile(), read_frame() (+12 more)

### Community 21 - "types.ts"
Cohesion: 0.10
Nodes (28): disposeListeners(), Args, Result, b64u(), createMockBackend(), digits(), fakeQr(), installMockBackend() (+20 more)

### Community 22 - "Session"
Cohesion: 0.15
Nodes (13): StorePersist, deliver(), keepalive_after_real_message_only_and_not_shown(), keepalive_if_due(), now_s(), pair(), Prepared, Role (+5 more)

### Community 23 - "tests/e2e.rs"
Cohesion: 0.05
Nodes (7): main(), PUSH_FILE, MAX_SUBSCRIPTIONS, ADMIN, admin_nodes(), forward(), ZONE

### Community 24 - "core.rs"
Cohesion: 0.07
Nodes (11): BIO_FILE, conv_id(), IDENTITY_KEY, MAX_TEXT, msg_key(), NAME_KEY, now(), now_ms() (+3 more)

### Community 25 - "push/store.ts"
Cohesion: 0.08
Nodes (31): 1.1 `ancord-core::net`, aesGcmDecrypt(), aesGcmEncrypt(), Env, PushJob, queue(), AdmitOptions, AdmitResult (+23 more)

### Community 26 - ".initiate_with"
Cohesion: 0.20
Nodes (11): dh(), envelope_key(), Spk, spk_id(), UserError, BadEnvelope, BadProfile, PrekeyGone (+3 more)

### Community 27 - "DataError"
Cohesion: 0.12
Nodes (30): attach_rid(), do_ack(), do_fetch(), do_inbox_guard(), do_profile_get(), do_profile_put(), do_send(), do_status() (+22 more)

### Community 29 - "deploy.ts"
Cohesion: 0.08
Nodes (21): dir, sizes, apply, blockers, cf(), Envelope, fail(), GENERATED_SECRETS (+13 more)

### Community 30 - "dataplane.rs"
Cohesion: 0.06
Nodes (64): unix_now(), call(), call_once(), Established, Refused, Session, Exchange, Done (+56 more)

### Community 31 - "Cmd"
Cohesion: 0.09
Nodes (22): Cmd, Connect, History, Inbox, Init, Keygen, Lookup, Online (+14 more)

### Community 32 - "StoreError"
Cohesion: 0.15
Nodes (14): AndroidKeystoreDeviceKey, DeviceKey, io(), KeychainDeviceKey, read_wrap(), StoreError, Corrupt, Io (+6 more)

### Community 33 - "ancord-node/src/store.rs"
Cohesion: 0.06
Nodes (40): from_record(), to_record(), ack_leaves_tombstone_that_blocks_late_put(), bump(), decode(), decode_guard(), decode_profile(), delivered_put_upgrades_pending() (+32 more)

### Community 34 - "control.rs"
Cohesion: 0.07
Nodes (13): heartbeat(), KEEPALIVE, on_directory(), Outcome, Banned, Reconnect, Reregister, run() (+5 more)

### Community 35 - "b64uEncode"
Cohesion: 0.22
Nodes (6): canonicalBytes(), b64uEncode(), deletePush(), registerPush(), nowS(), TestNode

### Community 36 - ".with"
Cohesion: 0.17
Nodes (6): ContactRec, OutItem, ready_keys(), save_contact_rec(), short_key(), StoredContact

### Community 37 - "registry.ts"
Cohesion: 0.11
Nodes (40): Json, startNext(), Signer, RegCtx, broadcastDirectory(), DirectoryBody, DirectoryNode, eligibleForDirectory() (+32 more)

### Community 38 - "b64u_decode_array"
Cohesion: 0.13
Nodes (8): WorkerError, Api, Protocol, Transport, BeginResponse, ConfirmResponse, nonce_b64(), signed_header()

### Community 39 - "contract.rs"
Cohesion: 0.11
Nodes (19): BiometricStatus, ConnectionState, Connecting, Offline, Online, Contact, ConversationPage, ConversationSummary (+11 more)

### Community 40 - "Store"
Cohesion: 0.15
Nodes (13): passphrase_is_required_and_checked(), plaintext_is_not_in_the_file(), prefix_end(), records_survive_a_restart(), scan_and_delete_prefix_are_scoped(), Store, Table, Contacts (+5 more)

### Community 41 - "VirtualList.svelte"
Cohesion: 0.05
Nodes (35): 0. Proč a proti komu, 1.3 CLI (`ancord-cli`), 1.4 Kritérium přijetí, 1. Relay místo přímého připojení (povinné, první krok), 2.1 Pravidla, 2.2 Změny v `ancord-core::online`, 2.3 Kolik spojení, 2.4 Výběr nodu a časování (+27 more)

### Community 43 - "ancord-core/src/guard.rs"
Cohesion: 0.11
Nodes (7): MAX_BITS, payload(), stamp(), STAMP_LEN, stamp_nonce(), stamp_valid(), TS_SKEW_S

### Community 44 - "user.rs"
Cohesion: 0.11
Nodes (20): address_uri(), addresses_parse_with_or_without_the_scheme_and_reject_garbage(), ENVELOPE_HEAD, ENVELOPE_VERSION, expand(), FirstRatchetKey, Own, Peer (+12 more)

### Community 45 - "NodeState"
Cohesion: 0.08
Nodes (25): add_subscriber(), after_store(), announce(), coalesce(), current_presence(), deliver_local(), deliver_online(), deliver_typing() (+17 more)

### Community 46 - "peer.rs"
Cohesion: 0.12
Nodes (29): Json, ack(), anchored_mailbox(), ApiError, deliver(), directory(), dispatch(), exchange() (+21 more)

### Community 47 - "client.rs"
Cohesion: 0.09
Nodes (19): authenticate(), Bucket, close(), CLOSE_AUTH_TIMEOUT, CLOSE_BAD_FRAME, CLOSE_OVERLOADED, CLOSE_UNAUTHORIZED, ConnGuard (+11 more)

### Community 48 - "push_id"
Cohesion: 0.07
Nodes (46): 6.1 Anchory, 6.2 Šifrování a transport, 6.3 Online doručení a presence, 6.4 Identita uživatele a funkce konverzace, 6. Data plane (nody, Rust), 10.1 Registrace tokenu, 10.2 `POST /wake`, 10. Push (+38 more)

### Community 49 - "app.svelte.ts"
Cohesion: 0.25
Nodes (24): acceptContact(), addContact(), boot(), changePassphrase(), createIdentity(), declineContact(), deleteConversation(), enterReady() (+16 more)

### Community 50 - "handler.rs"
Cohesion: 0.25
Nodes (13): answer(), bandwidth(), cpu(), MAX_BW_BYTES, MAX_CPU_ITERS, MAX_INDICES, MAX_LANES, space_commit() (+5 more)

### Community 51 - "android_keystore.rs"
Cohesion: 0.13
Nodes (6): AndroidBiometric, Bridge, call(), call_on(), io(), JNI_OnLoad()

### Community 52 - "space.rs"
Cohesion: 0.07
Nodes (31): attack(), Attacker, build(), CHAIN, log2_arg(), main(), open_round(), OPENINGS (+23 more)

### Community 53 - "android_sync.rs"
Cohesion: 0.27
Nodes (3): Java_cz_melonet_ancord_SyncReceiver_nativeSync(), LogSink, run()

### Community 54 - "Icon.svelte"
Cohesion: 0.12
Nodes (13): app, tabOf(), totalUnread(), View, Name, { name, size = 22 }, paths, current (+5 more)

### Community 56 - "Melo v2 – architektura"
Cohesion: 0.07
Nodes (28): 10. Profily dev/prod a bootstrap, 11. Fáze, 12.1 Struktura projektu, 12.2 Pravidla práce, 12.3 Co musí dodat uživatel, 12.4 Pořadí prací a milníky, 12.5 Vývojové prostředí (`dev/`), 12.6 Instalace nodu pro kohokoli (`install/`) (+20 more)

### Community 57 - "src/e2e.rs"
Cohesion: 0.17
Nodes (11): free_port(), is_loopback_port(), LocalNet, NODES, online(), received(), repo(), state_of() (+3 more)

### Community 58 - "Profile"
Cohesion: 0.13
Nodes (12): ProofError, BadRequest, InvalidProof, is_for(), MAX_OTKS, parse_pk(), pow_nonce(), Profile (+4 more)

### Community 59 - "Šest nodů v Dockeru (C3)"
Cohesion: 0.20
Nodes (9): dev, Failover, Kontrola, Lokální běh bez Dockeru a Cloudflare, Nový node, výměna klíče, Postup, Požadavky na server, Úklid (+1 more)

### Community 60 - "ancord-node/src/profile.rs"
Cohesion: 0.10
Nodes (16): local.sh script, Guard, profile_id(), from_record(), handoff(), put(), put_local(), to_record() (+8 more)

### Community 61 - ".unwrap"
Cohesion: 0.25
Nodes (17): add_sends_a_name_only_intro_and_an_incoming_request_is_accepted_or_declined(), biometric_is_refused_for_a_profile_without_passphrase(), biometric_unlocks_only_a_passphrase_profile_and_password_still_works(), contact_shows_the_key_until_the_peer_name_arrives_and_a_label_wins(), contacts_reject_garbage_self_and_duplicates(), display_name_is_cleaned_persisted_and_sent_with_queued_messages(), identity_contacts_and_settings_survive_a_restart(), identity_is_created_once_and_address_has_the_scheme() (+9 more)

### Community 62 - "server.rs"
Cohesion: 0.14
Nodes (9): bandwidth_source(), BW_PATH, MAX_WITNESS_BYTES, proof(), PROOF_PATH, scrub_client_metadata(), scrub_removes_every_client_ip_and_location_header(), scrub_request() (+1 more)

### Community 64 - "ratchet.rs"
Cohesion: 0.16
Nodes (18): aad(), conversation_heals_after_a_state_leak(), ENC_HEADER_LEN, forged_message_does_not_advance_state(), gap_limit(), garbage_is_rejected(), header_hides_ratchet_key_and_counters(), HEADER_LEN (+10 more)

### Community 65 - "Chat.svelte"
Cohesion: 0.10
Nodes (29): contactName(), byName(), collator, connLabel, connText(), dayLabel(), fold(), hue() (+21 more)

### Community 66 - "tauri.conf.json"
Cohesion: 0.10
Nodes (20): minSdkVersion, app, security, windows, withGlobalTauri, build, beforeBuildCommand, beforeDevCommand (+12 more)

### Community 67 - "identity.rs"
Cohesion: 0.12
Nodes (7): node_id_of(), HOSTNAME_ID_CHARS, hostname_of(), Identity, KEY_FILE, key_persists_with_private_mode(), loose_permissions_are_rejected()

### Community 68 - "three_nodes_register_challenge_route_and_admit"
Cohesion: 0.13
Nodes (14): address(), Event, Message, Typing, next_event(), next_pushed(), eventually(), free_port() (+6 more)

### Community 69 - "UserKeys"
Cohesion: 0.18
Nodes (9): Accepted, InboxBatch, lookup_profile(), process_inbox(), safety(), stamped(), start_conversation(), inbox_id() (+1 more)

### Community 70 - "crypto.ts"
Cohesion: 0.06
Nodes (71): RFC-8785, keyOf(), main(), out, PKCS8, seedOf(), write(), requestPayload() (+63 more)

### Community 71 - "13. Klient (Android a desktop)"
Cohesion: 0.12
Nodes (17): 13.10 Platformní specifika, 13.11 Rozpočet výkonu (cíle, měří se), 13.12 Struktura `client/`, 13.13 Testování, 13.15 Mimo rozsah v1 klienta, 13.1 Cíle a pořadí priorit, 13.2 Volba technologie, 13.3 Vrstvy a hranice důvěry (+9 more)

### Community 72 - "App.svelte"
Cohesion: 0.15
Nodes (9): version, hasMain, top, isTopLevel(), installDevBackend(), { title, subtitle, onback, hideBackOnWide = false, large = false, lead, right }, { size = 40, tile = true }, points (+1 more)

### Community 73 - "scheduler.ts"
Cohesion: 0.13
Nodes (42): ALLOWED_COLUMNS, bwAuthorize(), bwRecord, ChallengeRow, challengeTick(), combineBandwidth(), Dim, DIM_COL (+34 more)

### Community 74 - ".new"
Cohesion: 0.24
Nodes (7): bootstrap_secret(), Direction, InitiatorToResponder, ResponderToInitiator, initial_header_key(), mailbox_id(), root_key()

### Community 75 - "pairwise.py"
Cohesion: 0.10
Nodes (23): 13.4 Jádro: crate `ancord-core`, b64u(), ed_sign(), hchacha20(), qr(), hkdf64(), main(), frame() (+15 more)

### Community 76 - "src-tauri/src/store.rs"
Cohesion: 0.10
Nodes (16): auto(), CONTEXT, device_mode_reports_no_passphrase(), Env, Fake, FileDeviceKey, foreign_device_key_does_not_open(), keychain_is_preferred_and_file_is_not_created() (+8 more)

### Community 77 - "ancord klient (Android a desktop)"
Cohesion: 0.20
Nodes (9): ancord klient (Android a desktop), Android release APK, Architektura UI, Pravidla (§13.5), Příkazy, Stav proti milníkům (§13.14), Síť, Vzhled (0.2.0) (+1 more)

### Community 79 - "ancord Worker"
Cohesion: 0.25
Nodes (7): ancord Worker, Konfigurace, Nasazení (fáze C1 a C2), Příkazy, Správa (`Authorization: Bearer $ADMIN_TOKEN`), Struktura, Tajemství (`wrangler secret put`, nikdy do gitu)

### Community 80 - "pair"
Cohesion: 0.24
Nodes (9): both_sides_agree_and_the_one_time_prekey_is_consumed(), each_conversation_gets_a_fresh_secret_and_third_parties_cannot_open(), pair(), profile_checks_time_and_proof_of_work(), rotation_deletes_old_prekeys_so_old_handshakes_cannot_be_opened_later(), safety_number_is_symmetric_and_pair_specific(), stale_profiles_are_refused(), tampered_forged_and_foreign_input_is_refused() (+1 more)

### Community 81 - "seal_header"
Cohesion: 0.48
Nodes (5): Header, header_aad(), header_nonce(), open_header(), seal_header()

### Community 82 - "CliError"
Cohesion: 0.12
Nodes (17): update_message(), create_user(), load_session(), lock_file(), save_session(), save_user(), write_private(), DirStore (+9 more)

### Community 83 - "scripts/tsconfig.json"
Cohesion: 0.29
Nodes (6): ../tsconfig.json, compilerOptions, lib, types, extends, include

### Community 86 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, module, moduleResolution, noUncheckedIndexedAccess, noUnusedLocals, skipLibCheck, strict, target (+4 more)

### Community 87 - "Core"
Cohesion: 0.10
Nodes (35): Core, address_get(), address_qr(), apply_protection(), AppSink, biometric_disable(), biometric_enable(), biometric_status() (+27 more)

### Community 88 - "run"
Cohesion: 0.20
Nodes (14): load_user(), Cli, conversation_files(), load_push(), load_session(), now(), online_session(), OnlineCtx (+6 more)

### Community 90 - "BiometricKey.kt"
Cohesion: 0.11
Nodes (3): BiometricKey, AuthenticationCallback, KeystoreKey

### Community 91 - "ancord"
Cohesion: 0.25
Nodes (7): ancord, Cloudflare (firemní zóna melonet.cz), graphify, Konvence, Postup, Příkazy, Struktura

### Community 92 - "mailbox_push_key"
Cohesion: 0.33
Nodes (3): keys_survive_a_roundtrip_through_the_file(), mailbox_push_key(), push_ids_are_stable_and_bound_to_the_mailbox()

### Community 97 - "ancord node"
Cohesion: 0.09
Nodes (20): ancord node, Bezpečnostní poznámky, CLI klient: běžné použití, CLI klient: konverzace podle veřejného klíče (jednotlivé kroky), CLI klient: zprávy se sdíleným tajemstvím, Docker, E2E test (B1 až B4), Instalace pro uživatele (+12 more)

### Community 98 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 100 - "UiEvent"
Cohesion: 0.15
Nodes (10): UiEvent, ConnectionIssue, ConnectionState, ContactRequest, ContactUpdate, DeliveryState, MessageReceived, Typing (+2 more)

### Community 106 - "bandwidth.ts"
Cohesion: 0.29
Nodes (8): blobKey(), BwDir, ensureBlob(), signBwToken(), verifyBwToken(), hmacSha256(), b64uDecode(), dec()

### Community 109 - "ancord-node/src/main.rs"
Cohesion: 0.15
Nodes (5): NodeError, main(), resolve_worker_key(), run(), shutdown_signal()

### Community 112 - "reach.rs"
Cohesion: 0.22
Nodes (5): MAX_REPORTED, PeerHealth, pull_directory(), PULL_MIN_INTERVAL_S, Reach

### Community 113 - "Settings.svelte"
Cohesion: 0.15
Nodes (11): { checked, onchange, label }, locks, pwBad, pwBusy, pwDone, pwNew, pwNew2, pwOld (+3 more)

### Community 114 - "Channel"
Cohesion: 0.21
Nodes (7): Channel, channel_roundtrip_detects_reorder_replay_and_tamper(), derive(), different_transcript_yields_different_keys(), Ephemeral, frame_counter_exhaustion_is_fatal(), SessionKeys

### Community 115 - "sha256"
Cohesion: 0.23
Nodes (8): leading_zero_bits(), solve(), valid(), compute_checkpoints(), CpuError, BadParams, lane_checkpoints(), lane_start()

### Community 118 - "message.rs"
Cohesion: 0.19
Nodes (10): clean_name(), Content, FRAME_V1, MAX_NAME_BYTES, MAX_NAME_CHARS, name_and_text_round_trip(), names_are_cleaned_and_limited(), pack() (+2 more)

### Community 119 - "scoring.ts"
Cohesion: 0.27
Nodes (10): BeginInput, capacityOf(), isLive(), parseClaimed(), parseLoad(), Score, scoreOf(), trustOf() (+2 more)

### Community 120 - "KdfParams"
Cohesion: 0.40
Nodes (4): FAST, FAST, FAST, KdfParams

### Community 121 - "b64u_encode"
Cohesion: 0.13
Nodes (7): hostname_matches(), activate(), register(), Registration, run(), backoff(), WorkerClient

### Community 122 - "Step"
Cohesion: 0.40
Nodes (4): Step, Frame, Line, Quit

### Community 123 - "ContactDetail.svelte"
Cohesion: 0.22
Nodes (7): confirmDelete, contact, copied, editing, label, safety, saveLabel()

### Community 124 - "Composer.svelte"
Cohesion: 0.43
Nodes (6): area, onInput(), onKey(), setTyping(), submit(), text

### Community 125 - "install.sh"
Cohesion: 0.67
Nodes (5): die(), fetch(), say(), install.sh script, verify()

### Community 127 - "registration.ts"
Cohesion: 0.18
Nodes (23): genesisSet(), requiredBits(), timeoutSignal(), log(), probe(), activate(), assertAsnNotPenalized(), assertLimits() (+15 more)

### Community 128 - "ConnectionIssue"
Cohesion: 0.29
Nodes (7): ConnectionIssue, NodeRejected, NodeUnreachable, ProtocolMismatch, RouteUntrusted, WorkerError, WorkerUnreachable

### Community 129 - "super"
Cohesion: 0.28
Nodes (4): anchors(), deterministic_and_bounded(), weight(), PUSH_ID_LEN

### Community 130 - "src-tauri/src/net.rs"
Cohesion: 0.08
Nodes (19): session_conv(), Shared, classify(), Cmd, Flush, Typing, Link, MAX_BACKOFF_S (+11 more)

### Community 132 - "routing.ts"
Cohesion: 0.33
Nodes (8): ClientGeo, distanceKm(), haversineKm(), pickP2C(), selectNodes(), Snapshot, SnapshotNode, weightedIndex()

### Community 138 - "path"
Cohesion: 0.16
Nodes (8): Settings, ThemeChoice, Dark, Light, System, LoadMeter, measure(), Measured

## Knowledge Gaps
- **134 isolated node(s):** `@tauri-apps/cli`, `@tsconfig/svelte`, `@types/node`, `jsdom`, `svelte-check` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 938 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `push_id()` connect `push_id` to `ancord node`, `13. Klient (Android a desktop)`, `VirtualList.svelte`, `ratchet.py`, `pairwise.py`, `errText`, `Melo v2 – architektura`?**
  _High betweenness centrality (0.293) - this node is a cross-community bridge._
- **What connects `@tauri-apps/cli`, `@tsconfig/svelte`, `@types/node` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ScanActivity.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `wake()` connect `push_id` to `push.test.ts`, `b64uEncode`, `pairwise.py`, `13. Klient (Android a desktop)`?**
  _High betweenness centrality (0.194) - this node is a cross-community bridge._
- **Should `push.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08778467908902692 - nodes in this community are weakly interconnected._
- **Why does `13.14 Milníky fáze D` connect `errText` to `Chat.svelte`, `b64uEncode`, `13. Klient (Android a desktop)`, `MainActivity`, `push_id`, `ScanActivity`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11092896174863388 - nodes in this community are weakly interconnected._