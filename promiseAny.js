const p1 = new Promise((resolve, reject) => {
	setTimeout(() => {
		// resolve("Promise 1 resolved");
		reject("Promise 1 rejected");
	}, 2000);
});

const p2 = new Promise((resolve, reject) => {
	setTimeout(() => {
		//resolve("Promise 2 resolved");
		reject("Promise 2 rejected");
	}, 1000);
});

const p3 = new Promise((resolve, reject) => {
	setTimeout(() => {
		// resolve("Promise 3 resolved");
		reject("Promise 3 rejected");
	}, 3000);
});

Promise.any([p1, p2, p3])
	.then((values) => {
		console.log(values);
	})
	.catch((error) => {
		console.log(error);
	});
