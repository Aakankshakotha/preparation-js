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

const findInHeirarchy = (data, searchInput) => {
	if (!data || typeof data !== "object") {
		return data === searchInput ? true : null;
	}

	for (const key in data) {
		const value = data[key];
		if (typeof value === "object") {
			const found = findInHeirarchy(value, searchInput);
			if (found !== null) return true;
		} else if (value === searchInput) {
			return value;
		}
	}

	return null;
};

console.log(findInHeirarchy(data, "test"));
