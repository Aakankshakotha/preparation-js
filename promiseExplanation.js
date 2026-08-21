function callGoogle() {
	return new Promise((googleResolve, reject) => {
		try {
			axios.http("http://www.google.com").then((data) => {
				googleResolve(data);
			});
		} catch (err) {
			reject(err);
		}
	});
}

function main() {
	callGoogle()
		.then((data) => {
			console.log(data);
		})
		.catch((err) => {
			console.error(err);
		});
	console.log("next statement");
}
