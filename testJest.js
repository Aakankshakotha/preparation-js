function test(desc, fn) {
	fn();
	console.log(desc);
}

function expect(value) {
	return {
		toBe(expected) {
			if (value !== expected) {
				throw new Error(`Expected ${value} to be ${expected}`);
			} else {
				console.log(`Test passed: ${value} is equal to ${expected}`);
			}
		},
		toEqual(expected) {
			if (JSON.stringify(value) !== JSON.stringify(expected)) {
				throw new Error(
					`Expected ${JSON.stringify(value)} to equal ${JSON.stringify(
						expected
					)}`
				);
			}
		},
	};
}

test("adds numbers correctly", () => {
	const sum = 2 + 2;
	expect(sum).toBe(4);
});
