const cart = [];

function createOrder() {
	return new Promise((resolve, reject) => {
		const orderId = "12345";
		if (cart.length > 0) {
			resolve(orderId);
		} else {
			reject(new Error("Your cart is empty"));
		}
	});
}

function proceedToPayment(cart) {
	return new Promise((resolve, reject) => {
		const total = cart.length * 10;
		resolve(total);
	});
}

function showOrderSummary(total) {
	return new Promise((resolve, reject) => {
		if (total > 0) {
			resolve(total);
		} else {
			reject(new Error("Total amount is 0"));
		}
	});
}

function updateWallet(total) {
	return new Promise((resolve, reject) => {
		const walletBal = 100;

		if (walletBal >= total) {
			resolve(walletBal - total);
		} else {
			reject(new Error("Insufficient funds"));
		}
	});
}

createOrder()
	.then((orderId) => {
		console.log("Order created with id: ", orderId);
		return proceedToPayment(cart);
	})
	.then((total) => {
		console.log("Total amount to be paid: ", total);
		return showOrderSummary(total);
	})

	.then((total) => {
		console.log("Order summary: ", total);
		return updateWallet(total);
	})

	.then((walletBal) => {
		console.log("Wallet balance after payment: ", walletBal);
	})
	.catch((err) => {
		console.log(err.message);
	});
