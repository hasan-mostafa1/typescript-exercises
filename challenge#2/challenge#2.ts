function forEach<T>(
  arr: T[],
  callback: (item: T, index: number) => void,
): void {
  arr.reduce((total, item, index) => {
    callback(item, index);
    total.push(item);
    return total;
  }, [] as T[]);
}

forEach(["Hasan", "Ahmad", "Ali"], (item, index) => {
  console.log(index);
  console.log(item);
});

function map<T, K>(arr: T[], callback: (item: T, index: number) => K): K[] {
  const result = arr.reduce((total, item, index) => {
    total.push(callback(item, index));
    return total;
  }, [] as K[]);
  return result;
}

const res = map([1, 2, 3], (item, index) => (item * 2).toString());
console.log(res);

function filter<T>(arr: T[], callback: (item: T) => boolean): T[] {
  return arr.reduce(
    (total, item) => (callback(item) ? [...total, item] : total),
    [] as T[],
  );
}

const filterdArr = filter([1, 2, 3], (item) => item >= 2);
console.log(filterdArr);
