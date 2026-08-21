const PromiseAll = (promises) => {
	return new Promise((resolve, reject) => {
		let output = [];
		let counter = 0;
		promises.forEach((promise, i) => {
			promise
				.then((res) => {
					output[i] = res;
					counter++;

					if (promises.length === counter) {
						resolve(output);
					}
				})
				.catch((err) => reject(err));
		});
	});
};
