const sample = (z) => {
	console.log("I m here");
	return z * 2;
};

const memoize = (fn) => {
	const cache = new Map();

	return function (arg) {
		if (cache.has(arg)) return cache.get(arg);

		const result = fn(arg);
		cache.set(arg, result);
		return result;
	};
};

const memoizedfn = memoize(sample);

console.log(memoizedfn(4));
console.log(memoizedfn(4));
