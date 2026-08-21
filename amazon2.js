document.addEventListener("DOMContentLoaded", () => {
	const accordionItems = document.querySelectorAll(".accordion .title-section");
	const multipleCheckbox = document.getElementById("multiselect");

	function initializeAccordion() {
		accordionItems.forEach((item, index) => {
			const description = document.getElementById(
				item.getAttribute("aria-controls")
			);
			if (index === 0) {
				item.classList.add("expanded");
				description.style.display = "block";
			} else {
				item.classList.remove("expanded");
				description.style.display = "none";
			}
		});
		updateIcons();
	}

	function toggleAccordion(e) {
		const item = e.currentTarget;
		const description = document.getElementById(
			item.getAttribute("aria-controls")
		);
		const isExpanded = item.classList.contains("expanded");
		const isMultiple = multipleCheckbox.checked;

		if (isMultiple) {
			item.classList.toggle("expanded");
			description.style.display = isExpanded ? "none" : "block";
		} else {
			accordionItems.forEach((accordionItem) => {
				if (accordionItem !== item) {
					accordionItem.classList.remove("expanded");
					document.getElementById(
						accordionItem.getAttribute("aria-controls")
					).style.display = "none";
				}
			});
			item.classList.toggle("expanded");
			description.style.display = isExpanded ? "none" : "block";
		}

		updateIcons();
	}

	function updateIcons() {
		accordionItems.forEach((item) => {
			const expandIcon = item.querySelector(".expand-icon");
			const collapseIcon = item.querySelector(".collapse-icon");
			if (item.classList.contains("expanded")) {
				expandIcon.style.display = "none";
				collapseIcon.style.display = "inline-block";
			} else {
				expandIcon.style.display = "inline-block";
				collapseIcon.style.display = "none";
			}
		});
	}

	// Initialize accordion on page load
	initializeAccordion();

	accordionItems.forEach((item) => {
		item.addEventListener("click", toggleAccordion);
	});
});
