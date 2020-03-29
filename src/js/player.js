class Player {
	constructor(save = null) {
		this.state = {
			health: {
				max: save !== null ? save.state.health.max : 10,
				level: save !== null ? save.state.health.level : 10
			},
			energy: {
				max: save !== null ? save.state.energy.max : 10,
				level: save !== null ? save.state.energy.level : 10
			},
			satiation: {
				max: save !== null ? save.state.satiation.max : 10,
				level: save !== null ? save.state.satiation.level : 10
			},
			money: save !== null ? save.state.money : 5,
			karma: save !== null ? save.state.karma : 0,
			fame: save !== null ? save.state.fame : 0
		};
		this.inventory = save !== null ? save.inventory.slice() : new Inventory(); // TODO Check this works.
		this.relations = save !== null ? save.relations.slice() : {};
		this.values = save !== null ? save.values.slice() : {};
	}
}