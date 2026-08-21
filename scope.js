function a() {
	console.log(b);
}

var b = 10;
a();
//answer is 10

function a1() {
	var b2 = 10;
	b1();
	function b1() {
		console.log(b2);
	}
}
a1();

//answer is 10

function a2() {
	var b3 = 10;
}
console.log(b3);
a2();

//answer is b3 is not defined
