const ListFormat = (items, options = {}) => {
	let filteredItems = items.filter(Boolean);

	if (options.unique) filteredItems = [...new Set(filteredItems)];
	if (options.sorted) filteredItems = filteredItems.toSorted();

	const totalItems = filteredItems.length;
	const displayLength = options.length ?? totalItems;

	if (totalItems === 0) return "";
	if (totalItems === 1) return filteredItems[0];
	if (totalItems === 2) return `${filteredItems[0]} and ${filteredItems[1]}`;

	const visibleItems = filteredItems.slice(0, displayLength);
	const formattedList = visibleItems.join(", ");

	if (totalItems > displayLength) {
		return `${formattedList} and ${totalItems - displayLength} others`;
	}
	return `${formattedList} and ${filteredItems[totalItems - 1]}`;
};
