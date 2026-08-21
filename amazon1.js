document.addEventListener("DOMContentLoaded", () => {
	const nameInput = document.getElementById("name");
	const mobileInput = document.getElementById("mobile");
	const emailInput = document.getElementById("email");
	const submitBtn = document.getElementById("submit");
	const errorBox = document.getElementById("error");
	const tableBody = document.querySelector("#summaryTable tbody");

	const isValidName = (name) => /^[A-Za-z ]{1,20}$/.test(name.trim());

	const isValidMobile = (mobile) => /^[0-9]{10}$/.test(mobile);

	const isValidEmail = (email) =>
		/^[a-zA-Z][a-zA-Z0-9.]{1,9}@[a-zA-Z]{2,20}\.[a-zA-Z]{2,10}$/.test(email);

	const clearForm = () => {
		nameInput.value = "";
		mobileInput.value = "";
		emailInput.value = "";
	};

	const showError = () => {
		errorBox.style.display = "block";
	};

	const hideError = () => {
		errorBox.style.display = "none";
	};

	const addContactToTable = (name, mobile, email) => {
		const row = document.createElement("tr");

		const nameTd = document.createElement("td");
		nameTd.textContent = name;

		const mobileTd = document.createElement("td");
		mobileTd.textContent = mobile;

		const emailTd = document.createElement("td");
		emailTd.textContent = email;

		row.appendChild(nameTd);
		row.appendChild(mobileTd);
		row.appendChild(emailTd);

		tableBody.appendChild(row);
	};

	submitBtn.addEventListener("click", (event) => {
		event.preventDefault();

		const name = nameInput.value.trim();
		const mobile = mobileInput.value.trim();
		const email = emailInput.value.trim();

		if (isValidName(name) && isValidMobile(mobile) && isValidEmail(email)) {
			hideError();
			addContactToTable(name, mobile, email);
			clearForm();
		} else {
			showError();
		}
	});
});
