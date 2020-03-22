class Step {
	constructor(data) {
		this.id = data.id;
		this.text = data.text;
		this.script = (typeof data.script === "undefined" || data.script === null) ? null : data.script;
		this.enemy = (typeof data.enemy === "undefined" || data.enemy === null) ? null : new Enemy(data.enemy);

		this.options = {};
		if (typeof data.options !== "undefined" && data.options !== null) {
			data.options.forEach(optionData => this.options[optionData.id] = new Option(optionData));
		}

		if (this.enemy !== null && this.options.length > 0) throw "Enemy and options must not be present simultaneously!";
	}
}