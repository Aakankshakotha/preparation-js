function a() {
	function b() {
		let x = 10;
		console.log(x);
	}

	return b;
}

let x = 100;
const result = a();
result();

//answer is 10
