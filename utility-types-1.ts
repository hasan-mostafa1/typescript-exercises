interface MyUser {
  id: string;
  name: string;
  email?: string;
}

type MyUserOptionals = Partial<MyUser>;
// interface MyUserOptionals {
//   id?: string;
//   name?: string;
//   email?: string;
// }

function merge(user: MyUser, overrides: MyUserOptionals): MyUser {
  return { ...user, ...overrides };
}

console.log(
  merge({ id: "foo", name: "Hasan", email: "hm@gmail.com" }, { name: "Ali" }),
);

type RequiredMyUser = Required<MyUser>;

type JustEmailAndName = Pick<MyUser, "name" | "email">;
type UserWithOutId = Omit<MyUser, "id">;

const mapById = (users: MyUser[]): Record<MyUser["id"], UserWithOutId> => {
  return users.reduce((a, v) => {
    return {
      ...a,
      [v.id]: v,
    };
  }, {});
};

console.log(
  mapById([
    { name: "hasan", id: "foo" },
    { name: "ahmad", id: "bazz" },
  ]),
);
