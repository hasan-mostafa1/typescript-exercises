type FilterFunction<T, K extends keyof T> = (data: T[K]) => boolean;
type Filters<T, K extends keyof T> = Record<keyof T, FilterFunction<T, K>[]>;
type MapFunction<T, K extends keyof T> = (data: T[K]) => T[K];
type Maps<T, K extends keyof T> = Record<K, MapFunction<T, K>[]>;
type ProcessedEvent<T, K extends keyof T> = {
  eventName: K;
  data: T[K];
};

class EventProcessor<T, K extends keyof T = keyof T> {
  private filters: Filters<T, K> = {} as Filters<T, K>;
  private maps: Maps<T, K> = {} as Maps<T, K>;
  private processedEvents: ProcessedEvent<T, K>[] = [];

  handleEvent(eventName: K, data: T[K]): void {
    // Do filters
    let allowEvent = true;
    for (const filter of this.filters[eventName] ?? []) {
      if (!filter(data)) {
        allowEvent = false;
        break;
      }
    }

    if (allowEvent) {
      // Do maps
      let mappedData = { ...data };
      for (const map of this.maps[eventName] ?? []) {
        mappedData = map(mappedData);
      }
      // Add to processed
      this.processedEvents.push({ eventName, data: mappedData });
    }
  }

  addFilter(eventName: K, filter: FilterFunction<T, K>): void {
    this.filters[eventName] ||= [];
    this.filters[eventName].push(filter);
  }

  addMap(eventName: K, map: MapFunction<T, K>): void {
    this.maps[eventName] ||= [];
    this.maps[eventName].push(map);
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

uep.addFilter("login", ({ user }) => Boolean(user));

uep.addMap("login", (data) => ({
  ...data,
  hasSession: Boolean(data.user && ("name" in data ? data.name : false)),
}));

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
]
*/
