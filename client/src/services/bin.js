// Hardware bridge for the physical bin.
//
// On the real device (Raspberry Pi) replace these with calls to the local
// sensor service, e.g. fetch('http://localhost:8080/slot/1/open') and a
// long-poll or WebSocket that resolves when the IR / weight sensor fires.
// For now they simulate the hardware so the kiosk flow can be demoed.

const SIMULATED_DROP_MS = 2200;

export function openSlot(slot) {
  console.info(`[bin] open slot ${slot}`);
}

export function closeSlot(slot) {
  console.info(`[bin] close slot ${slot}`);
}

// Resolves true when the item is detected inside the slot, false on timeout.
export function waitForDeposit(slot, { signal, timeoutMs = 20000 } = {}) {
  return new Promise((resolve) => {
    const done = (ok) => {
      clearTimeout(sim);
      clearTimeout(timeout);
      resolve(ok);
    };
    const sim = setTimeout(() => done(true), SIMULATED_DROP_MS);
    const timeout = setTimeout(() => done(false), timeoutMs);
    signal?.addEventListener('abort', () => done(false));
  });
}
