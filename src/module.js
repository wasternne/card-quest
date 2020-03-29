const MODULE = {
	initialSave: {
		chapter: 1,
		player: {
			state: {
				health: {
					max: 10,
					level: 10
				},
				energy: {
					max: 10,
					level: 10
				},
				satiation: {
					max: 10,
					level: 10
				},
				money: 5,
				karma: 0,
				fame: 0
			},
			inventory: {},
			relations: {},
			values: {}
		},
		cooldowns: {
			cards: {},
			actions: {}
		},
		cardId: "chapter-1-start",
		stepId: "start"
	},
	cards: [
		{
			id: "chapter-1-start",
			title: "Начало пути",
			chapters: [ 1 ],
			chapterStart: true,
			steps: [
				{
					id: "start",
					text: "В какой-то момент ты понимаешь, что тебя ничто не держит в привычном тебе мире. Ты просто открываешь дверь...",
					options: [
						{
							id: "start",
							text: "Сделать шаг"
						}
					]
				}
			]
		},
		{
			id: "chapter-2-start",
			title: "Глава 2",
			chapters: [ 2 ],
			chapterStart: true,
			steps: [
				{
					id: "start",
					text: "Много дней ты проводишь в непрерывной медитации, переваривая ядро монстра. Но наконец настает время продолжить путь!",
					options: [
						{
							id: "start",
							text: "Встать"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-finish",
			title: "Поглощение ядра",
			chapters: [ 1 ],
			requirement: "GAME.player.inventory.count('monster-core-4') > 0;",
			steps: [
				{
					id: "start",
					text: "Ядро убитого тобой монстра - ровно то, чего тебе не хватало, чтобы начать культивацию!",
					options: [
						{
							id: "start",
							text: "Проглотить ядро...",
							chapterFinish: true,
							script: "GAME.player.inventory.removeItem('monster-core-4', 1);"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-merchant",
			title: "Бродячий торговец",
			chapters: [ 1 ],
			cooldowns: {
				"npc": 2
			},
			steps: [
				{
					id: "start",
					text: "По дороге навстречу тебе пара яков тащит повозку торговца. Идущий рядом владелец окликает тебя, предлагая взглянуть на товар.",
					options: [
						{
							id: "pill",
							text: "Пилюля (1з)",
							requirement: "GAME.player.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.player.inventory.count('heavenly-fire') < 1",
							check: "GAME.tryBuy('heavenly-fire', 3);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "quit",
							text: "Вежливо отказаться"
						}
					]
				},
				{
					id: "bought",
					text: "Что-нибудь еще?..",
					options: [
						{
							id: "pill",
							text: "Пилюля (1з)",
							requirement: "GAME.player.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.player.inventory.count('heavenly-fire') < 1",
							check: "GAME.tryBuy('heavenly-fire', 3);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "quit",
							text: "Вежливо отказаться"
						}
					]
				},
				{
					id: "not-enough",
					text: "Но у тебя не хватает денег! Что-нибудь другое, возможно?",
					options: [
						{
							id: "pill",
							text: "Пилюля (1з)",
							requirement: "GAME.player.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.player.inventory.count('heavenly-fire') < 1",
							check: "GAME.tryBuy('heavenly-fire', 3);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "quit",
							text: "Вежливо отказаться"
						}
					]
				}
			]
		},
		{
			// TODO Change the name.
			id: "chapter-1-swamp",
			title: "Топи",
			chapters: [ 1 ],
			cooldowns: {
				"locations": 2
			},
			steps: [
				{
					id: "start",
					// TODO Swamps do not look like this. Go to swamp, walk a bit and return with a better description.
					text: "Земля постепенно становится все более заболоченной. Траву местами сменяет мох, и все чаще дорогу преграждают ручейки и озерца.",
					options: [
						{
							id: "ok",
							text: "Ну и что? Мне не привыкать ходить по болотам. Люблю их!",
							success: "swamp"
						},
						{
							id: "leave",
							text: "Кошмар какой! Срочно выбираться отсюда.",
							// TODO Add skill check: orientation in wilds. And add skill check UI.
							check: "Math.random() > 0.5",
							success: "finish",
							failure: "swamp"
						}
					]
				},
				{
					id: "finish",
					text: "После недолгих поисков ты находишь тропинку, постепенно превращающуюся в торную дорогу, огибающую трясины и озера стороной.",
					options: [
						{
							id: "ok",
							text: "Вознести хвалу духам-хранителям и идти дальше."
						}
					]
				},
				{
					id: "swamp",
					text: "Петляя и теряясь в зарослях рогоза, тропа в конце концов приводит тебя к озеру и... уходит под воду.",
					options: [
						{
							id: "ok",
							text: "Напиться воды.",
							// TODO Add skill check: dodge. And add skill check UI.
							check: "Math.random() > 0.5",
							success: "dodged",
							failure: "not dodged"
						},
						{
							id: "leave",
							text: "Искать способ выбраться отсюда.",
							script: "GAME.player.state.satiation --;",
							// TODO Add skill check: orientation in wilds. And add skill check UI.
							check: "Math.random() > 0.5",
							success: "finish",
							failure: "still swamp"
						}
					]
				},
				{
					id: "still swamp",
					text: "Спустя долгое время ты выбираешься на еще одну тропинку... Или ту же самую?..",
					script: "GAME.player.state.satiation --;",
					options: [
						{
							id: "leave",
							text: "Идти по тропе",
							// TODO Add skill check: orientation in wilds. And add skill check UI.
							check: "Math.random() > 0.5",
							success: "finish",
							failure: "swamp"
						}
					]
				},
				{
					id: "dodged",
					text: "Наклонившись над озером, чтобы зачерпнуть воды, ты вовремя замечаешь, как со дна поднимаются пузыри - и вовремя отскакиваешь назад!",
					options: [
						{
							id: "ok",
							text: "Бой",
							success: "fight"
						},
						{
							id: "leave",
							text: "Попытаться сбежать",
							// TODO Add skill check: escape. And add skill check UI.
							check: "Math.random() > 0.5",
							success: "run away",
							failure: "fight"
						}
					]
				},
				{
					id: "not dodged",
					text: "Наклонившись над озером, чтобы зачерпнуть воды, ты поскальзываешься и падаешь прямо в воду... Навстречу поднимающимся из глубины щупальцам!",
					script: "GAME.player.state.health.level --;", // TODO Should be possible to die here.
					options: [
						{
							id: "ok",
							text: "Бой",
							success: "fight"
						}
					]
				},
				{
					id: "fight",
					enemy: {
						// TODO Fight!
						name: "Болотный спрут",
						health: { max: 10, level: 10 },
						introText: "Гигантский спрут вылезает из болота!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Спрут пытается обмотать тебя щупальцем!",
								successText: "Кончик щупальца проникает тебе в рот!",
								min: 1,
								max: 4
							},
							{
								attack: false,
								attackText: "С неожиданным проворством спрут отползает обратно в болото...",
								successText: "Твоя атака разрушает все на том месте, где... уже нет спрута.",
								min: 1,
								max: 2
							}
						]
					},
				},
				{
					id: "defeat",
					text: "Ты бессильно трепыхаешься, с ужасом наблюдая щупальце, копающееся в твоих кишках...",
					options: [
						{
							id: "quit",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "victory",
					text: "Вспоров монстру брюхо, ты извлекаешь из его внутренностей ядро - и отправляешься дальше в путь.",
					script: "GAME.player.inventory.add('monster-core-4');",
					options: [
						{
							id: "ok",
							text: "Вознести хвалу духам-хранителям и идти дальше."
						}
					]
				},
				{
					id: "run away",
					text: "В ужасе ты бежишь, не разбирая пути, пока наконец не выбираешься на торную дорогу, уводящую прочь от болот с их ужасами.",
					options: [
						{
							id: "ok",
							text: "Вознести хвалу духам-хранителям и идти дальше."
						}
					]
				}
			]
		}
	],
	items: [
		{
			id: "monster-core-4",
			name: "monster core (4th grade)"
		},
		{
			id: "sword-1",
			name: "wooden sword",
			description: "Простейщий тренировочный меч, сделанный из ствола молодого клена.",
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
			id: "heavenly-fire",
			name: "Heavenly Fire",
			description: "Заклинание, призывающее град из метеоров, испепеляющий все вокруг в радиусе многих ли.",
			actions: [
				{
					id: "heavenly-fire-action",
					attack: true,
					name: "Огненный Дождь",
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
			id: "pill-berserk",
			name: "Berserk Pill",
			description: "Пилюля, мгновенно восстанавливающая здоровье того, кто ее проглотит.",
			actions: [
				{
					id: "pill-berserk-action",
					attack: false,
					consume: true,
					name: "Берсерк (пилююля)",
					attackText: "Ты спешно проглатываешь пилюлю...",
					successText: "Ты не должен видеть это сообщение!", // TODO Some items are not supposed to be successful. Support undefined successText.
					onAttempt: "GAME.player.state.health.level = GAME.player.state.health.max;",
					min: 0,
					max: 0
				}
			]
		}
	]
};