const arr = [2, 5, 8, 10, 12];

const searchInSortedArray = (arr, n) => {
	let left = 0;
	let right = arr.length - 1;
	let closestSmaller = null;
	let closestGreater = null;

	while (left <= right) {
		const mid = Math.floor((left + right) / 2);

		if (arr[mid] === n) {
			return true;
		} else if (arr[mid] < n) {
			closestSmaller = arr[mid];
			left = mid + 1;
		} else {
			closestGreater = arr[mid];
			right = mid - 1;
		}
	}

	return closestGreater ?? closestSmaller ?? null;
};

console.log(searchInSortedArray(arr, 1));
