class Library {
	constructor(data) {
		this.cards = data.cards.map(card => new Card(card));
	}

	deck() {
		return this.cards
			.map(c => [c, Math.random()])
			.sort((a, b) => a[1] - b[1])
			.map(c => c[0]);
	}
}