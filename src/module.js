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
				money: 0,
				karma: 0,
				fame: 0
			},
			inventory: {
				"bow-0": 1,
				"dagger-0": 1
			},
			relations: {},
			values: {}
		},
		cooldowns: {
			cards: {
				"chapter-1-finish": 12 // TODO Check if this is OK
			},
			actions: {}
		},
		cardId: "chapter-1-start",
		stepId: "start"
	},
	defaultAction: {
		id: "fist-hit",
		attack: true,
		name: "Удар кулаком",
		attackText: "Ты пытаешься ударить врага...",
		successText: "Противник не успевает защититься!",
		cooldown: 0,
		min: 1,
		max: 2
	},
	cards: [
		{
			id: "chapter-2-start",
			title: "Глава 2",
			chapters: [ 2 ],
			chapterStart: true,
			steps: [
				{
					id: "start",
					text: "Привет! Это автор. Прошу прощения, но вторая глава еще не готова."
				}
			]
		},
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
			id: "chapter-1-merchant",
			title: "Торговец",
			chapters: [ 1 ],
			cooldowns: {
				"npc": 2,
			},
			steps: [
				{
					id: "start",
					text: "Ты бодро шагаешь по дороге на Датонг, когда сзади раздается стук копыт, перекаты колес и чей-то оклик. Обернувшись, ты видишь повозку странствующего торговца.",
					options: [
						{
							id: "buy",
							text: "Взглянуть на товар",
							success: "assortment"
						},
						{
							id: "ignore",
							text: "Пожелать удачи и попрощаться"
						},
						{
							id: "rob",
							text: "Ограбить",
							script: "GAME.character.state.karma -= 3;",
							success: "rob"
						},
						{
							id: "ask",
							requirement: "GAME.character.state.money >= 1;",
							text: "Попросить подвезти (1з)"
						}
					]
				},
				{
					id: "index",
					text: "\"По весне торговля хорошо идет,\" - разводит руками торговец, - \"продал все, что хотел, и вот - возвращаюсь домой почти порожним.\"",
					options: [
						{
							id: "buy",
							text: "Взглянуть на товар",
							success: "assortment"
						},
						{
							id: "ignore",
							text: "Пожелать удачи и попрощаться"
						},
						{
							id: "rob",
							text: "Ограбить",
							script: "GAME.character.state.karma -= 3;",
							success: "rob"
						},
						{
							id: "ask",
							requirement: "GAME.character.state.money >= 1;",
							text: "Попросить подвезти (1з)"
						}
					]
				},
				{
					id: "rob",
					enemy: {
						name: "Торговец",
						health: { max: 5, level: 5 },
						introText: "Зачем платить, если можно взять все даром?",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Торговец кидает в тебя каким-то кувшином...",
								successText: "Кувшин разбивается об твой лоб!",
								min: 1,
								max: 3
							},
							{
								attack: true,
								attackText: "Лошадь торговца брыкается.",
								successText: "Копыто лошади сбивает тебя с ног!",
								min: 1,
								max: 4
							},
							{
								attack: true,
								attackText: "Лошадь торговца пытается тебя укусить...",
								successText: "Зубы лошади впиваются тебе в плечо!",
								min: 1,
								max: 4
							},
							{
								attack: false,
								attackText: "Торговец зовет на помощь и пытается убежать...",
								successText: "Торговец уворачивается от твоего удара!",
								min: 1,
								max: 3
							}
						]
					},
				},
				{
					id: "victory",
					text: "Торговец падает бездыханным. Ты роешься в его вещах, но, кроме денег, находишь только пачку стрел и немного риса.",
					script: "GAME.character.state.satiation.level = GAME.character.state.satiation.max;" +
						"GAME.character.state.money += 3;" +
						"GAME.character.inventory.add('arrow-0', 5);",
					options: [
						{
							id: "buy",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "ask",
					text: "Торговец соглашается подвезти тебя за символическую плату. Какое-то время ты отдыхаешь и наслаждаешься интересной беседой, но к вечеру ваши дороги расходятся.",
					script: "GAME.character.state.money --;" +
						"GAME.satiate(1);",
					options: [
						{
							id: "buy",
							text: "Попрощаться и слезть с повозки"
						}
					]
				},
				{
					id: "defeat",
					text: "'В прошлом я был наемником, охранявшим караваны от таких, как ты,' - презрительно цедит торговец сквозь зубы, вытирая дубинку от твоей крови...",
					options: [
						{
							id: "quit",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "assortment",
					text: "Повозка почти пуста: видимо, все уже распродано...",
					options: [
						{
							id: "rice",
							text: "Рис (1з)",
							requirement: "GAME.character.state.satiation.level < GAME.character.state.satiation.max",
							check: "GAME.tryBuyFood(1, 1)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "arrows",
							text: "5 стрел (3з)",
							check: "GAME.tryBuy('arrow-0', 3, 5)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "start",
							text: "Ничего интересного",
							success: "index",
						}
					]
				},
				{
					id: "buy-success",
					text: "Пожалуйста! Что-нибудь еще?",
					options: [
						{
							id: "rice",
							text: "Рис (1з)",
							requirement: "GAME.character.state.satiation.level < GAME.character.state.satiation.max",
							check: "GAME.tryBuyFood(1, 1)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "arrows",
							text: "5 стрел (3з)",
							check: "GAME.tryBuy('arrow-0', 3, 5)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "reject",
							text: "Отказаться",
							success: "index"
						}
					]
				},
				{
					id: "buy-failure",
					text: "К сожалению, у тебя не хватает денег.",
					options: [
						{
							id: "rice",
							text: "Рис (1з)",
							requirement: "GAME.character.state.satiation.level < GAME.character.state.satiation.max",
							check: "GAME.tryBuyFood(1, 1)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "arrows",
							text: "5 стрел (3з)",
							check: "GAME.tryBuy('arrow-0', 3, 5)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "reject",
							text: "Отказаться",
							success: "index"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-cat",
			title: "Котик",
			chapters: [ 1 ],
			cooldowns: {
				"creature": 2,
			},
			steps: [
				{
					id: "start",
					text: "Проходя через небольшой поселок, ты видишь кота, греющегося на солнышке.",
					options: [
						{
							id: "imitate",
							text: "Тоже посидеть и погреться",
							success: "me-too"
						},
						{
							id: "pet",
							text: "Погладить кота и чем-нибудь угостить",
							success: "get-pet"
						},
						{
							id: "kick",
							text: "Пнуть кота",
							script: "GAME.character.state.karma -= 2;",
							success: "kick"
						},
						{
							id: "ignore",
							text: "Пройти мимо"
						}
					]
				},
				{
					id: "me-too",
					text: "Лучи солнца пронизывают тебя насквозь. Кот не спешит, кот хорошо. Кот спокоен, как Будда. Ты чувствуешь, что тебе есть чему у него поучиться.",
					script: "GAME.character.state.energy.max ++;",
					options: [
						{
							id: "finish",
							text: "Продолжить путь, оставив кота позади"
						}
					]
				},
				{
					id: "get-pet",
					text: "Ты делишься с котом своим обедом, и он упорно выпрашивает добавки. Теперь он от тебя не отстанет.",
					script: "GAME.character.state.satiation.level -= 1;" +
						"GAME.character.state.karma ++;" +
						"GAME.character.inventory.add('pet-cat');",
					options: [
						{
							id: "finish",
							text: "Взять котика с собой"
						}
					]
				},
				{
					id: "kick",
					enemy: {
						name: "Очень злой кот",
						health: { max: 3, level: 3 },
						introText: "Разлегся тут!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Кот бросается в яростную атаку!",
								successText: "Когти полосуют твое лицо!",
								min: 1,
								max: 5
							}
						]
					},
				},
				{
					id: "victory",
					text: "Ты отбрасываешь кота подальше, и он, шипя, уползает зализывать раны. И за что ты его?",
					script: "GAME.satiate(1);",
					options: [
						{
							id: "buy",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "defeat",
					text: "Спустя какое-то время, с трудом отбившись от разъяренного кота, ты перевязываешь раны как можешь, пытаясь остановить сочащуюся кровь...",
					options: [
						{
							id: "quit",
							script: "GAME.heal(1);",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-sun",
			title: "Солнце",
			chapters: [ 1 ],
			cooldowns: {
				"weather": 2,
			},
			steps: [
				{
					id: "start",
					text: "Солнце печет невыносимо. Пот стекает по лбу...",
					options: [
						{
							id: "ignore",
							text: "Заставить себя идти дальше",
							success: "ignore"
						},
						{
							id: "sit",
							text: "Присесть на обочину, под дерево, и отдохнуть",
							success: "sit"
						},
						{
							id: "meditate",
							text: "Попробовать заняться медитацией",
							success: "meditate"
						}
					]
				},
				{
					id: "ignore",
					text: "Примерно через час ты понимаешь, что переоценил свои силы. Голова раскалывается, тошнит, сил идти нет. Ты плюхаешься в тень какого-то куста почти без сознания...",
					script: "GAME.character.state.health.level --;" +
						"GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Переждать жару и ити дальше"
						}
					]
				},
				{
					id: "sit",
					text: "Сидя в тени, ты отдыхаешь и копишь силы, чтобы пойти дальше.",
					script: "GAME.satiate(1);",
					options: [
						{
							id: "ok",
							text: "Дождаться вечера и идти дальше"
						}
					]
				},
				{
					id: "meditate",
					text: "...Солнце клонится к закату. Капли пота капают со лба на нос, не давая сосредоточиться, а в желудке урчит все громче. Но, по крайней мере, ты не получил солнечный удар.",
					script: "GAME.character.state.satiation.level --;",// TODO В таких местах стоит добавить сильно больше случайности. В данном случае - зависящей от уровня энергии персонажа?
					options: [
						{
							id: "ok",
							text: "И то хорошо"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-road",
			title: "Дорога",
			chapters: [ 1 ],
			cooldowns: {
				"location": 2,
			},
			steps: [
				{
					id: "start",
					text: "Дорога пересекает степь, почти не сворачивая. Час за часом ты идешь, никого не встречая...",
					options: [
						{
							id: "rest",
							text: "Присесть и передохнуть",
							success: "rest"
						},
						{
							id: "go",
							text: "Упорно идти вперед, не давая себе расслабляться",
							success: "go"
						}
					]
				},
				{
					id: "rest",
					text: "Вскоре после того, как ты садишься отдохнуть, начинается дождь. Посреди степи укрыться негде, и, кажется, ты немного простываешь...",
					script: "GAME.satiate(1);" +
						"GAME.character.state.health.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "go",
					text: "Не давая себе расслабиться, ты продолжаешь преодолевать ли за ли. Понемногу тебя одолевает усталость, но ты все ближе к цели!",
					script: "GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-moon",
			title: "Луна",
			chapters: [ 1 ],
			cooldowns: {
				"weather": 2,
			},
			steps: [
				{
					id: "start",
					text: "Наступает ночь, и ты останавливаешься на ночлег на краю рощи. На смену солнцу приходит луна - полная, сияющая так ярко, что тебе не спится.",
					options: [
						{
							id: "go",
							text: "Идти дальше, несмотря на ночь.",
							success: "go"
						},
						{
							id: "walk",
							text: "Прогуляться неспеша по окрестностям, а потом спать.",
							success: "walk"
						},
						{
							id: "fire",
							text: "Пытаться уснуть.",
							success: "fire"
						}
					]
				},
				{
					id: "go",
					text: "Всю ночь напролет ты идешь и идешь, а потом понимаешь, что в сумерках свернул не туда, и долго возвращаешься назад.",
					script: "GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше, девять раз проверив направление"
						}
					]
				},
				{
					id: "walk",
					text: "Любуясь на залитый лунным светом пейзаж, ты вдруг ощущаешь в своей душе отголоски понимания; какого-то знания, которое трудно выразить словами, но которое где-то рядом...",
					options: [
						{
							id: "think",
							script: "GAME.character.state.energy.max ++;",
							text: "Сосредоточиться"
						}
					]
				},
				{
					id: "think",
					text: "Ты пытаешься четче сформулировать то, что чувствуешь краем сознания. Но понимание усколькает. Ты чувствуешь: полная луна, ночь, туман - это все ответ; но не можешь найди подходящий вопрос.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "fire",
					text: "Разводишь костер, отдыхаешь. Высыпаешься и залечиваешь раны. Просыпаешься бодрым и здоровым.",
					script: "GAME.satiate(1);" +
						"GAME.character.state.health.level = GAME.character.state.health.max;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-missionary",
			title: "Миссионер",
			chapters: [ 1 ],
			cooldowns: {
				"npc": 2,
			},
			steps: [
				{
					id: "start",
					text: "Встреченный по дороге \"миссионер\" пытается убедить тебя присоединиться к своей вере, угрожая убедить тебя не словом - так силой.",
					options: [
						{
							id: "kill",
							text: "Принять вызов",
							success: "hit"
						},
						{
							id: "bow",
							text: "Признать его правоту и поклониться его божеству",
							success: "bow"
						},
						{
							id: "help",
							text: "Совершить пожертвование (1з)",
							requirement: "GAME.character.state.money >= 1;",
							success: "help"
						},
						{
							id: "cast",
							requirement: "GAME.character.inventory.count('spell-fire') >= 1;",// TODO Check a specific spell availability
							text: "Заявить, что ты сам - пророк и можешь творить чудеса (призвать силы огня)",
							success: "cast"
						}
					]
				},
				{
					id: "hit",
					enemy: {
						name: "Миссионер-культист",
						health: { max: 8, level: 8 },
						introText: "Миссионер хватается за дубину с криком: \"Прими истинную веру или умри!\"",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Миссионер замахивается дубиной...",
								successText: "Мощный удар дубины отбрасывает тебя на пару шагов!",
								min: 1,
								max: 4
							},
							{
								attack: false,
								attackText: "С неожиданным проворством миссионер отскакивает назад...",
								successText: "Ты промахиваешься!",
								min: 1,
								max: 2
							}
						]
					},
				},
				{
					id: "defeat",
					text: "С молитвой на незнакомом тебе языке миссионер приносит тебя в жертву...",
					options: [
						{
							id: "ok",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "victory",
					text: "Похоже, все-таки Небеса на твоей стороне, и миссионер падает в траву.",
					options: [
						{
							id: "kill",
							text: "Цинично принести его в жертву его же богам",
							success: "kill"
						},
						{
							id: "convince",
							text: "Попробовать переубедить его",
							success: "convince"
						}
					]
				},
				{
					id: "kill",
					text: "Покопавшись в вещах миссионера, ты находишь ритуальный кинжал и вонзаешь его миссионеру в сердце, с хохотом призывая его ложных богов принять эту жертву.",
					script: "GAME.character.state.karma -= 2;" +
						"GAME.character.inventory.add('pet-dog');",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "convince",
					text: "Миссионеру приходится признать твою правоту. Ведь, в конце концов, ты убедил его... его же методами.",
					script: "GAME.character.state.karma ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше с чувством выполненного долга"
						}
					]
				},
				{
					id: "bow",
					text: "Ты признаешь правоту миссионера и поклоняешься его божеству - несмотря на то, что что-то в твоей душе протестует.",
					script: "GAME.character.state.karma --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "help",
					text: "Зачем-то ты признаешь правоту миссионера и даже делаешь небольшое пожертвование, хотя и не веришь ни одному слову его проповеди...",
					script: "GAME.character.state.karma --;" +
						"GAME.character.state.money --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "cast",
					text: "Потратив немало сил, ты все же заставляешь энергию циркулировать по меридианам, а затем выпускаешь ее в форме сгустка пламени на ладони. Пораженный миссионер признает твою правоту и отрекается от своей религии!", // TODO Описание процесса каста заклинания уточнить.
					script: "GAME.character.state.karma ++;" +
						"GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-market",
			title: "Рынок",
			chapters: [ 1 ],
			cooldowns: {
				"location": 2,
			},
			steps: [
				{
					id: "start",
					text: "Проходя через центр деревушки, ты видишь стражника, гонящегося за вором, кричащим, что ничего не крал - и как раз пробегающим мимо тебя.",
					options: [
						{
							id: "catch",
							text: "Поймать вора",
							success: "catch"
						},
						{
							id: "stop",
							text: "Остановить стражника",
							success: "stop"
						},
						{
							id: "ignore",
							text: "Внимательно следить, чтобы тебя самого не обокрали",
							success: "ignore"
						},
						{
							id: "steal",
							text: "Втихую украсть что-нибудь под шумок",
							success: "steal"
						}
					]
				},
				{
					id: "catch",
					enemy: {
						name: "Вор",
						health: { max: 4, level: 4 },
						introText: "Ты хватаешь вора за край рубахи и резко дергаешь на себя...",
						success: "thief-victory",
						failure: "thief-defeat",
						actions: [
							{
								attack: true,
								attackText: "Вор пинается...",
								successText: "...нога вора прилетает тебе в лицо!",
								min: 1,
								max: 3
							},
							{
								attack: false,
								attackText: "Вор опять пытается сбежать...",
								successText: "Он бежит! Хватай его!",
								min: 1,
								max: 3
							}
						]
					}
				},
				{
					id: "thief-victory",
					text: "Ты задерживаешь вора и получаешь скромную награду от стражи.",
					script: "GAME.character.state.money ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "thief-defeat",
					text: "Пока вы с вором дрались, подбежала стража и пришла тебе на помощь - а затем утащила вора, поблагодарив тебя на прощание.",
					script: "GAME.character.state.health.level = 1;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "stop",
					text: "Ты пытаешься 'случайно' преградить путь страже, но это приводит лишь к тому, что ночь ты проводишь в темнице, крепко побитый. Впрочем, тебе там даже кидают рисовую лепешку и дают выспаться, а наутро выпускают.",
					script: "GAME.character.state.health.level = 1;" +
						"if (GAME.character.state.money >= 1) GAME.character.state.money --;" +
						"GAME.satiate(1);",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "ignore",
					text: "Ты проходишь дальше, не обращая внимания, но тщательно следя за собственным кошельком.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "steal",
					text: "Пока все заняты воришкой, ты успеваешь утащить чей-то кошелек.",
					script: "GAME.character.state.money ++;" +
						"GAME.character.state.karma --;", // TODO Steal an item. Have a chance to be caught.
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-guard",
			title: "Стражник",
			requirement: "GAME.character.state.karma < 0",
			chapters: [ 1 ],
			cooldowns: {
				"npc": 2,
			},
			steps: [
				{
					id: "start",
					text: "Услышав резкий оклик, ты оборачиваешься и видишь стражника, который заявляет, что как раз вчера преступника с твоими чертами объявили в розыск.",
					options: [
						{
							id: "resist",
							text: "Сопротивляться",
							success: "resist"
						},
						{
							id: "yield",
							text: "Сдаться",
							success: "yield"
						},
						{
							id: "bribe",
							text: "Подкупить (1з)",
							requirement: "GAME.character.state.money >= 1",
							success: "bribe"
						}
					]
				},
				{
					id: "resist",
					enemy: {
						name: "Стражник",
						health: { max: 7, level: 7 },
						introText: "Оглядевшись и убедившись, что свидетелей нет, ты атакуешь...",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Стражник замахивается мечом...",
								successText: "А-а-а, больно!",
								min: 1,
								max: 3
							},
							{
								attack: false,
								attackText: "Стражник грамотно парирует каждый твой удар...",
								successText: "Защиту стражника на удивление трудно пробить.",
								min: 1,
								max: 4
							}
						]
					}
				},
				{
					id: "victory",
					text: "Присев на корточки возле поверженного стражника, ты объясняешь ему, что он обознался - хотя и нет уверенности, что он тебя слышит.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "defeat",
					text: "\"Убит при попытке сопротивления.\" - вот и все, что стража укажет в отчете.",
					options: [
						{
							id: "ok",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "yield",
					text: "Остаток дня ты проводишь на допросе... А остаток жизни - в тюрьме.",
					script: "GAME.character.state.karma += 1;",
					options: [
						{
							id: "ok",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "bribe",
					text: "Немного поторговавшись, вы со стражником договариваетесь: минуту назад вы мирно разминулись, и он не обратил на тебя никакого внимания.",
					script: "GAME.character.state.money --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-locust",
			title: "Саранча",
			chapters: [ 1 ],
			cooldowns: {
				"calamity": 2,
			},
			steps: [
				{
					id: "start",
					text: "Заночевав на краю поля, ты просыпаешься ранним утром от того, что по тебе что-то ползает. Резко подскочив, ты видишь полчища саранчи, пожирающие все вокруг, и крестьянина, тщетно пытающегося отогнать саранчу с поля.",
					options: [
						{
							id: "help",
							text: "Попытаться помочь крестьянину",
							success: "help"
						},
						{
							id: "ignore",
							text: "Уйти своей дорогой",
							success: "ignore"
						},
						{
							id: "cast",
							requirement: "GAME.character.inventory.count('spell-fire') >= 1;",
							text: "Выпустить ",
							success: "cast"
						}
					]
				},
				{
					id: "help",
					text: "До вечера вы бегаете и отгоняете саранчу с грядок... Саранча не против - она просто переходит к соседу. Крестьянин благодарен, но удивлен, и отблагодарить ничем не может.",
					// TODO Можно ли саранчу ловить и есть?
					script: "GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "ignore",
					text: "Ловить саранчу - затея безнадежная. Отгонять - тоже. Ты просто идешь мимо.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "cast",
					text: "Ты кастуешь какое-то заклинание ветра, и саранчу сдувает. Благодарный (и шокированный) крестьянин уговаривает тебя остаться на обед.",
					script: "GAME.satiate(1);",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-beggar",
			title: "Попрошайка",
			chapters: [ 1 ],
			cooldowns: {
				"npc": 2,
			},
			steps: [
				{
					id: "start",
					text: "Просит денег.",
					options: [
						{
							id: "help",
							text: "Помочь",
							requirement: "GAME.character.state.money >= 1",
							success: "help"
						},
						{
							id: "ignore",
							text: "не помогать",
							success: "ignore"
						},
						{
							id: "hit",
							text: "побить",
							script: "GAME.character.state.karma -= 2;",
							success: "hit"
						}
					]
				},
				{
					id: "help",
					text: "Попрошайка очень благодарен.",
					script: "GAME.character.state.karma ++;" +
						"GAME.character.state.money --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "ignore",
					text: "Попрошайка еще долго плетется за тобой, но твоя воля сильна.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "victory",
					text: "Ты добиваешь попрошайку, нанося ему последний удар.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "defeat",
					text: "Попрошайка обшаривает твои карманы. А потом, заметив, что ты еще дышишь, добивает тебя.",
					options: [
						{
							id: "ok",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "hit",
					enemy: {
						name: "Попрошайка",
						health: { max: 3, level: 3 },
						introText: "Ты решаешь избавить беднягу от голода и страданий.",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Попрошайка лупит тебя клюкой...",
								successText: "Клюка удачно достигает цели!",
								min: 1,
								max: 2
							},
							{
								attack: false,
								attackText: "С воплями попрошайка пускается наутек...",
								successText: "А он быстро бегает.",
								min: 1,
								max: 3
							}
						]
					}
				}
			]
		},
		{
			id: "chapter-1-summer",
			title: "Лето",
			chapters: [ 1 ],
			cooldowns: {
				"season": 2,
			},
			steps: [
				{
					id: "start",
					text: "Лето пришло.",
					options: [
						{
							id: "day",
							text: "Идти днем, наслаждаясь светом",
							success: "day"
						},
						{
							id: "night",
							text: "Подождать ночной прохлады",
							success: "night"
						}
					]
				},
				{
					id: "day",
					text: "Все-таки полезнее днем ходить, а ночью спать.",
					script: "GAME.character.state.health.max++;" +
						"GAME.character.state.health.level++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "night",
					text: "Ночью передвигаться проще, т. к. не мешает жара.",
					script: "GAME.character.state.satiation.max++;" +
						"GAME.character.state.satiation.level++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-tavern",
			title: "Таверна",
			chapters: [ 1 ],
			cooldowns: {
				"location": 2,
			},
			steps: [
				{
					id: "start",
					text: "таверна и таверна",
					options: [
						{
							id: "dice",
							text: "сыграть в кости",
							check: "Math.random() > 0.5",
							failure: "dice-failure",
							success: "dice-success"
						},
						{
							id: "stay",
							text: "остановиться на ночь (3з)",
							check: "GAME.tryPay(3);",
							success: "stay",
							failure: "failure"
						}
					]
				},
				{
					id: "failure",
					text: "У тебя недостаточно денег.",
					options: [
						{
							id: "dice",
							text: "сыграть в кости",
							check: "Math.random() > 0.5",
							failure: "dice-failure",
							success: "dice-success"
						},
						{
							id: "stay",
							text: "остановиться на ночь (3з)",
							check: "GAME.tryPay(3);",
							success: "stay",
							failure: "failure"
						}
					]
				},
				{
					id: "dice-success",
					text: "Победа! Расстроенный соперник все же отдает тебе твой выигрыш, но больше играть сегодня не собирается.",
					script: "GAME.character.state.money ++;",
					options: [
						{
							id: "ok",
							text: "Уйти, пока не побили"
						},
						{
							id: "stay",
							text: "остановиться на ночь (3з)",
							check: "GAME.tryPay(3);",
							success: "stay",
							failure: "failure"
						}
					]
				},
				{
					id: "dice-failure",
					text: "Ты проигрываешь, и с тебя требуют 1з.",
					script: "GAME.character.state.money --;",
					options: [
						{
							id: "pay",
							requirement: "GAME.character.state.money >= 1",
							script: "GAME.character.state.money --;",
							text: "Заплатить 1з и уйти"
						},
						{
							id: "stay",
							text: "Заплатить (1з), а потом остановиться на ночь (3з)",
							requirement: "GAME.character.state.money >= 4",
							script: "GAME.character.state.money -= 4;",
							success: "stay",
						},
						{
							id: "ok",
							text: "Отказаться платить",
							success: "fight"
						}
					]
				},
				{
					id: "fight",
					enemy: {
						name: "Игрок",
						health: { max: 10, level: 10 },
						introText: "Гигантский спрут вылезает из болота!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "В тебя летит бутылка!",
								successText: "Бутылка разбивается об твой лоб!",
								min: 1,
								max: 4
							},
							{
								attack: false,
								attackText: "Соперник замахивается...",
								successText: "...кажется, тебе что-то сломали.",
								min: 1,
								max: 2
							}
						]
					},

				},
				{
					id: "victory",
					text: "Ты уходишь, не заплатив.",
					script: "GAME.character.state.karma --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "defeat",
					text: "Изверги убеждаются в том, что тебе в самом деле нечем платить. Поэтому ты платишь здоровьем.",
					script: "GAME.character.state.money = 0;" +
						"GAME.character.state.health.level = 1;" +
						"GAME.character.state.health.max --;",
					options: [
						{
							id: "ok",
							text: "Ковылять дальше"
						}
					]
				},
				{
					id: "stay",
					text: "Ты останавливаешься на ночь. Хорошо высыпаешься, да и кормят неплохо. Когда просыпаешься, игроков тут уже нет.",
					script: "GAME.character.state.health.level = GAME.character.state.health.max;" +
						"GAME.character.state.satiation.level = GAME.character.state.satiation.max;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-drought",
			title: "Засуха",
			chapters: [ 1 ],
			cooldowns: {
				"calamity": 2,
			},
			steps: [
				{
					id: "start",
					text: "жарко, пить хочется, колодец почти пересох, бандит допивает воду и никому не дает (только за деньги)",
					options: [
						{
							id: "water",
							text: "отобрать воду",
							success: "water"
						},
						{
							id: "patience",
							text: "перетерпеть",
							success: "patience"
						},
						{
							id: "pay",
							text: "купить воды",
							requirement: "GAME.character.state.money >= 1",
							success: "pay"
						},
						{
							id: "cast",
							requirement: true, // TODO: Check the spell's availability
							text: "заклинание дождя",
							success: "cast"
						}
					]
				},
				{
					id: "water",
					script: "GAME.character.state.karma ++;", // TODO Add possibility to hijack his business and earn a bit?
					enemy: {
						name: "Разбойник",
						health: { max: 9, level: 9 },
						introText: "Да начнется битва за воду!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Разбойник кидает в тебя камнем!",
								successText: "Камень прилетает прямо в лоб!",
								min: 1,
								max: 3
							},
							{
								attack: false,
								attackText: "Разбойник пытается увернуться...",
								successText: "Ты промахиваешься.",
								min: 1,
								max: 3
							}
						]
					},
				},
				{
					id: "victory",
					text: "Ты обыскиваешь разбойника и забираешь все его нечестно заработанные деньги.",
					script: "GAME.character.state.money ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "defeat",
					text: "Разбойник спокойно перерезает тебе гло...",
					options: [
						{
							id: "ok",
							death: true,
							text: "Перерождение"
						}
					]
				},
				{
					id: "pay",
					text: "О да-а! Вода-а!",
					script: "GAME.satiate(1);" +
						"GAME.character.state.money --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "patience",
					text: "Ты решаешь, что проживешь какое-то время и без воды.",
					script: "GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "cast",
					text: "Ты хорошо потрудился и устал, но таки вызвал ливень. Колодец снова полон!",
					script: "GAME.character.state.satiation.level --;" +
						"GAME.character.state.karma ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-dog",
			title: "Собака",
			chapters: [ 1 ],
			cooldowns: {
				"creature": 2,
			},
			steps: [
				{
					id: "start",
					text: "Собака валяется на земле, перегородив дорогу.",
					options: [
						{
							id: "ignore",
							text: "Пройти мимо",
							success: "ignore"
						},
						{
							id: "sit",
							text: "Сесть рядом и поговорить",
							success: "sit"
						},
						{
							id: "pet",
							text: "Погладить",
							success: "pet"
						},
						{
							id: "feed",
							text: "Кинуть еды",
							success: "feed"
						}
					]
				},
				{
					id: "ignore",
					text: "Ты осторожно проходишь мимо...", // TODO Add some spice and tension! Or some comic dialog with the dog.
					options: [
						{
							id: "ignore",
							text: "Пойти дальше",
						}
					]
				},
				{
					id: "victory",
					text: "Ты отогнал собаку.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "defeat",
					text: "Собака вцепляется тебе в глотку...",
					options: [
						{
							id: "ok",
							death: true,
							text: "Идти дальше"
						}
					]
				},
				{
					id: "sit",
					text: "Ты присаживаешься рядом и начинаешь разговор. Собака в шоке. Ты тщательно изучаешь ее реакции на твои тон, слова и жесты.",
					script: "GAME.character.state.energy.max ++;",
					options: [
						{
							id: "ok",
							text: "Отстать от бедного животного и идти дальше."
						}
					]
				},
				{
					id: "pet",
					enemy: {
						name: "Собака",
						health: { max: 4, level: 3 },
						introText: "Как только ты протягиваешь руку, собака кидается на тебя с лаем! (а чего ты ожидал?)",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Собака кидается на тебя с рычанием!!",
								successText: "Ай-й!",
								min: 1,
								max: 3
							}
						]
					}
				},
				{
					id: "feed",
					text: "Ты кормишь собаку, даже зная, что тебе самому может вскоре не хватить еды. Собака ценит твою доброту и присоединяется!",
					script: "GAME.character.state.satiation.level --;" +
						"GAME.character.state.karma ++;" +
						"GAME.character.state.satiation.max --;" +// Yes, it's constant effect!
						"GAME.character.inventory.add('pet-dog');",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-wind",
			title: "Ветер",
			chapters: [ 1 ],
			cooldowns: {
				"weather": 2,
			},
			steps: [
				{
					id: "start",
					text: "Поднимается сильный ветер и срывает с тебя накидку, унося к реке.",
					options: [
						{
							id: "catch",
							text: "Догнать",
							success: "catch"
						},
						{
							id: "cast-wind",
							text: "Приказать ветру развернуться",
							requirement: true, // TODO
							success: "cast-wind"
						},
						{
							id: "ignore",
							text: "Подставить лицо ветру и насладиться свежестью, отпустив накидку",
							success: "ignore"
						}
					]
				},
				{
					id: "catch",
					text: "Ты ловишь накидку уже стоя по колено в воде. Замерз, устал, но хоть поймал.",
					script: "GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "cast-wind",
					text: "Успешно.",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "ignore",
					text: "Поэтично, но ты простыл (а чего ты хотел?). Ап-чхи! И вообще теперь все время мерзнешь. Ты еще проклянешь этот момент помутнения сознания.",
					script: "GAME.character.state.health.max --;" +
						"GAME.character.state.health.level = Math.min(GAME.character.state.health.level, GAME.character.state.health.max);",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-fire",
			title: "Пожар",
			chapters: [ 1 ],
			cooldowns: {
				"calamity": 2,
			},
			steps: [
				{
					id: "start",
					text: "горит поместье",
					options: [
						{
							id: "cast-wind",
							text: "использовать заклинание ветра",
							success: "cast-wind"
						},
						{
							id: "cast-rain",
							text: "использовать заклинание дождя",
							success: "cast-rain"
						},
						{
							id: "help",
							text: "помочь тушить",
							success: "help"
						},
						{
							id: "marauder",
							text: "украсть из соседнего дома мешок риса",
							success: "marauder"
						}
					]
				},
				{
					id: "cast-wind",
					text: "Ты пытаешься задуть огонь, но он только разгорается еще сильнее!",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "cast-rain",
					text: "Ты вызываешь дождь.",
					script: "GAME.character.state.karma ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "help",
					text: "Ты помогаешь как можешь, и очень устаешь - но доволен собой.",
					script: "GAME.character.state.satiation.level --;" +
						"GAME.character.state.karma ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "marauder",
					text: "Пока жители тушат пожар, ты утаскиваешь из соседнего дома мешок риса.",
					script: "GAME.satiate(1);" +
						"GAME.character.state.karma --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				}
			]
		},
		{
			id: "chapter-1-finish",
			title: "Нашел!",
			chapters: [ 1 ],
			cooldowns: {
				"chapter-1-finish": 1
			},
			steps: [
				{
					id: "start",
					text: "Ты нашел город и культиватора!",
					options: [
						{
							id: "start",
							text: "Поприветствовать и напомнить про обещание",
							chapterFinish: true
						}
					]
				}
			]
		},
		{
			id: "death-health",
			title: "Смерть",
			requirement: "GAME.character.state.health.level <= 0",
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
			id: "death-satiation",
			title: "Смерть",
			requirement: "GAME.character.state.satiation.level <= 0",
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
			id: "death-karma",
			requirement: "GAME.character.state.karma <= Game.MIN_KARMA",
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
	deaths: {
		"health": "death-health",
		"satiation": "death-satiation",
		"karma": "death-karma",
	},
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
			id: "dagger-0",
			name: "rusty dagger",
			description: "Кинжал. Как оружие - стоит найти что-то получше. Но можно кинуть во врага перед боем.",
			actions: [
				{
					id: "dagger-throw",
					attack: true,
					name: "Кинуть кинжал",
					attackText: "Ты швыряешь кинжал во врага...",
					successText: "Отличный бросок!",
					cooldown: 1,
					min: 1,
					max: 4
				}
			]
		},
		{
			id: "arrow-0",
			name: "Обычная стрела",
			description: "Бронзовый ромбовидный наконечник. Бамбуковое древко. Оперение - из гусиного пера, водостойкое.",
			actions: [
				{
					id: "arrow-shoot",
					attack: true,
					consume: true,
					name: "Выстрелить",
					attackText: "Ты стреляешь во врага...",
					successText: "Стрела попадает точно в цель!",
					min: 2,
					max: 3
				}
			]
		},
		{
			id: "bow-0",
			name: "Охотничий лук",
			description: "Обычный лук из дерева, сухожилий и роговых накладок. Небольшой, что позволяет использовать его для верховой стрельбы."
		},
		{
			id: "pet-cat",
			name: "Вредный котик",
			description: "Очень вредный, шипучий и кусачий котик.",
			actions: [
				{
					id: "cat-throw",
					attack: true,
					name: "Кинуть котика",
					attackText: "Ты кидаешь котика во врага...",
					successText: "Котик вцепляется когтями во врага! (но тебе очень стыдно)",
					cooldown: 1,
					min: 1,
					max: 5,
					onSuccess: "GAME.character.state.karma -= 1;"
				}
			]
		},
		{
			id: "pet-dog",
			name: "Пес",
			description: "Осторожно: злая собака!",
			actions: [
				{
					id: "dog-attack",
					attack: true,
					name: "Спустить пса",
					attackText: "Ты отпускаешь веревку...",
					successText: "Пес кидается на врага!",
					cooldown: 1,
					min: 1,
					max: 5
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