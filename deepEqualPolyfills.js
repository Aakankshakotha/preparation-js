function deepEquals(a, b) {
	if (a === b) return true;

	if (typeof a !== "object" || typeof b !== "object") return false;

	if (a === null || b === null) return false;

	const keysA = Object.keys(a);
	const keysB = Object.keys(b);

	if (keysA.length !== keysB.length) return false;

	for (let key of keysA) {
		if (!keysB.includes(key) || !deepEquals(a[key], b[key])) {
			return false;
		}
	}
	return true;
}

console.log(deepEquals({ a: 1, b: 2 }, { a: 1, b: 2 }));
