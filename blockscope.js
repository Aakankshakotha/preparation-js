{
	var a = 100;
	console.log(a);
}
console.log(a);

//answer is 100 and 100

// let b = 100;
// {
// 	var b = 200;
// 	console.log(b);
// }
// console.log(b);

// cannot redeclare block scoped variable
// syntax error because b is already defined

var c = 100;
{
	let c = 200;
	console.log(c);
}
console.log(c);

//answer is 200 and 100

// var d = 100;
// let d = 200;
// {
// 	let d = 200;
// 	console.log(d);
// }
// console.log(d);

// cannot redeclare block scoped variable
// syntax error because d is already defined

var e = 100;
var e = 200;
{
	let e = 200;
	console.log(e);
}
console.log(e);

//answer is 200 and 200

// let f= 100;
// let f = 200; // this doesnt work, because we cant redeclare the let variables.
// {
// 	let f = 200; // this works because this is block scoped.
// 	console.log(f);
// }
// console.log(e);

// answer is syntax error because f is already defined

// Explanation;
// let is block scoped and var is function scoped
// var is hoisted and let is not hoisted
// you can redeclare the variable within the same scope.
