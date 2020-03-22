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
		let energyCost = (typeof playerAction.energy !== "undefined" && playerAction.energy !== null) ? playerAction.energy : 0;
		if (energyCost > 0) {
			if (GAME.state.energy.level < playerAction.energy) {
				console.error("Attempt to use an action of energy cost too high!");
				return;// TODO Check the logic.
			}
			GAME.state.energy.level -= playerAction.energy;
		} else if (GAME.state.energy.level < GAME.state.energy.max) {
			// Energy regen.
			GAME.state.energy.level ++;
		}

		let cooldown = (typeof playerAction.cooldown !== "undefined" && playerAction.cooldown !== null) ? playerAction.cooldown : 0;
		if (cooldown > 0) {
			let currentCD = GAME.cooldowns.actions[playerAction.id];
			if (typeof currentCD !== "undefined" && currentCD !== null && currentCD > 0) {
				console.error("Attempt to use an action on cooldown!");
				return;// TODO Check the logic.
			}
			GAME.cooldowns.actions[playerAction.id] = playerAction.cooldown;
		}

		if (typeof playerAction.consume !== "undefined" && playerAction.consume !== null && playerAction.consume) {
			GAME.inventory.removeItem(item.id, 1);
		}

		let description = "";

		let playerRoll = RNG.roll(playerAction.min, playerAction.max);
		description += "<div class='green'>" + playerAction.attackText + " " + (playerAction.attack ? "(attack:" : "(defence:") + playerRoll + ")" + "</div>";

		let enemyAction = this.enemy.actions[RNG.rand(this.enemy.actions.length)];
		let enemyRoll = RNG.roll(enemyAction.min, enemyAction.max);
		description += "<div class='red'>" + enemyAction.attackText + " " + (enemyAction.attack ? "(attack:" : "(defence:") + enemyRoll + ")" + "</div>";

		let playerPrevail = playerRoll > enemyRoll;
		let enemyPrevail = enemyRoll > playerRoll;

		if (typeof playerAction.onAttempt !== "undefined" && playerAction.onAttempt !== null) {
			eval(playerAction.onAttempt);
		}
		if (typeof enemyAction.onAttempt !== "undefined" && enemyAction.onAttempt !== null) {
			eval(enemyAction.onAttempt);
		}

		if (!(playerAction.attack || enemyAction.attack)) {
			description += "<div class='grey'>" + "You both are defending..." + "</div>";
		} else if (playerPrevail) {
			description += "<div class='green'>" + "You prevail!" + "</div>";
			description += "<div class='green'>" + playerAction.successText + "</div>";
			if (typeof playerAction.onSuccess !== "undefined" && playerAction.onSuccess !== null) {
				eval(playerAction.onSuccess);
			}
			if (playerAction.attack) {
				this.enemy.health.level -= playerRoll;
			}
		} else if (enemyPrevail) {
			description += "<div class='red'>" + "Enemy prevails!" + "</div>";
			description += "<div class='red'>" + enemyAction.successText + "</div>";
			if (typeof enemyAction.onSuccess !== "undefined" && enemyAction.onSuccess !== null) {
				eval(enemyAction.onSuccess);
			}
			if (enemyAction.attack) {
				GAME.state.health.level -= enemyRoll;
			}
		} else {
			description += "<div class='grey'>" + "You are equal..." + "</div>";
		}

		GAME.refreshFight(description);
	}
}