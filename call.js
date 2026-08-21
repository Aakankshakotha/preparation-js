const person = {
	name: "Alice",
};

function greet(greeting, punctuation) {
	console.log(greeting + ", " + this.name + punctuation);
}

// Using call
greet.call(person, "Hello", "!");
