function createLoggerFunction<T>() {
  return (v: T): void => {
    console.log(v);
  };
}

const logger = createLoggerFunction<string>();
logger("car");

function createLoggerClass<T>() {
  return class Logger {
    private completeLog: string = "";
    log(v: T): void {
      console.log(v);
      this.completeLog += v + "\n";
    }
    dumpLog(): string {
      return this.completeLog;
    }
  };
}

const MyLogger = createLoggerClass<number>();
const logger2 = new MyLogger();
logger2.log(1);
logger2.log(2);
console.log(logger2.dumpLog());

function createSimpleMemoryDatabase<T>() {
  return class SimpleMemoryDatabase {
    private db: Record<string, T> = {};
    set(id: string, v: T): void {
      this.db[id] = v;
    }
    get(id: string): T {
      return this.db[id] as T;
    }
    getObject(): object {
      return this.db;
    }
  };
}

const stringDatabase = createSimpleMemoryDatabase<string>();
const sdb = new stringDatabase();
sdb.set("foo", "bar");
console.log(sdb.getObject());

type Constructor<T> = new (...args: any[]) => T;
function dumpable<
  T extends Constructor<{
    getObject(): object;
  }>,
>(base: T) {
  return class Dumpable extends base {
    dump(): void {
      console.log(this.getObject());
    }
  };
}
const DumpableStringDatabase = dumpable(stringDatabase);
const dsdb = new DumpableStringDatabase();
dsdb.set("bazz", "bar");
dsdb.dump();
