class Game {
	constructor(save) {
		this.player = new Player(save);
		this.init(save);
	}

	saveObject() {
		let save = {
			chapter: this.chapter,
			player: this.player.saveObject(),

			cooldowns: {
				cards: {},
				actions: {}
			},

			deck: this.deck.map(card => card.id),
			card: this.card === null ? null : this.card.id, // TODO Support this
			step: this.step === null ? null : this.step.id, // TODO Support this
			battle: this.battle === null ? null : this.battle.saveObject() // TODO Support this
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
		}
		this.card = null; // TODO Support this
		this.step = null; // TODO Support this
		this.battle = null; // TODO Support this
	}

	start() {
		UI.setMode("peace");
		this.nextCard(true);
	}

	continue() {
		UI.setMode("peace");
		this.nextCard(false);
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
		if (!chapterStart) this.makeCurrentSave();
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
			this.player.state.energy.level = this.player.state.energy.max; // TODO Move to player.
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

		if (this.player.state.health.level <= 0) {
			UI.addFightLoseOption(this.battle.enemy.failure);
			return;
		}

		if (this.battle.enemy.health.level <= 0) {
			UI.addFightWinOption(this.battle.enemy.success);
			return;
		}

		for (let itemId in this.player.inventory.items) {
			if (!this.player.inventory.items.hasOwnProperty(itemId)) continue;
			const item = LIBRARY.items[itemId];
			if (typeof item === "undefined" || item === null) throw "Item not found: " + itemId;
			for (let action of item.actions) {
				let energyEnough = action.energy <= this.player.state.energy.level;
				let cooldownReady = this.remainingActionCooldown(action.id) <= 0;
				UI.addFightOption(energyEnough && cooldownReady, item, action, this.battle);
			}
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
			// TODO Additional interchapter screen.
			this.chapter++;
			this.deck = LIBRARY.deck(this.chapter);
			this.cooldowns = {
				cards: {},
				actions: {}
			};
			this.player.state.health.level = this.player.state.health.max;
			this.player.state.energy.level = this.player.state.energy.max;
			this.player.state.satiation.level = this.player.state.satiation.max;
			this.makeCheckpointSave();
			this.nextCard(true);
			return;
		}
		let resultId = option.rollCheck() ? option.success : option.failure;
		if (resultId !== null) {
			this.openStep(resultId);
		} else {
			this.nextCard(false);
		}
	}

	makeCheckpointSave() {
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
	}

	remainingActionCooldown(actionId) {
		const cd = this.cooldowns.actions[actionId];
		if (typeof cd === "undefined" || cd === null) return 0;
		return cd > 0 ? cd : 0;
	}

	tryBuy(itemId, cost) {
		if (this.player.state.money >= cost) {
			this.player.state.money -= cost;
			this.player.inventory.add(itemId, 1);
			return true;
		}
		return false;
	}
}
