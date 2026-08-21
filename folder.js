const data = [
	{
		id: 1,
		name: "README.md",
	},
	{
		id: 2,
		name: "Documents",
		children: [
			{
				id: 3,
				name: "Word.doc",
			},
			{
				id: 4,
				name: "Powerpoint.ppt",
			},
		],
	},
	{
		id: 5,
		name: "Downloads",
		children: [
			{
				id: 6,
				name: "unnamed.txt",
			},
			{
				id: 7,
				name: "Misc",
				children: [
					{
						id: 8,
						name: "foo.txt",
					},
					{
						id: 9,
						name: "bar.txt",
					},
				],
			},
		],
	},
];

const Folder = (data, indent = 0) => {
	return data.forEach((item) => {
		console.log(" ".repeat(indent) + (item.children ? "D" : "d"), item.name);
		if (item.children) {
			Folder(item.children, indent + 2);
		}
	});
};

Folder(data);
