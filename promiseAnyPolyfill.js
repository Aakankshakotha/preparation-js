const PromiseAny = (promises) => {
	let errors = [];
	let counter = 0;
	return new Promise((resolve, reject) => {
		promises.forEach((promise, i) => {
			promise
				.then((res) => resolve(res))
				.catch((err) => {
					counter++;
					errors[i] = err;
					if (counter === promises.length) {
						reject(new AggregateError(errors, "All promises were rejected"));
					}
				});
		});
	});
};

const promises = [Promise.resolve(1), Promise.reject(2), Promise.reject(3)];
PromiseAny(promises).then((res) => console.log(res));
