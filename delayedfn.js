function delayedfn(fn) {
	return function (...arguments) {
		return new Promise((resolve) => {
			setTimeout(() => {
				const result = fn.apply(this, arguments);
				resolve(result);
			}, 1000);
		});
	};
}

const add = (a, b) => {
	return a + b;
};
const delayedExecutor = delayedfn(add);
delayedExecutor(1, 2).then((result) => {
	console.log("Function execution completed after delay", result);
});
