class Game {
	constructor() {
		this.state = {
			health: { max: 10, level: 10 },
			energy: { max: 10, level: 10 },
			satiation: { max: 10, level: 10 },
			money: 5,
			karma: 0,
			fame: 0
		};
		this.inventory = new Inventory();
		this.relations = {};
		this.values = {};

		this.init(1);
	}

	init(chapter) {
		this.chapter = chapter;

		// TODO Reload a corresponding save for the chapter.

		this.cooldowns = {
			actions: { },
			cards: { }
		};

		this.deck= LIBRARY.deck(1);

		this.card = null;
		this.step = null;
		this.battle = null;
	}

	start() {
		UI.setMode("peace");
		this.nextCard(true);
	}

	updateCooldowns() {
		for (let c in this.cooldowns.cards) {
			if (!this.cooldowns.cards.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c]--;
		}
		for (let c in this.cooldowns.items) {
			if (!this.cooldowns.items.hasOwnProperty(c)) continue;
			this.cooldowns.items[c]--;
		}
	}

	nextCard(chapterStart = false) {
		let newCard = this.deck.find(c => c.checkRequirements(this) && c.chapterStart === chapterStart);
		if (typeof newCard === "undefined") throw "No suitable cards found!";
		this.deck = this.deck.filter(c => c !== newCard);
		this.openCard(newCard);
	}

	openCard(newCard) {
		this.updateCooldowns();
		this.card = newCard;
		for (let c in this.card.cooldowns) {
			if (!this.card.cooldowns.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c] = this.card.cooldowns[c];
		}
		this.openStep("start");
	}

	openStep(stepId) {
		this.step = this.card.steps[stepId];
		if (typeof this.step === "undefined") throw "The card has no \"" + stepId + "\" step!";
		if (this.step.script !== null) eval(this.step.script);
		if (this.step.enemy !== null) {
			this.startFight(this.step.enemy);
		} else {
			UI.updateCard(this.card.title, this.step.text);
			UI.clearCardOptions();
			for (let o in this.step.options) {
				if (!this.step.options.hasOwnProperty(o)) continue;
				let option = this.step.options[o];
				if (!option.checkRequirements(this)) {
					continue;
				}
				UI.addCardOption(option);
			}
			// Fully regenerate energy every step. TODO Decide if this should be only when new card is opened.
			this.state.energy.level = this.state.energy.max;
			UI.updateState();
		}
	}

	startFight(enemy) {
		this.battle = new Battle(enemy);
		UI.setMode("fight");
		this.refreshFight(enemy.introText);
	}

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
			for (let action of item.actions) {
				let energyEnough = action.energy <= this.state.energy.level;
				let cooldownReady = this.remainingActionCooldown(action.id) <= 0;
				UI.addFightOption(energyEnough && cooldownReady, item, action, this.battle);
			}
		}
	}

	onOption(option) {
		if (option.script !== null) eval(option.script);
		if (option.death) {
			this.onDeath();
			UI.setMode("menu");
			return;
		}
		let resultId = option.rollCheck() ? option.success : option.failure;
		if (resultId !== null) {
			this.openStep(resultId);
		} else {
			this.nextCard();
		}
	}

	onDeath() {
		this.init(1);
	}

	remainingActionCooldown(actionId) {
		const cd = this.cooldowns.actions[actionId];
		if (typeof cd === "undefined" || cd === null) return 0;
		return cd > 0 ? cd : 0;
	}

	tryBuy(itemId, cost) {
		if (this.state.money >= cost) {
			this.state.money -= cost;
			this.inventory.add(itemId, 1);
			return true;
		}
		return false;
	}
}
