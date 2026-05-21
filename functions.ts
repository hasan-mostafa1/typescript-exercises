function addNumbers(a: number, b: number): number {
  return a + b;
}

export default addNumbers;

export const addStrings = (str1: string, str2: string = ""): string =>
  str1 + str2;

// Union type
export const format = (str1: string, param: string | number): string =>
  `${str1} ${param}`;

// Void type
export const printFormat = (str1: string, param: string | number): void => {
  console.log(format(str1, param));
};

// Promise type
export const fetchData = (url: string): Promise<string> =>
  Promise.resolve(`Data from ${url}`);

// Rest parameters
function introduce(salutation: string, ...names: string[]): string {
  return `${salutation} ${names.join(" ")}`;
}

// Typescript type checking happens compile time only not run time
export const getName = (first: string, last: string): string =>
  `${first} ${last}`;
