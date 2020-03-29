class Battle {
	constructor(enemyData) {
		this.enemy = {
			name: enemyData.name,
			success: enemyData.success,
			failure: enemyData.failure,
			health: {
				max: enemyData.health,
				level: enemyData.health
			},
			actions: enemyData.actions.slice()
		};
	}

	act(item, playerAction) {
		if (playerAction.energy > 0) {
			if (GAME.player.state.energy.level < playerAction.energy) throw "Attempt to use an action of energy cost too high!";
			GAME.player.state.energy.level -= playerAction.energy;
		} else if (GAME.player.state.energy.level < GAME.player.state.energy.max) {
			GAME.player.state.energy.level ++; // Energy regen.
		}

		if (playerAction.cooldown > 0) {
			let currentCD = GAME.remainingActionCooldown(playerAction.id);
			if (currentCD > 0) throw "Attempt to use an action on cooldown!";
			GAME.cooldowns.actions[playerAction.id] = playerAction.cooldown;
		}

		if (playerAction.consume) {
			GAME.player.inventory.removeItem(item.id, 1);
		}

		let description = "";

		let playerRoll = playerAction.roll();
		description += "<div class='green'>" + playerAction.attackText + " " + (playerAction.attack ? "(attack:" : "(defence:") + playerRoll + ")" + "</div>";

		let enemyAction = this.enemy.actions[RNG.rand(this.enemy.actions.length)];
		let enemyRoll = enemyAction.roll();
		description += "<div class='red'>" + enemyAction.attackText + " " + (enemyAction.attack ? "(attack:" : "(defence:") + enemyRoll + ")" + "</div>";

		let playerPrevail = playerRoll > enemyRoll;
		let enemyPrevail = enemyRoll > playerRoll;

		if (playerAction.onAttempt !== null) eval(playerAction.onAttempt);
		if (enemyAction.onAttempt !== null) eval(enemyAction.onAttempt);

		if (!(playerAction.attack || enemyAction.attack)) {
			description += "<div class='grey'>You both are defending...</div>";
		} else if (playerPrevail) {
			description += "<div class='green'>You prevail!</div>";
			description += "<div class='green'>" + playerAction.successText + "</div>";
			if (playerAction.onSuccess !== null) eval(playerAction.onSuccess);
			if (playerAction.attack) {
				this.enemy.health.level -= playerRoll;
			}
		} else if (enemyPrevail) {
			description += "<div class='red'>Enemy prevails!</div>";
			description += "<div class='red'>" + enemyAction.successText + "</div>";
			if (enemyAction.onSuccess !== null) eval(enemyAction.onSuccess);
			if (enemyAction.attack) {
				GAME.player.state.health.level -= enemyRoll;
			}
		} else {
			description += "<div class='grey'>You are equal...</div>";
		}

		GAME.refreshFight(description);
	}

	saveObject() {
		return null;
	}
}