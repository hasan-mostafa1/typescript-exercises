function pluck<DataType, KeyType extends keyof DataType>(
  items: DataType[],
  key: KeyType,
): DataType[KeyType][] {
  return items.map((item) => item[key]);
}

const dogs = [
  { name: "goby", age: 10 },
  { name: "jemmy", age: 20 },
];

console.log(pluck(dogs, "name"));
console.log(pluck(dogs, "age"));

interface BaseEvent {
  time: number;
  user: string;
}

interface EventMap {
  addToCart: BaseEvent & { quantity: number; productId: string };
  checkout: BaseEvent;
}

function sendEvent<Name extends keyof EventMap>(
  name: Name,
  data: EventMap[Name],
): void {
  console.log([name, data]);
}

sendEvent("addToCart", {
  time: 12,
  user: "hasan",
  quantity: 1,
  productId: "a32",
});

sendEvent("checkout", { time: 1, user: "ga" });
