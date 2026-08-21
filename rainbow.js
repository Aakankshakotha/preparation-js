const container = document.getElementById("container");

const colors = ["red", "green", "blue", "yellow", "orange"];
const totalCircles = 5;

const DrawCircle = (n) => {
	if (n <= 0) return null;

	const div = document.createElement("div");
	div.className = "container-child";

	const size = n * 70;
	div.style.width = `${size}px`;
	div.style.height = `${size}px`;
	div.style.backgroundColor = colors[n % colors.length];
	div.style.borderRadius = "50%";

	const inner = DrawCircle(n - 1);
	div.appendChild(inner);

	return div;
};

const outerCircle = DrawCircle(totalCircles);
container.appendChild(outerCircle);
