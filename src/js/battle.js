class Battle {
	constructor(enemyData, log = "") {
		this.enemy = {
			name: enemyData.name,
			success: enemyData.success,
			failure: enemyData.failure,
			health: {
				max: enemyData.health.max,
				level: enemyData.health.level
			},
			actions: enemyData.actions.map(action => new Action(action))
		};
		this.log = log;
	}

	saveObject() {
		return this;
	}

	act(item, characterAction) {
		if (characterAction.energy > 0) {
			if (GAME.character.state.energy.level < characterAction.energy) throw "Attempt to use an action of energy cost too high!";
			GAME.character.state.energy.level -= characterAction.energy;
		} else if (GAME.character.state.energy.level < GAME.character.state.energy.max) {
			GAME.character.state.energy.level ++; // Energy regen.
		}

		if (characterAction.cooldown > 0) {
			let currentCD = GAME.remainingActionCooldown(characterAction.id);
			if (currentCD > 0) throw "Attempt to use an action on cooldown!";
			GAME.cooldowns.actions[characterAction.id] = characterAction.cooldown;
		}

		if (item !== null && characterAction.consume) {
			GAME.character.inventory.remove(item.id);
		}

		this.log = "";

		let characterRoll = characterAction.roll();
		this.log += "<div class='green'>" + characterAction.attackText + " " + (characterAction.attack ? "(attack:" : "(defence:") + characterRoll + ")" + "</div>";

		let enemyAction = this.enemy.actions[RNG.rand(this.enemy.actions.length)];
		let enemyRoll = enemyAction.roll();
		this.log += "<div class='red'>" + enemyAction.attackText + " " + (enemyAction.attack ? "(attack:" : "(defence:") + enemyRoll + ")" + "</div>";

		let characterPrevail = characterRoll > enemyRoll;
		let enemyPrevail = enemyRoll > characterRoll;

		if (characterAction.onAttempt !== null) eval(characterAction.onAttempt);
		if (enemyAction.onAttempt !== null) eval(enemyAction.onAttempt);

		if (!(characterAction.attack || enemyAction.attack)) {
			this.log += "<div class='grey'>You both are defending...</div>";
		} else if (characterPrevail) {
			this.log += "<div class='green'>You prevail!</div>";
			this.log += "<div class='green'>" + characterAction.successText + "</div>";
			if (characterAction.onSuccess !== null) eval(characterAction.onSuccess);
			if (characterAction.attack) {
				this.enemy.health.level -= characterRoll;
			}
		} else if (enemyPrevail) {
			this.log += "<div class='red'>Enemy prevails!</div>";
			this.log += "<div class='red'>" + enemyAction.successText + "</div>";
			if (enemyAction.onSuccess !== null) eval(enemyAction.onSuccess);
			if (enemyAction.attack) {
				GAME.character.state.health.level -= enemyRoll;
			}
		} else {
			this.log += "<div class='grey'>You are equal...</div>";
		}

		GAME.refreshFight();
	}
}