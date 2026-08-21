// DSA Problem for today -
// Given a tunnel of fixed size n, and a train with m bogies, simulate the process of the train passing through the tunnel such that:
// One bogie enters the tunnel per second.

// Capture the snapshot of the tunnel’s content every second.

// Continue capturing snapshots until the entire train has passed through and the tunnel is empty.
// 1. Inputs
// n → Integer representing the tunnel size (number of bogies that can fit at once).

// m → Integer representing the train size (number of bogies).

// 2. Outputs
// A list (or array) of string snapshots, each representing the state of the tunnel at that second.

// Each snapshot must be exactly n characters long.

// "B" represents a bogie.

// "." (or similar) represents an empty space.

// function simulateTrainThroughTunnel(tunnelSize, boggieLength) {
//   let snapshots = [];
//   return snapshots;
// }

// // Example usage:
// const tunnelSize = 3;
// const boggieLength = 5;
// const snapshots = simulateTrainThroughTunnel(tunnelSize, boggieLength);
// snapshots.forEach(s => console.log(s));

// n = 3
// m = 5

// B . .
// B B .

// B B B
// B B B
// B B B
// . B B
// . . B
// . . .

function simulateTrainThroughTunnel(tunnelSize, boggieLength) {
	let snapshots = [];

	let tunnel = [];

	const totalTime = tunnelSize + boggieLength;

	for (let t = 0; t < totalTime; t++) {
		if (t < boggieLength) {
			tunnel.unshift("B");
		} else {
			tunnel.unshift(".");
		}

		if (tunnel.length > tunnelSize) {
			tunnel.pop();
		}

		const rem = tunnelSize - tunnel.length;

		for (let i = 0; i < rem; i++) tunnel.push(".");
		console.log(tunnel);
	}

	return snapshots;
}

simulateTrainThroughTunnel(5, 5);

// t = 0 => tunnel : [B]
// 1 > 5

// tunnelSize = 5
// boggies = 3

//B . . . .
// B B . . .
// B B B . .
// . B B B .
// . . B B B
// . . . B B
// . . . . B
// . . . . .
