let userName: string = "Hasan";
let hasLoggedIn: boolean = true;

userName += " Mostafa";

console.log(userName);

let myNumber: number = 10;
let myRegex: RegExp = /foo/

const names: string[] = userName.split(' ');
const myValues: Array<number> = [1, 3, 5];

interface Person {
    first: string,
    last: string
}

const myPerson: Person = {
    first: 'Hasan',
    last: 'Mostafa'
}

const ids: Record<number,string> = {
    10: 'a',
    20: 'b'
}
ids[30] = 'c';

// if(ids[30] === 1) {
// }

// We really should let typescript infer as much as possible
for(let i = 0; i < 0; i++){
    console.log(i);
}

[1,2,3].forEach(v => console.log(v));
const out = [1,2,3].map(v=> `${v*10}`); // The infered type is an array of strings