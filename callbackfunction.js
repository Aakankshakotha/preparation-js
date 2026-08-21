document.getElementById("clickme").addEventListener("click", function a() {
	console.log("Hello World!");
});

// a is callback function here

// below is example of closures and callbacks
function attachEventListener() {
	var count = 0;
	document.getElementById("clickme").addEventListener("click", function a() {
		console.log("Hello World! " + ++count);
	});
}

attachEventListener();

// setTimeout is an example of callback function

setTimeout(function () {
	console.log("Hii");
}, 5000);

function x(y) {
	console.log("x");
	y();
}

x(function y() {
	console.log("y");
});
