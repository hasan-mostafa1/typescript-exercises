function addNumbers(a, b) {
    return a + b;
}
export default addNumbers;
export const addStrings = (str1, str2 = "") => str1 + str2;
// Union type
export const format = (str1, param) => `${str1} ${param}`;
// Void type
export const printFormat = (str1, param) => {
    console.log(format(str1, param));
};
// Promise type
export const fetchData = (url) => Promise.resolve(`Data from ${url}`);
// Rest parameters
function introduce(salutation, ...names) {
    return `${salutation} ${names.join(" ")}`;
}
// Typescript type checking happens compile time only not run time
export const getName = (first, last) => `${first} ${last}`;
