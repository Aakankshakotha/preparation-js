const PromiseAll = (promises) => {
	let output = [];
	let counter = 0;
	return new Promise((resolve, reject) => {
		promises.forEach((promise, i) => {
			promise
				.then((res) => (output[i] = res))
				.catch((err) => (output[i] = err))
				.finally(() => {
					counter++;
					if (counter === promises.length) {
						resolve(output);
					}
				});
		});
	});
};

const promises = [Promise.resolve(1), Promise.resolve(2), Promise.reject(3)];
PromiseAll(promises).then((res) => console.log(res));
