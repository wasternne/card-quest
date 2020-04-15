class Library {
	constructor(data) {
		this.cards = data.cards.map(card => new Card(card));
		this.deathCards = {};
		for (let death of data.deaths) {
			this.deathCards[death.id] = new Card(death);
		}
		this.items = {};
		data.items.forEach(item => this.items[item.id] = new Item(item));
		this.initialSave = data.initialSave;
		this.defaultAction = new Action(data.defaultAction);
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