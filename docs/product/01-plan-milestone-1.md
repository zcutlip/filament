# Milestone 1 plan — Core (headless, no UI)

Acceptance (`requirements.md` §9.1): headless core per ARCH-1–7, spec
conformance tests (formatter examples, seeded per-system tests, save round
trips, same seed plus command log gives same state), CLI plays scripted
games. No UI.

## Done

- 01 §1 formatters, §2 state, §4 manufacturing, §5.1–5.2 wire, §6 selling,
  §7 computation, §9 milestones. All GREEN and committed.

## Remaining, in build order

1. **02 core slice** — `buttonUpdate` state effects (01 §3 step 3 economy
   side: `autoClipperFlag`, `investmentEngineFlag`/`wireBuyerFlag` zeroing,
   `qFade` decay), WireBuyer toggle and first-tick `autoClipperFlag`
   (deferred from 01 §5.3 / 01 §3), button enable rules (§4–§8), view model
   (§10 stats, panel visibility). Unblocks §3 steps 3 and 7.
2. **RNG** — `createRng`/`restoreRng`. Needed for the determinism
   acceptance; all randomness flows through it (ARCH-3).
3. **03 quantum / investments / strategy** — §1–3. Unblocks §3 steps 6, 11
   and the 100 ms / 1000 ms / 2500 ms loops.
4. **04 industry / swarm / space / ending** — §1–10 incl. ending flags
   15–20 and the §3 step-21 ending hook. Largest batch; split by section
   if a single batch proves too big.
5. **05/06 projects** — project model plus all project effects; wires
   `project35.flag` into the 01 §9 flag-6 → 7 transition deferred to this
   batch. Needs 02–04 and 07 state in place.
6. **07 combat** — battle model, 16 ms frame step, resolution, honor.
   Needs 04 (probes, drones) and its project effects from 05/06.
7. **08 persistence / prestige** — save document, load path (resolves
   `GAPS.md` G-001), `reset()`, prestige, debug/cheat gating (API-8).
   Needs the full state inventory from 01–07.
8. **01 §3 scheduler** — main tick (§3.1) and slow loop (§3.2) over all
   hooks built above; 01-D6 (empty step 9) lands here. Last core batch
   because every step delegates to an earlier batch.
9. **Commands + CLI** — `executeCommand` over the finished core,
   `--seed`/`--script` scripted games. Acceptance: scripted games run
   headless with no UI.
10. **Milestone acceptance run** — conformance suite, save round trips,
    determinism (same seed plus command log gives same state), CLI
    scripted game end to end.

## Carried items (owned above, not forgotten)

- 01 §5.3 WireBuyer auto-purchase → batch 1 (02 slice).
- 01 §10 stats display strings → batch 1 (view model, no UI).
- 01 §8 phase gating → batch 1 (panel visibility rules).
- 01 §9 flag-6 → 7 → batch 5 (projects).
- 01 §9 flags 15–20 → batch 4 (ending).
- Core display messages → batch 1 (message queue shape, if the CLI needs
  them; otherwise they stay view-only).
