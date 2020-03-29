class Library {
	constructor(data) {
		this.cards = data.cards.map(card => new Card(card));
		this.items = {};
		data.items.forEach(item => this.items[item.id] = new Item(item));
		this.initialSave = data.initialSave;
	}

	deck(chapter) {
		const filteredDeck = this.cards.filter(c => c.chapters.indexOf(chapter) > -1);
		return RNG.shuffle(filteredDeck);
	}

	getCard(cardId) {
		// TODO Totally ineffective.
		return this.cards.find(c => c.id === cardId);
	}
}