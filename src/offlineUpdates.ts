/**
 * Reports an offline worker that is ready to replace an older one.
 *
 * A first install is not an update. The controller cannot tell them apart: the first worker claims
 * the page as it activates, which a busy page can see before it handles the "installed" event.
 */
export function watchOfflineUpdates(
  registration: ServiceWorkerRegistration,
  ready: (worker: ServiceWorker) => void,
) {
  const check = (worker: ServiceWorker | null) => {
    if (worker?.state === "installed" && registration.active && registration.active !== worker)
      ready(worker);
  };
  check(registration.waiting);
  registration.addEventListener("updatefound", () => {
    const worker = registration.installing;
    worker?.addEventListener("statechange", () => check(worker));
  });
}
