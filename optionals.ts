function printIngredient(
  quantity: string,
  ingredient: string,
  extra?: string,
): void {
  console.log(`${quantity} ${ingredient} ${extra ? extra : ""}`);
}

printIngredient("1c", "flour");
printIngredient("1c", "sugar", "something more");

interface User {
  id: string;
  info?: {
    email?: string;
  };
}

function getEmail(user: User): string {
  return user.info?.email ?? "";
}

function addWithCallback(x: number, y: number, callback?: () => void) {
  console.log([x, y]);
  //   if(callback){
  //       callback();
  //   }
  callback?.();
}
