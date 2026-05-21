type Handler<T> = {
  [property in keyof T as `filter${Capitalize<property & string>}`]?: (
    data: T[property],
  ) => boolean;
} & {
  [property in keyof T as `map${Capitalize<property & string>}`]?: (
    data: T[property],
  ) => T[property];
};
type ProcessedEvent<T, K extends keyof T> = {
  eventName: K;
  data: T[K];
};
class EventProcessor<T, K extends keyof T = keyof T> {
  private handlers: Handler<T>[] = [];
  private processedEvents: ProcessedEvent<T, K>[] = [];

  handleEvent(eventName: K, data: T[K]): void {
    let allowEvent = true;
    const capitalize = (s: string): string =>
      `${s.charAt(0).toUpperCase()}${s.slice(1)}`;
    for (const handler of this.handlers) {
      let filterFunc =
        handler[`filter${capitalize(eventName as string)}` as keyof Handler<T>];
      if (typeof filterFunc === "function" && !filterFunc(data)) {
        allowEvent = false;
        break;
      }
    }
    if (allowEvent) {
      let mappedData = { ...data };
      for (const handler of this.handlers) {
        let mapFunc =
          handler[`map${capitalize(eventName as string)}` as keyof Handler<T>];
        if (typeof mapFunc === "function") {
          mappedData = mapFunc(mappedData);
        }
      }
      // Add to processed
      this.processedEvents.push({ eventName, data: mappedData });
    }
  }
  addHandler(handler: Handler<T>): void {
    this.handlers.push(handler);
  }

  getProcessedEvents(): {
    eventName: K;
    data: T[K];
  }[] {
    return this.processedEvents;
  }
}

interface EventMap {
  login: { user?: string; name?: string; hasSession?: boolean };
  logout: { user?: string };
}

class UserEventProcessor extends EventProcessor<EventMap> {}

const uep = new UserEventProcessor();
uep.addHandler({
  filterLogin: ({ user }) => Boolean(user),
  mapLogin: (data) => ({
    ...data,
    hasSession: Boolean(data.user && data.name),
  }),
});

uep.handleEvent("login", {
  name: "jack",
});
uep.handleEvent("login", {
  user: "tom",
  name: "tomas",
});
uep.handleEvent("logout", {
  user: "tom",
});

console.log(uep.getProcessedEvents());

/*
Result:
[
  {
    eventName: 'login',
    data: { user: 'tom', name: 'tomas', hasSession: true }
  },
  { eventName: 'logout', data: { user: 'tom' } }
] */
