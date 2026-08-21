const Throttle = (func, limit) => {
	let inThrottle = false;
	return function () {
		if (!inThrottle) {
			func.apply(this, arguments);
			inThrottle = true;
			setTimeout(() => {
				inThrottle = false;
			}, limit);
		}
	};
};

function handleClick() {
	console.log("Button clicked!");
}

const throttledClick = Throttle(handleClick, 2000);

throttledClick();
