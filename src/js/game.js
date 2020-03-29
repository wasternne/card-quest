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
			cardId: this.card === null ? null : this.card.id, // TODO Support this
			stepId: this.step === null ? null : this.step.id, // TODO Support this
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
			// TODO Shuffle cards on load.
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
			this.refreshFight(this.battle.log);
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
		for (let c in this.cooldowns.items) {
			if (!this.cooldowns.items.hasOwnProperty(c)) continue;
			this.cooldowns.items[c]--;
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

		// Fully regenerate energy every step. TODO Decide if this should be only when new card is opened.
		this.player.state.energy.level = this.player.state.energy.max; // TODO Move to player.

		this.makeCurrentSave();
		if (typeof this.step === "undefined") throw "The card has no \"" + stepId + "\" step!";
		if (this.step.script !== null) eval(this.step.script);
		if (this.step.enemy !== null) {
			this.startFight(this.step.enemy);
		} else {
			UI.updatePeace();
		}
	}

	startFight(enemy) {
		this.battle = new Battle(enemy);
		UI.setMode("fight");
		this.refreshFight(enemy.introText);
	}

	refreshFight() {
		if (this.battle === null) {
			console.error("No battle is happening!");
		}

		this.makeCurrentSave();

		UI.updateFight(this.battle.enemy.name, this.battle.enemy.health.level, this.battle.log);
		UI.updateState();
		UI.clearFightOptions();

		if (this.player.state.health.level <= 0) {
			// TODO Understand how interacts with saving.
			UI.addFightLoseOption(this.battle.enemy.failure);
			return;
		}

		if (this.battle.enemy.health.level <= 0) {
			// TODO Understand how interacts with saving.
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
			this.drawNextCard();
			this.makeCheckpointSave();
			this.openCard();
			return;
		}
		let resultId = option.rollCheck() ? option.success : option.failure;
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

	tryBuy(itemId, cost) {
		if (this.player.state.money < cost) {
			return false;
		}
		this.player.state.money -= cost;
		this.player.inventory.add(itemId, 1);
		return true;
	}
}
