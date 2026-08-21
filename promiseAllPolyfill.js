const PromiseAll = (promises) => {
	let output = [];
	let counter = 0;
	return new Promise((resolve, reject) => {
		promises.forEach((promise, i) => {
			promise
				.then((res) => {
					output[i] = res;
					counter++;
					if (counter === promises.length) {
						resolve(output);
					}
				})
				.catch(reject);
		});
	});
};

const promises = [Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)];
PromiseAll(promises).then((res) => console.log(res));
