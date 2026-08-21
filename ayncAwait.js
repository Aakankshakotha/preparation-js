const p1 = new Promise((resolve, reject) => {
	setTimeout(() => {
		resolve("Promise 1 resolved");
	}, 5000);
});

const p2 = new Promise((resolve, reject) => {
	setTimeout(() => {
		resolve("Promise 2 resolved");
		// reject("Promise 2 rejected");
	}, 7000);
});

async function handlePromise() {
	const val = await p1;
	console.log(val);

	const val2 = await p2;
	console.log("end");

	console.log(val2);
}

handlePromise();
// console.log("start");

function handlePromise2() {
	p1.then((val) => {
		console.log(val);
	});
	console.log("end2");
}

//handlePromise2();
// console.log("start2");

// change the timers and re arrange the console statements and try different things on this async and await code snippet.
