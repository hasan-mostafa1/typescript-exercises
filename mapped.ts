// type MyFlixableDogInfo = {
//   name: string;
// } & Record<string, string | number>;

type MyFlixableDogInfo = {
  name: string;
  [key: string]: string | number;
};

const dog: MyFlixableDogInfo = {
  name: "gobe",
  age: 10,
};

interface DogInfo {
  name: string;
  age: number;
}

type OptionsFlags<T> = {
  [property in keyof T]: null;
};

type DogInfoOptions = OptionsFlags<DogInfo>;

type Listeners<T> = {
  [property in keyof T as `on${Capitalize<property & string>}Change`]?: (
    newValue: T[property],
  ) => void;
} & {
  [property in keyof T as `on${Capitalize<property & string>}Delete`]?: () => void;
};

function listenToObject<T>(obj: T, liteners: Listeners<T>): void {
  throw "needs to be implemented";
}

const lg: DogInfo = {
  name: "LG",
  age: 15,
};

type DogInfoListeners = Listeners<DogInfo>;

listenToObject<DogInfo>(lg, {
  onNameChange: (v: string) => {},
  onAgeChange: (v: number) => {},
});
