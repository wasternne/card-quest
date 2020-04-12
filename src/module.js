const MODULE = {
	initialSave: {
		chapter: 1,
		character: {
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
			inventory: {
				"sword-1": 1
			},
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
					text: "Прогневал ли ты Небеса, или с самого начала у них не было на тебя особых планов - но в какой-то момент ты обнаруживаешь себя в захолустном городке, где у тебя нет ни родственников, ни друзей, ни каких-либо перспектив. На этом история бы и закончилась (это нормально)...",
					options: [
						{
							id: "ok",
							text: "Пойти к магистрату просить работы",
							success: "start-2"
						}
					]
				},
				{
					id: "start-2",
					text: "У магистрата всегда найдется дело. Но дойдя до управы, ты обнаруживаешь, что магистрату не до тебя. Почтительно кланяясь через слово, магистрат что-то взволнованно объясняет необычайно высокому человеку в белоснежных одеждах, который терпеливо слушает старика-магистрата с абсолютно безразличным видом.",
					options: [
						{
							id: "ok",
							text: "Подойти поближе",
							success: "start-3"
						}
					]
				},
				{
					id: "start-3",
					text: "Ты приближаешься как раз вовремя, чтобы услышать, как гость прощается. А затем - ты с трудом веришь своим глазам! - из крошечного мешочка на поясе он достает меч...",
					options: [
						{
							id: "ok",
							text: "Культиватор?!",
							success: "start-4"
						}
					]
				},
				{
					id: "start-4",
					text: "За всю оставшуюся жизнь у тебя, возможно, не будет шанса даже еще раз увидеть культиватора своими глазами. Не успев толком обдумать ни слова, ни действия - каждая секунда на счету! - ты падаешь на колени и...",
					options: [
						{
							id: "ok",
							text: "Попроситься в ученики!",
							success: "start-5"
						}
					]
				},
				{
					id: "start-5",
					text: "Безразличие на лице культиватора сменяется удивлением: \"Господин магистрат, это и есть ваш сын?\" Ты замечаешь, что глаза магистрата наливаются красным. \"Не обращайте внимания, господин,\" - магистрат почтительно берет культиватора за локоть и пытается увести его в здание управы. Но культиватор словно не замечает этого. \"Как тебя зовут, юноша?\"",
					options: [
						{
							id: "ok",
							text: "Ответить", // TODO Ввод имени.
							success: "start-6"
						}
					]
				},
				{
					id: "start-6",
					text: "С усмешкой тигра, завидевшего отбившуюся от стада корову, культватор произносит: \"Хорошо. Посмотрим, в ком жажда знаний сильнее - в вашем сыне, уважаемый, или в этом молодом человеке. Кто первый из них отыщет меня в Датонге, станет моим учеником.\" - после чего взмывает в небеса, балансируя на парящем в воздухе мече.",
					options: [
						{
							id: "ok",
							text: "В Датонге?!..",
							success: "start-7"
						}
					]
				},
				{
					id: "start-7",
					text: "Магистрат не произносит ни слова, но бросает на тебя взгляд, не предвещающий ничего хорошего - и быстрым шагом удаляется. Поняв, что со старика станется натравить на тебя стражу, ты бросаешься к своему дому, чтобы схватить самое необходимое - и отправиться в путь. Но что именно ты хочешь взять с собой?",
					options: [
						{
							id: "sword",
							text: "Меч",
							script: "GAME.character.inventory.add('sword-0');",
							success: "start-8"
						},
						{
							id: "gold",
							text: "Мешочек золота",
							script: "GAME.character.state.money += 3;",
							success: "start-8"
						}
					]
				},
				{
					id: "start-8",
					text: "Так и начинается эта история: с захолустного городка, где у тебя нет ни друзей, ни родных, ни работы... Зато есть магистрат, сыну которого ты пересек дорогу, напросившись в ученики культиватора - вместо него самого. Впрочем, это зависит от того, кто из вас первым доберется до Датонга - города на другом конце Поднебесной - и найдет там своего будущего наставника!",
					options: [
						{
							id: "ok",
							text: "В путь!",
							success: "start-9"
						}
					]
				},
				{
					id: "start-9",
					text: "Датонг - крупный город далеко на юго-западе. Добраться туда будет непросто, но если это и есть твой экзамен на готовность стать культиватором - то ты не намерен медлить ни минуты!", // TODO Add some Dao-De-Jing quote?
					options: [
						{
							id: "ok",
							text: "Начать игру", // TODO Прям вот так? "Конец вступления", "Начать игру" и т. п.?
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
			id: "chapter-2-end",
			title: "Победа",
			chapters: [ 2 ],
			steps: [
				{
					id: "start",
					text: "Лишь сейчас ты понимаешь: путь завершен. Этот мир слишком мал. Ты достиг всего, чего в нем можно достичь.",
					options: []
				}
			]
		},
		{
			id: "chapter-1-finish",
			title: "Поглощение ядра",
			chapters: [ 1 ],
			requirement: "GAME.character.inventory.count('monster-core-4') > 0;",
			steps: [
				{
					id: "start",
					text: "Ядро убитого тобой монстра - ровно то, чего тебе не хватало, чтобы начать культивацию!",
					options: [
						{
							id: "start",
							text: "Проглотить ядро...",
							chapterFinish: true,
							script: "GAME.character.inventory.remove('monster-core-4');"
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
							requirement: "GAME.character.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.character.inventory.count('heavenly-fire') < 1",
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
							requirement: "GAME.character.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.character.inventory.count('heavenly-fire') < 1",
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
							requirement: "GAME.character.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.character.inventory.count('heavenly-fire') < 1",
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
			id: "chapter-1-swamp",
			title: "Топи",
			chapters: [ 1 ],
			cooldowns: {
				"locations": 2
			},
			steps: [
				{
					id: "start",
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
							check: "(GAME.character.state.health.level > 1) && (Math.random() > 0.5)",
							success: "dodged",
							failure: "not dodged"
						},
						{
							id: "leave",
							text: "Искать способ выбраться отсюда.",
							script: "GAME.character.state.satiation --;",
							check: "Math.random() > 0.5",
							success: "finish",
							failure: "still swamp"
						}
					]
				},
				{
					id: "still swamp",
					text: "Спустя долгое время ты выбираешься на еще одну тропинку... Или ту же самую?..",
					script: "GAME.character.state.satiation --;",
					options: [
						{
							id: "leave",
							text: "Идти по тропе",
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
							check: "Math.random() > 0.5",
							success: "run away",
							failure: "fight"
						}
					]
				},
				{
					id: "not dodged",
					text: "Наклонившись над озером, чтобы зачерпнуть воды, ты поскальзываешься и падаешь прямо в воду... Навстречу поднимающимся из глубины щупальцам!",
					script: "GAME.character.state.health.level --;",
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
					script: "GAME.character.inventory.add('monster-core-4');",
					options: [
						{
							id: "ok",
							text: "Вознести хвалу духам-хранителям и идти дальше."
						}
					]
				},
				{
					id: "run away",
					text: "В ужасе ты бежишь, не разбирая пути, пока наконец не выбираешься на торную дорогу, уводящую прочь от болот с их чудищами.",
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
	deaths: [
		{
			id: "health",
			title: "Смерть",
			steps: [
				{
					id: "start",
					text: "Твой путь был долог и мучителен. Но всему наступает конец...",
					options: [
						{
							id: "quit",
							death: true,
							text: "Перерождение"
						}
					]
				}
			]
		},
		{
			id: "satiation",
			title: "Смерть",
			steps: [
				{
					id: "start",
					text: "Твой путь был долог и труден. Наступило время наконец отдохнуть...",
					options: [
						{
							id: "quit",
							death: true,
							text: "Перерождение"
						}
					]
				}
			]
		},
		{
			id: "karma",
			title: "Превращение в демона",
			steps: [
				{
					id: "start",
					text: "Твой путь был полон зла. В какой-то момент в тебе не остается ничего человеческого, и...",
					options: [
						{
							id: "quit",
							death: true,
							text: "Нет! Все было совсем не так!"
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
			id: "sword-0",
			name: "rusty sword",
			description: "Меч, доставшийся тебе от отца. Без украшений, дешевый, но надежный и тщательно наточенный.",
			actions: [
				{
					id: "swing",
					attack: true,
					name: "Атака мечом",
					attackText: "Ты вкладываешь все силы в удар мечом...",
					successText: "Ты успешно наносишь рану противнику!",
					cooldown: 0,
					min: 1,
					max: 2
				}
			]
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
					onAttempt: "GAME.character.state.health.level = GAME.character.state.health.max;",
					min: 0,
					max: 0
				}
			]
		}
	]
};