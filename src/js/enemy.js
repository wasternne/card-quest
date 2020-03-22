class Enemy {
	constructor(data) {
		this.name = data.name;
		this.health = data.health;
		this.introText = data.introText;
		this.success = data.success;
		this.failure = data.failure;
		this.actions = [];
		if (typeof data.actions !== "undefined" && data.actions !== null) {
			this.actions = data.actions.map(actionData => new Action(actionData));
		}
	}
}