const Debounce = (func, limit) => {
	let timeout;
	return function () {
		clearTimeout(timeout);
		setTimeout(() => {
			func.apply(this, arguments);
		}, limit);
	};
};
