const data = [
	{ user: 8, duration: 50, equipment: ["bench"] },
	{ user: 7, duration: 150, equipment: ["dumbbell"] },
	{ user: 1, duration: 10, equipment: ["barbell"] },
	{ user: 7, duration: 100, equipment: ["bike", "kettlebell"] },
	{ user: 7, duration: 200, equipment: ["bike"] },
	{ user: 2, duration: 200, equipment: ["treadmill"] },
	{ user: 2, duration: 200, equipment: ["bike"] },
];

const output = [];
const dataMerge = (data) => {
	data.forEach((item) => {
		const index = output.findIndex((element) => element.user === item.user);
		if (index === -1) {
			output.push(item);
		} else {
			output[index].duration += item.duration;
			output[index].equipment = [
				...new Set([...output[index].equipment, ...item.equipment]),
			];
		}
	});
	return output;
};
console.log(dataMerge(data));
