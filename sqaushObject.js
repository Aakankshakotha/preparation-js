const object = {
	a: 5,
	b: 6,
	c: {
		f: 9,
		g: {
			m: 17,
			n: 3,
		},
	},
};
const finalObj = {};

const SquashObject = (obj, parentKey = "") => {
	for (const key in obj) {
		const fullKey = parentKey ? `${parentKey}.${key}` : key;
		const value = obj[key];

		if (typeof value === "object" && value !== null) {
			SquashObject(value, fullKey);
		} else {
			finalObj[fullKey] = value;
		}
	}
	return finalObj;
};

SquashObject(object, "");
console.log(finalObj);
