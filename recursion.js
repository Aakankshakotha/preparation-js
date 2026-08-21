const user = {
	name: "John",
	address: {
		personal: {
			city: "New York",
			country: "USA",
		},
		work: {
			area: {
				city: "San Francisco",
				country: "USA",
			},
		},
	},
};

const finalObj = {};
const recursiveFunction = (user, parentKey) => {
	for (let key in user) {
		if (typeof user[key] === "object") {
			recursiveFunction(user[key], parentKey + "_" + key);
		} else {
			finalObj[parentKey + "_" + key] = user[key];
		}
	}
};

recursiveFunction(user, "user");
console.log(finalObj);
