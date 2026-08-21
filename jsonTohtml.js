const table = document.createElement("table");
const headerRow = document.createElement("tr");

table.appendChild(headerRow);

const data = [
	{
		Name: "John Doe",
		Age: 30,
	},
	{
		Name: "Jane Smith",
		Age: 25,
	},
];

["name", "age"].forEach((item) => {
	const tableColumn = document.createElement("th");
	tableColumn.innerText = item.toUpperCase();
	headerRow.appendChild(tableColumn);
});

data.forEach((item) => {
	const row = document.createElement("tr");
	const name = document.createElement("td");

	const age = document.createElement("td");

	name.innerText = item.Name;
	age.innerText = item.Age;

	row.appendChild(name);
	row.appendChild(age);
	table.appendChild(row);
});
console.log(table);
