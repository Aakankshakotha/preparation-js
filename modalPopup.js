// Select modal elements
const modal = document.getElementById("modal");
const openModalButton = document.getElementById("open-modal");
const closeModalButton = document.getElementById("close-modal");
const modalBackdrop = document.querySelector(".modal-backdrop");

// Function to open the modal
function openModal() {
	modal.setAttribute("aria-hidden", "false");
}

// Function to close the modal
function closeModal() {
	modal.setAttribute("aria-hidden", "true");
}

// Event listeners
openModalButton.addEventListener("click", openModal);
closeModalButton.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

// Close modal on pressing the Escape key
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
		closeModal();
	}
});
