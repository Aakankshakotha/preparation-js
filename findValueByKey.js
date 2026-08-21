const findValueByKey = (obj, targetKey) => {
	if (!obj || typeof obj !== "object") return undefined;

	if (obj.hasOwnProperty(targetKey)) {
		return obj[targetKey];
	}

	for (const key in obj) {
		const value = obj[key];
		if (typeof value === "object") {
			const result = findValueByKey(value, targetKey);
			if (result !== undefined) return result;
		}
	}

	return undefined;
};
