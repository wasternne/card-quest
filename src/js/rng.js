class RNG {
	static roll(min, max) {
		return min + Math.floor(Math.random() * (max - min + 1));
	}
	static rand(n) {
		return Math.floor(Math.random() * n);
	}
	static shuffle(a) {
		return a
			.map(c => [c, Math.random()])
			.sort((a, b) => a[1] - b[1])
			.map(c => c[0]);
	}
}