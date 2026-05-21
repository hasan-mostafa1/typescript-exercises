class Doggy {
  // public readonly name:string = '';
  // public readonly age:number = 12;
  constructor(
    public readonly name: string,
    public readonly age: number,
  ) {}
}

const lg = new Doggy("foo", 12);
console.log(lg.name);

class DogList {
  private doggies: Doggy[] = [];
  static instance: DogList = new DogList(); //singleton pattern
  private constructor() {}
  static addDog(dog: Doggy): void {
    DogList.instance.doggies.push(dog);
  }

  static getDoggies(): Doggy[] {
    return DogList.instance.doggies;
  }
}

console.log(DogList.instance);
DogList.addDog(lg);
console.log(DogList.getDoggies());
