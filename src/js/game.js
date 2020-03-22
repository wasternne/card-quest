class Game {
	constructor() {

		this.state = {
			health: { max: 10, level: 10 },
			energy: { max: 10, level: 10 },
			satiation: { max: 10, level: 10 },
			money: 0,
			karma: 0,
			fame: 0
		};

		this.inventory = new Inventory();

		this.cooldowns = {
			actions: { },
			cards: { }
		};
		this.relations = {};
		this.values = {};

		this.deck= LIBRARY.deck();

		this.card = null;
		this.step = null;
		this.battle = null;
	}

	start() {
		UI.setMode("peace");
		this.nextCard();
	};

	updateCooldowns() {
		for (let c in this.cooldowns.cards) {
			if (!this.cooldowns.cards.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c]--;
		}
		for (let c in this.cooldowns.items) {
			if (!this.cooldowns.items.hasOwnProperty(c)) continue;
			this.cooldowns.items[c]--;
		}
	};

	nextCard() {
		this.updateCooldowns();
		this.card = this.deck.find(c => c.checkRequirements());
		if (typeof this.card === "undefined") {
			// TODO Consider the situation when no available cards left.
			console.error("No available cards left!")
		}
		this.deck = this.deck.filter(c => c !== this.card);
		this.openCard();
	};

	openCard() {
		for (let c in this.card.cooldowns) {
			if (!this.card.cooldowns.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c] = this.card.cooldowns[c];
		}
		this.openStep("start");
	};

	openStep(stepId) {
		this.step = this.card.data.steps[stepId];
		if (typeof this.step === "undefined") {
			console.error("The card has no \"" + stepId + "\" step!")
		}
		if (typeof this.step.script !== "undefined" && this.step.script !== null) {
			eval(this.step.script);
		}
		if (typeof this.step.enemy !== "undefined" && this.step.enemy !== null) {
			this.startFight(this.step.enemy);
		} else {
			UI.updateCard(this.card.title, this.step.text);
			UI.clearCardOptions();
			for (let o in this.step.options) {
				if (!this.step.options.hasOwnProperty(o)) continue;
				let option = this.step.options[o];
				if (typeof option.requirement !== "undefined" && option.requirement !== "" && !eval(option.requirement)) {
					continue;
				}
				UI.addCardOption(option);
			}
			// Fully regenerate energy every step. TODO Decide if this should be only when new card is opened.
			this.state.energy.level = this.state.energy.max;
			UI.updateState();
		}
	};

	startFight(enemy) {
		this.battle = new Battle(enemy);
		UI.setMode("fight");
		this.refreshFight(enemy.introText);
	};

	refreshFight(description) {
		if (this.battle === null) {
			console.error("No battle is happening!");
		}
		UI.updateFight(this.battle.enemy.name, this.battle.enemy.health.level, description);
		UI.updateState();
		UI.clearFightOptions();

		if (this.state.health.level <= 0) {
			UI.addFightLoseOption(this.battle.enemy.failure);
			return;
		}

		if (this.battle.enemy.health.level <= 0) {
			UI.addFightWinOption(this.battle.enemy.success);
			return;
		}

		for (let itemId in this.inventory.items) {
			if (!this.inventory.items.hasOwnProperty(itemId)) continue;
			const item = LIBRARY.items[itemId];
			if (typeof item === "undefined" || item === null) throw "Item not found: " + itemId;
			if (typeof item.actions === "undefined" || item.actions === null) continue;
			for (let action of item.actions) {
				let energyCost = (typeof action.energy !== "undefined" && action.energy !== null) ?	action.energy : 0;
				let energyEnough = energyCost <= this.state.energy.level;
				let cooldown = this.cooldowns.actions[action.id];
				let cooldownReady = typeof cooldown === "undefined" || cooldown === null || cooldown <= 0;
				UI.addFightOption(energyEnough, cooldownReady, item, action, this.battle);
			}
		}
	};

	onOption(option) {
		if (typeof option.script !== "undefined" && option.script !== null) {
			eval(option.script);
		}
		let success = typeof option.check === "undefined" || option.check === "" || eval(option.check);
		let resultId = success ? option.success : option.failure;
		if (typeof resultId === "undefined" || resultId === "") {
			this.nextCard();
		} else {
			this.openStep(resultId);
		}
	};
}
