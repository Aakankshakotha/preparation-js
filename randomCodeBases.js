const x = 100;
function hi() {
	console.log(x + 100);
}

function hello(func) {
	const x = 20;
	func();
}
hello(hi);
// answer is 200
