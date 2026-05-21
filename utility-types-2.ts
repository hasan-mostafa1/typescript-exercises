type Name = {
  firstName: string;
  lastName: string;
};

function addFullName(name: Name): Name & { fullName: string } {
  return {
    ...name,
    fullName: `${name.firstName} ${name.lastName}`,
  };
}

function permuteRows<T extends (...args: any[]) => any>(
  iterateFunc: T,
  data: Parameters<T>[0][],
): ReturnType<T>[] {
  return data.map(iterateFunc);
}

// const result = permuteRows(addFullName, [
//   { firstName: "Hasan", lastName: "Mostafa" },
//   { firstName: "Ahmad", lastName: "Mostafa" },
// ]);
// console.log(result);

class PersonWithFullName {
  constructor(public name: Name) {}
  get fullName(): string {
    return `${this.name.firstName} ${this.name.lastName}`;
  }
}

function createObjects<T extends new (...args: any[]) => any>(
  objectType: T,
  data: ConstructorParameters<T>[0][],
): InstanceType<T>[] {
  return data.map((item) => new objectType(item));
}

const results = createObjects(PersonWithFullName, [
  { firstName: "Hasan", lastName: "Mostafa" },
  { firstName: "Ahmad", lastName: "Mostafa" },
]);
console.log(results.map((item) => item.fullName));
