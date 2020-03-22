const RNG = {
	roll(min, max) {
		return min + Math.floor(Math.random() * (max - min + 1));
	},
	rand(n) {
		return Math.floor(Math.random() * n);
	}
};
