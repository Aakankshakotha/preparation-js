const PromiseRaceForSlowAPICall = (apiCall, timeout) => {
	const timeoutPromise = new Promise((_, reject) => {
		setTimeout(() => {
			reject(new Error("Timeout"));
		}, timeout);
	});

	const normalPromise = new Promise((resolve, reject) => {
		apiCall()
			.then((response) => {
				resolve(response);
			})
			.catch((error) => {
				reject(error);
			});
	});

	return Promise.race([normalPromise, timeoutPromise]);
};

const apiCall = () => {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve("API response");
		}, 2000);
	});
};

PromiseRaceForSlowAPICall(apiCall, 1000)
	.then(() => {
		console.log("API call completed successfully");
	})
	.catch(() => {
		console.log("API call failed or timed out");
	});
