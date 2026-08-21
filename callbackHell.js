function getUser(id, callback) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			console.log("Fetched user");
			resolve({ id, name: "John Doe" });
		}, 1000);
	});
}

function getPosts(userId, callback) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			console.log("Fetched posts");
			resolve(["Post1", "Post2"]);
		}, 1000);
	});
}

function getComments(post, callback) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			console.log(`Fetched comments for ${post}`);
			resolve(["Comment1", "Comment2"]);
		}, 1000);
	});
}

let user;
let posts;
let comments;

getUser(1)
	.then((u) => {
		user = u;
		return getPosts(user.id);
	})
	.then((p) => {
		posts = p;
		return getComments(posts[0]);
	})
	.then((c) => {
		comments = c;
		console.log("Done:", { user, post: posts[0], comments });
	})
	.catch((err) => {
		console.error(err);
	})
	.finally(() => {
		console.log("All done");
	});
