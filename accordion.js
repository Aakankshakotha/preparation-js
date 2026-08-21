const Accordion = () => {
	const headers = document.querySelectorAll(".accordion-header");

	let oneActive = false;
	headers.forEach((header) => {
		header.addEventListener("click", () => {
			const item = header.parentElement;

			document.querySelectorAll(".accordion-item").forEach((el) => {
				if (el !== item) {
					el.classList.remove("active");
				}
			});
			item.classList.toggle("active");
		});
	});
};

Accordion();

// <!DOCTYPE html>
// <html lang="en">
// 	<head>
// 		<meta charset="UTF-8" />
// 		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
// 		<title>Document</title>
// 		<link rel="stylesheet" href="./styles/accordion.css" />
// 	</head>

// 	<body>
// 		<div class="accordion">
// 			<div class="accordion-item">
// 				<div class="accordion-header">
// 					<h2>Accordion 1</h2>
// 				</div>
// 				<div class="accordion-content">
// 					<ul id="comments-list">
// 						AESRDTFGHJK
// 					</ul>
// 				</div>
// 			</div>
// 			<div class="accordion-item">
// 				<div class="accordion-header">
// 					<h2>Accordion 2</h2>
// 				</div>
// 				<div class="accordion-content">
// 					<ul id="comments-list">
// 						WERTYGUHIJO
// 					</ul>
// 				</div>
// 			</div>
// 		</div>
// 		<script src="accordion.js"></script>
// 	</body>
// </html>
