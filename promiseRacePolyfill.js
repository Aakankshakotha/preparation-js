const PromiseRace = (promises) => {
	return new Promise((resolve, reject) => {
		let settled = false;

		promises.forEach((promise) => {
			Promise.resolve(promise)
				.then((data) => {
					if (!settled) {
						settled = true;
						resolve(data);
					}
				})
				.catch((err) => {
					if (!settled) {
						settled = true;
						reject(err);
					}
				});
		});
	});
};

const p1 = new Promise((res) =>
	setTimeout(() => {
		console.log("✅ Fast resolve"), res("winner : p1");
	}, 100)
);
const p2 = new Promise((_, rej) =>
	setTimeout(() => {
		console.log("❌ Slower reject"), rej("Loser : p1");
	}, 200)
);

PromiseRace([p1, p2])
	.then((val) => console.log("Resolved:", val))
	.catch((err) => console.log("Rejected:", err));
