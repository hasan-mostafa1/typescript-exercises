interface Cat {
  name: string;
  breed: string;
}

const makeCat = (name: string, breed: string): Readonly<Cat> => ({
  name,
  breed,
});

const shams = makeCat("shams", "NA");
// shams.name = "shmoseh";

function makeCoordinate(
  x: number,
  y: number,
  z: number,
): readonly [number, number, number] {
  return [x, y, z];
}

const c1 = makeCoordinate(10, 20, 30);
// c1[0] = 2000;
console.log(c1);

const reallyConst = [1, 2, 4] as const;
// reallyConst[0] = 100;
