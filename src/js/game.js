class Game {

	static MIN_KARMA = -5;

	constructor(save) {
		this.character = new Character(save);
		this.init(save);
	}

	saveObject() {
		let save = {
			chapter: this.chapter,
			character: this.character.saveObject(),

			cooldowns: {
				cards: {},
				actions: {}
			},

			deck: this.deck.map(card => card.id),
			cardId: this.card.id,
			stepId: this.step.id,
			battle: (typeof this.battle === "undefined" || this.battle === null) ? null : this.battle.saveObject()
		};
		for (let cooldownId in this.cooldowns.cards) {
			if (!this.cooldowns.cards.hasOwnProperty(cooldownId)) continue;
			save.cooldowns.cards[cooldownId] = this.cooldowns.cards[cooldownId];
		}
		for (let actionId in this.cooldowns.actions) {
			if (!this.cooldowns.actions.hasOwnProperty(actionId)) continue;
			save.cooldowns.actions[actionId] = this.cooldowns.actions[actionId];
		}
		return save;
	}

	init(save) {
		this.chapter = (typeof save.chapter === "undefined" || save.chapter === null) ? 1 : save.chapter;
		this.cooldowns = { cards: {}, actions: {} };
		for (let cooldownId in save.cooldowns.cards) {
			if (!save.cooldowns.cards.hasOwnProperty(cooldownId)) continue;
			this.cooldowns.cards[cooldownId] = save.cooldowns.cards[cooldownId];
		}
		for (let actionId in save.cooldowns.actions) {
			if (!save.cooldowns.actions.hasOwnProperty(actionId)) continue;
			this.cooldowns.actions[actionId] = save.cooldowns.actions[actionId];
		}
		if (typeof save.deck === "undefined" || save.deck === null) {
			this.deck = LIBRARY.deck(this.chapter);
		} else {
			// TODO Make cards in library an object? Or build cache right here. Or build an index in library.
			this.deck = save.deck.map(cardId => LIBRARY.getCard(cardId));
			this.deck = RNG.shuffle(this.deck);
		}

		if (typeof save.cardId === "undefined" || save.cardId === null) throw "Card id is null!";
		this.card = LIBRARY.getCard(save.cardId);
		this.deck = this.deck.filter(card => card.id !== this.card.id);

		if (typeof save.stepId === "undefined" || save.stepId === null) throw "Step id is null!";
		this.step = this.card.steps[save.stepId];

		this.battle = (typeof save.battle === "undefined" || save.battle === null) ? null : new Battle(save.battle.enemy, save.battle.log);
	}

	continue() {
		if (typeof this.battle !== "undefined" && this.battle !== null) {
			UI.setMode("fight");
			this.refreshFight();
		} else {
			UI.setMode("peace");
			UI.updatePeace();
		}
	}

	updateCooldowns() {
		for (let c in this.cooldowns.cards) {
			if (!this.cooldowns.cards.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c]--;
		}
		for (let c in this.cooldowns.actions) {
			if (!this.cooldowns.actions.hasOwnProperty(c)) continue;
			this.cooldowns.actions[c]--;
		}
	}

	drawNextCard() {
		this.card = this.deck.find(c => c.checkRequirements(this));
		if (typeof this.card === "undefined") throw "No suitable cards found!";
		this.deck = this.deck.filter(c => c !== this.card);

		this.step = this.card.steps["start"];
	}

	onNewCard() {
		this.updateCooldowns();
		for (let c in this.card.cooldowns) {
			if (!this.card.cooldowns.hasOwnProperty(c)) continue;
			this.cooldowns.cards[c] = this.card.cooldowns[c];
		}
	}

	openCard() {
		this.makeCurrentSave();
		this.onNewCard();
		this.openStep("start");
	}

	openStep(stepId) {
		this.battle = null;
		this.step = this.card.steps[stepId];

		// Fully regenerate energy every step.
		this.character.state.energy.level = this.character.state.energy.max;

		if (typeof this.step === "undefined") throw "The card has no \"" + stepId + "\" step!";
		if (this.step.script !== null) eval(this.step.script);
		if (this.step.enemy !== null) {
			this.startFight(this.step.enemy);
		} else {
			this.makeCurrentSave();
			UI.updatePeace();
		}
	}

	startFight(enemy) {
		this.battle = new Battle(enemy, enemy.introText);
		UI.setMode("fight");
		this.refreshFight();
	}

	refreshFight() {
		if (this.battle === null) {
			console.error("No battle is happening!");
		}

		this.makeCurrentSave();

		UI.updateFight(this.battle.enemy.name, this.battle.enemy.health.level, this.battle.log);
		UI.updateState();
		UI.clearFightOptions();

		if (this.character.state.health.level <= 0) {
			// TODO Understand how interacts with saving.
			UI.addFightLoseOption(this.battle.enemy.failure);
			return;
		}

		if (this.battle.enemy.health.level <= 0) {
			// TODO Understand how interacts with saving.
			UI.addFightWinOption(this.battle.enemy.success);
			return;
		}

		let hasOptions = false;
		for (let itemId in this.character.inventory.items) {
			if (!this.character.inventory.items.hasOwnProperty(itemId)) continue;
			const item = LIBRARY.items[itemId];
			if (typeof item === "undefined" || item === null) throw "Item not found: " + itemId;
			for (let action of item.actions) {
				let energyEnough = action.energy <= this.character.state.energy.level;
				let cooldownReady = this.remainingActionCooldown(action.id) <= 0;
				UI.addFightOption(energyEnough && cooldownReady, item, action, this.battle);
				hasOptions |= energyEnough && cooldownReady;
			}
		}
		if (!hasOptions) {
			UI.addFightOption(true, null, LIBRARY.defaultAction, this.battle);
		}
	}

	onOption(option) {
		if (option.script !== null) eval(option.script);
		if (option.death) {
			Game.onDeath();
			UI.setMode("menu");
			return;
		}
		if (option.chapterFinish) {
			this.chapter++;
			this.deck = LIBRARY.deck(this.chapter);
			this.cooldowns = {
				cards: {},
				actions: {}
			};
			this.character.state.health.level = this.character.state.health.max;
			this.character.state.energy.level = this.character.state.energy.max;
			this.character.state.satiation.level = this.character.state.satiation.max;
			this.drawNextCard();
			this.makeCheckpointSave();
			this.openCard();
			return;
		}
		let resultId = option.rollCheck() ? option.success : option.failure;

		// Check if the player is yet alive
		if (this.character.state.health.level <= 0) {
			this.card = this.deck.find(c => c.id === LIBRARY.deathCards.health);
			this.step = this.card.steps["start"];
			this.openCard();
			return;
		} else if (this.character.state.satiation.level <= 0) {
			this.card = this.deck.find(c => c.id === LIBRARY.deathCards.satiation);
			this.step = this.card.steps["start"];
			this.openCard();
			return;
		} else if (this.character.state.karma <= Game.MIN_KARMA) {
			this.card = this.deck.find(c => c.id === LIBRARY.deathCards.karma);
			this.step = this.card.steps["start"];
			this.openCard();
			return;
		}

		if (resultId !== null) {
			this.openStep(resultId);
		} else {
			this.drawNextCard();
			this.openCard();
		}
	}

	makeCheckpointSave() {
		this.makeCurrentSave();
		SAVES.checkpoint = this.saveObject();
		// TODO While making Android version, change this into something different.
		window.localStorage.setItem("SAVES", JSON.stringify(SAVES));
	}

	makeCurrentSave() {
		SAVES.current = this.saveObject();
		// TODO While making Android version, change this into something different.
		window.localStorage.setItem("SAVES", JSON.stringify(SAVES));
	}

	static onDeath() {
		GAME = null;
		SAVES.current = null;
	}

	remainingActionCooldown(actionId) {
		const cd = this.cooldowns.actions[actionId];
		if (typeof cd === "undefined" || cd === null) return 0;
		return cd > 0 ? cd : 0;
	}

	tryPay(cost) {
		if (this.character.state.money < cost) {
			return false;
		}
		this.character.state.money -= cost;
		return true;
	}

	tryBuy(itemId, cost, amount = 1) {
		if (!this.tryPay(cost)) return false;
		this.character.inventory.add(itemId, amount);
		return true;
	}

	tryBuyFood(amount, cost) {
		if (this.character.state.satiation.level >= this.character.state.satiation.max) {
			return false;
		}
		if (!this.tryPay(cost)) return false;
		this.character.state.satiation.level += amount;
		if (this.character.state.satiation.level > this.character.state.satiation.max) {
			this.character.state.satiation.level = this.character.state.satiation.max;
		}
		return true;
	}

	satiate(amount) {
		this.character.state.satiation.level += amount;
		if (this.character.state.satiation.level > this.character.state.satiation.max) {
			this.character.state.satiation.level = this.character.state.satiation.max;
		}
	}

	heal(amount) {
		this.character.state.health.level += amount;
		if (this.character.state.health.level > this.character.state.health.max) {
			this.character.state.health.level = this.character.state.health.max;
		}
	}
}
