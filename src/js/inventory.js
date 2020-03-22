class Inventory {
	constructor() {
		this.items = [
			{
				id: "monster-core-4",
				name: "monster core (4th grade)"
			},
			{
				id: "sword-1",
				name: "wooden sword",
				actions: [
					{
						id: "feint",
						attack: true,
						name: "Финт (меч)",
						attackText: "Ты демонстративно замахиваешься, но в последний момент меняешь направление удара!",
						successText: "Обманув врага, ты успешно обходишь его защиту!",
						cooldown: 1,
						min: 1,
						max: 3
					},
					{
						id: "soar",
						attack: false,
						name: "Парение (меч)",
						attackText: "Запрыгнув на меч, ты пытаешься взлететь, ускользнув от вражеских атак...",
						successText: "На несколько секунд ты воспаряешь над полем боя, ускользая от вражеских атак!",
						cooldown: 0,
						min: 2,
						max: 2
					}
				]
			},
			{
				id: "fire",
				name: "Heavenly Fire",
				actions: [
					{
						id: "heavenly-fire",
						attack: true,
						name: "Огненный Дождь (заклинание)",
						energy: 3,
						attackText: "Мысленно ты взываешь к Небесам о помощи...",
						successText: "Поток яростного пламени низвергается на землю, обжигая твоего врага!",
						cooldown: 0,
						min: 2,
						max: 5
					}
				]
			},
			{
				id: "fire",
				name: "Berserk Pill",
				count: 3,
				actions: [
					{
						id: "pill-berserk",
						attack: false,
						consume: true,
						name: "Берсерк (пилююля)",
						attackText: "Ты спешно проглатываешь пилюлю...",
						successText: "Ты не должен видеть это сообщение!", // TODO Some items are not supposed to be successful. Support undefined successText.
						onAttempt: "GAME.state.health.level = GAME.state.health.max;",
						min: 0,
						max: 0
					}
				]
			}
		];
	}

	removeItem(item, count) {
		// TODO Make inventory an object instead of array.
		let i = this.items.indexOf(item);
		if (i < 0) {
			console.error("Item not found: " + item.id);
			return;
		}
		if (this.items[i].count <= 0) {
			console.error("Item count <= 0: " + item.id);
		}
		this.items[i].count --;
		if (this.items[i].count === 0) {
			this.items.splice(i, 1);
		}
	};
}