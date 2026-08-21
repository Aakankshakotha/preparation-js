const ul = document.getElementById("comments");
ul.addEventListener("click", (e) => {
	const li = e.target.closest("li");
	const id = li.dataset.id;

	console.log(id);
});
