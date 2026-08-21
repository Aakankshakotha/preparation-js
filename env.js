function a() {
	function b() {
		console.log(this.x, this.x1);
	}

	return b;
}

let x1 = 10;
let x = 100;
const result = a();
result();

//answer is undefined ,undefined

function a1() {
	function b1() {
		console.log(this.x11, this.x12);
	}

	return b1;
}

var x11 = 10;
var x12 = 100;
const result1 = a1();
result1();

//answer is 10,100
