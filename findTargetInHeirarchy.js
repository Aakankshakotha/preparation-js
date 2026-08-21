const data = {
	level1: {
		level2: {
			level3: {
				value: "hello",
			},
			another: 42,
		},
		misc: "test",
	},
};

const findTargetInHierarchy = (obj, searchInput) => {
	if (obj == null) {
		return null;
	} else if (typeof obj === "object") {
		for (const key in obj) {
			if (obj[key] === searchInput) {
				return true;
			} else if (typeof obj[key] === "object") {
				const found = findTargetInHierarchy(obj[key], searchInput);
				if (found === searchInput) {
					return true;
				}
			}
		}
	}
	return null;
};
console.log(findTargetInHierarchy(data, "hello")); // true
console.log(findTargetInHierarchy(data, 42)); // true
console.log(findTargetInHierarchy(data, "missing")); // null
