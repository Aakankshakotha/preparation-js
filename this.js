console.log(this);
// Output: Window {window: Window, self: Window, document: document, name: "", location: Location, …}

function a() {
	console.log(this);
}

a();
// Output: Window {window: Window, self: Window, document: document, name: "", location: Location, …}

const b = () => {
	console.log(this);
};
b();
// Output: Window {window: Window, self: Window, document: document, name: "", location: Location, …}

const ab = {
	a: 10,
	x: function () {
		console.log(this);
	},
};

ab.x();
// Output: {a: 10, x: ƒ}

const abc = {
	a: 10,
	x: () => {
		console.log(this);
	},
};

abc.x();
// Output: Window {window: Window, self: Window, document: document, name: "", location: Location, …}

const abcd = {
	a: 10,
	x: function () {
		console.log("outside", this);
		const y = function () {
			console.log("inside", this);
		};
		y();
	},
};

abcd.x();
// Output: outside {a: 10, x: ƒ}
// Output: inside Window {window: Window, self: Window, document: document, name: "", location: Location, …}
