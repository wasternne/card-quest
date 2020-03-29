class Library {
	constructor(data) {
		this.cards = data.cards.map(card => new Card(card));
		this.items = {};
		data.items.forEach(item => this.items[item.id] = new Item(item));
	}

	deck(chapter) {
		return this.cards
			.filter(c => c.chapters.indexOf(chapter) > -1)
			.map(c => [c, Math.random()])
			.sort((a, b) => a[1] - b[1])
			.map(c => c[0]);
	}
}