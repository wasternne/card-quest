class Player {
	// TODO Not "player", but "character"!
	constructor(save) {
		this.state = {
			health: {
				max: save.player.state.health.max,
				level: save.player.state.health.level
			},
			energy: {
				max: save.player.state.energy.max,
				level: save.player.state.energy.level
			},
			satiation: {
				max: save.player.state.satiation.max,
				level: save.player.state.satiation.level
			},
			money: save.player.state.money,
			karma: save.player.state.karma,
			fame: save.player.state.fame
		};
		this.inventory = new Inventory();
		for (let itemId in save.player.inventory) {
			if (!save.player.inventory.hasOwnProperty(itemId)) continue;
			this.inventory.add(itemId, save.player.inventory[itemId]);
		}
		this.relations = {};
		for (let relationKey in save.player.relations) {
			if (!save.player.relations.hasOwnProperty(relationKey)) continue;
			this.relations[relationKey] = save.player.relations[relationKey];
		}
		this.values = {};
		for (let valueKey in save.player.values) {
			if (!save.player.values.hasOwnProperty(valueKey)) continue;
			this.values[valueKey] = save.player.values[valueKey];
		}
	}

	saveObject() {
		const save = {
			state: {
				health: {
					max: this.state.health.max,
					level: this.state.health.level
				},
				energy: {
					max: this.state.energy.max,
					level: this.state.energy.level
				},
				satiation: {
					max: this.state.satiation.max,
					level: this.state.satiation.level
				},
				money: this.state.money,
				karma: this.state.karma,
				fame: this.state.fame
			},
			inventory: this.inventory.saveObject(),
			relations: {},
			value: {}
		};
		for (let relationKey in this.relations) {
			if (!this.relations.hasOwnProperty(relationKey)) continue;
			save.player.relations[relationKey] = this.relations[relationKey];
		}
		this.values = {};
		for (let valueKey in this.values) {
			if (!this.values.hasOwnProperty(valueKey)) continue;
			save.player.values[valueKey] = this.values[valueKey];
		}
		return save;
	}
}