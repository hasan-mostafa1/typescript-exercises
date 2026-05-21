export const printToFile = (
  text: string,
  callback: (input: string) => void,
) => {
  console.log(text);
  callback(text);
};

export type MutateFunction = (num: number) => number;

export const arrayMutate = (numbers: number[], mutate: MutateFunction) =>
  numbers.map(mutate);

export const myNewMutateFunction: MutateFunction = (n) => n * 100;

export type AdderFunction = (val: number) => number;
export const adderFunctuion = (num: number): AdderFunction => {
  return (val: number) => val + num;
};
