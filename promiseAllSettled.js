const p1 = new Promise((resolve, reject) => {
	setTimeout(() => {
		resolve("Promise 1 resolved");
	}, 2000);
});

const p2 = new Promise((resolve, reject) => {
	setTimeout(() => {
		// resolve("Promise 2 resolved");
		reject("Promise 2 rejected");
	}, 1000);
});

const p3 = new Promise((resolve, reject) => {
	setTimeout(() => {
		resolve("Promise 3 resolved");
	}, 3000);
});

Promise.allSettled([p1, p2, p3])
	.then((values) => {
		console.log(values);
	})
	.catch((error) => {
		console.log(error);
	});
