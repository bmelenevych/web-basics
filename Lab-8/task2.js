var a = 1;
function b() {
    a = 10;
    return;
    function a() { }
}
b();
console.log(a);

// Output will be 1 cause var redeclarates inside of function
// That caused because of function a declaration which hoisting before assigning and shadows global a variable
// To fix that we need to change function name or remove it and top assignment will work

var a = 1;
function c() {
    a = 10;
    return;
}
c();
console.log(a);
