a(); // hoisted

// function declaration
function a() {
	console.log("a");
}

//function expression
var ab = function b() {
	console.log("b");
};

ab();

var abc = function () {
	console.log("abc");
};

abc();

//first class functions
// return function from function,
// pass function as parameter
// assign function to variable

function c() {
	return function d() {
		console.log("d");
	};
}

console.log(c());

function e(param1) {
	console.log(param1);
}

function xyz() {
	return "100";
}
e(xyz);
