class Library {
	constructor(data) {
		this.cards = data.cards.map(card => new Card(card));
		this.deathCards = {};
		for (let deathId in data.deaths) {
			if (!data.deaths.hasOwnProperty(deathId)) continue;
			let deathCardId = data.deaths[deathId];
			this.deathCards[deathId] = deathCardId;
		}
		this.items = {};
		data.items.forEach(item => this.items[item.id] = new Item(item));
		this.initialSave = data.initialSave;
		this.defaultAction = new Action(data.defaultAction);
	}

	deck(chapter) {
		const filteredDeck = this.cards.filter(c => typeof c.chapters === "undefined" || c.chapters === null || c.chapters.indexOf(chapter) > -1);
		return RNG.shuffle(filteredDeck);
	}

	getCard(cardId) {
		// TODO Totally ineffective.
		return this.cards.find(c => c.id === cardId);
	}
}