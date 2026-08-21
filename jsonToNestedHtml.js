function jsonToNestedList(data) {
	const ul = document.createElement("ul");

	for (const key in data) {
		const li = document.createElement("li");

		const value = data[key];

		if (typeof value === "object" && value !== null) {
			li.textContent = `${key}:`;
			li.appendChild(jsonToNestedList(value));
		} else {
			li.textContent = `${key}: ${value}`;
		}

		ul.appendChild(li);
	}

	return ul;
}

// Example usage:
const data = {
	name: "Alice",
	age: 30,
	address: {
		city: "New York",
		zip: 10001,
	},
	hobbies: ["reading", "traveling"],
};

console.log(jsonToNestedList(data));
