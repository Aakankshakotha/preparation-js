const comments = Array.from({ length: 100 }, (_, i) => `comment ${i}`);

const container = document.getElementById("container");

let currentCommentId = 0;
let highLightedComments = [];

const showComments = () => {
	highLightedComments.forEach((el) => el.classList.remove("highlight"));
	highLightedComments = [];

	const nextComments = comments.slice(currentCommentId, currentCommentId + 5);

	nextComments.forEach((comment) => {
		const div = document.createElement("div");
		div.className = "comment highlight";
		div.textContent = comment;

		container.appendChild(div);
		highLightedComments.push(div);
	});

	currentCommentId += 5;
};

showComments();
setInterval(() => {
	if (currentCommentId < comments.length) {
		showComments();
	}
}, 5000);

// related html

// <!DOCTYPE html>
// <html lang="en">
// 	<head>
// 		<meta charset="UTF-8" />
// 		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
// 		<title>Document</title>
// 		<link rel="stylesheet" href="./styles/showComments.css" />
// 	</head>

// 	<body>
// 		<h2>Comments</h2>
// 		<div id="container"></div>

// 		<script type="module" src="showComments.js"></script>
// 	</body>
// </html>
