const data = [1, 2, 3, [4, 5, [6, 7, [8, 9]]], 10];

const flatten = (data) => {
	const newData = [];
	data.forEach((element) => {
		if (Array.isArray(element)) {
			newData.push(...flatten(element));
		} else {
			newData.push(element);
		}
	});
	return newData;
};

console.log(flatten(data));

const flatten2 = (data) => {
	return data.reduce(
		(acc, val) => acc.concat(Array.isArray(val) ? flatten2(val) : val),
		[]
	);
};

console.log(flatten2(data));
