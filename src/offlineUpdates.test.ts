import { expect, test, vi } from "vitest";
import { watchOfflineUpdates } from "./offlineUpdates";

class Worker extends EventTarget {
  constructor(public state: ServiceWorkerState) { super(); }
  become(state: ServiceWorkerState) {
    this.state = state;
    this.dispatchEvent(new Event("statechange"));
  }
}
class Registration extends EventTarget {
  active: Worker | null = null;
  waiting: Worker | null = null;
  installing: Worker | null = null;
}
function watch(registration: Registration) {
  const ready = vi.fn();
  watchOfflineUpdates(registration as unknown as ServiceWorkerRegistration, ready);
  return ready;
}
function install(registration: Registration) {
  const worker = registration.installing = new Worker("installing");
  registration.dispatchEvent(new Event("updatefound"));
  registration.installing = null;
  registration.waiting = worker;
  worker.become("installed");
  return worker;
}

test("a first install is not an update", () => {
  const registration = new Registration();
  const ready = watch(registration);
  const worker = install(registration);
  registration.waiting = null;
  registration.active = worker;
  worker.become("activating");
  worker.become("activated");
  expect(ready).not.toHaveBeenCalled();
});

test("a first install seen late, already active or waiting, is not an update", () => {
  const registration = new Registration();
  registration.waiting = new Worker("installed");
  const ready = watch(registration);
  const worker = registration.installing = new Worker("installing");
  registration.dispatchEvent(new Event("updatefound"));
  registration.active = worker;
  worker.become("installed");
  expect(ready).not.toHaveBeenCalled();
});

test("a worker installed beside an active one is an update", () => {
  const registration = new Registration();
  registration.active = new Worker("activated");
  const ready = watch(registration);
  const worker = install(registration);
  expect(ready).toHaveBeenCalledExactlyOnceWith(worker);
});

test("an update already waiting when the page opens is reported", () => {
  const registration = new Registration();
  registration.active = new Worker("activated");
  registration.waiting = new Worker("installed");
  expect(watch(registration)).toHaveBeenCalledExactlyOnceWith(registration.waiting);
});
