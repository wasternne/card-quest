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
			requirement: "GAME.character.inventory.count('path-to-datong') >= 5;",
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
			title: "Торговец",
			chapters: [ 1 ],
			cooldowns: {
				"npc": 2,
			},
			steps: [
				{
					id: "start",
					text: "Предлагает закупиться зельями.",
					options: [
						{
							id: "buy",
							text: "Взглянуть на товары",
							success: "assortment"
						},
						{
							id: "ignore",
							text: "Попрощаться"
						},
						{
							id: "rob",
							text: "ограбить",
							script: "GAME.character.state.karma -= 3;",
							success: "rob"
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
								attackText: "Торговец кидает в тебя каким-то кувшином!",
								successText: "Кувшин разбивается об твой лоб, и тебя окатывает волна вина!",
								min: 1,
								max: 3
							},
							{
								attack: false,
								attackText: "Торговец зовет на помощь и пытается убежать...",
								successText: "Торговец уворачивается от твоего удара!",
								min: 1,
								max: 2
							}
						]
					},
				},
				{
					id: "victory",
					text: "Торговец падает бездыханным. Как голодный зверь, ты запихиваешь в себя всю его еду и уходишь, прихватив с собой золото торговца и единственный ценный товар - неплохой кинжал.",
					script: "GAME.character.state.satiation.level = GAME.character.state.satiation.max;" +
						"GAME.character.state.money += 3;" +
						"GAME.character.inventory.add('dagger-0');",
					options: [
						{
							id: "buy",
							text: "Идти дальше"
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
					text: "Что есть у торговца:",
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
							id: "dagger",
							text: "Кинжал (3з)",
							requirement: "GAME.character.inventory.count('dagger-0') < 1",
							check: "GAME.tryBuy('dagger-0', 3)",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "start",// TODO Fix the potential bad scenarios of e. g. greeting the trader twice.
							text: "Отказаться",
							success: "start",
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
							failure: "buy-failure-food"
						},
						{
							id: "dagger",
							text: "Кинжал (3з)",
							check: "GAME.tryBuy('dagger-0', 3)",
							requirement: "GAME.character.inventory.count('dagger-0') < 1",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "reject",
							text: "Отказаться",
							success: "start"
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
							failure: "buy-failure-food"
						},
						{
							id: "dagger",
							text: "Кинжал (3з)",
							check: "GAME.tryBuy('dagger-0', 3)",
							requirement: "GAME.character.inventory.count('dagger-0') < 1",
							success: "buy-success",
							failure: "buy-failure"
						},
						{
							id: "reject",
							text: "Отказаться",
							success: "start"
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
					text: "Котик сидит на солнышке и греется.",
					options: [
						{
							id: "imitate",
							text: "Взять пример",
							success: "me-too"
						},
						{
							id: "pet",
							text: "Погладить котика и угостить вкусняшкой",
							success: "get-pet"
						},
						{
							id: "kick",
							text: "Съесть котика",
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
					text: "Лучи солнца пронизывают тебя насквозь. Котик не спешит, котику хорошо, котик - шаг на пути к просветлению. Ты чувствуешь, что стал лучше понимать мир.",
					script: "GAME.character.state.energy.max ++;",
					options: [
						{
							id: "finish",
							text: "Покинуть котика"
						}
					]
				},
				{
					id: "get-pet",
					text: "Ты делишься с котиком частью своей пищи. Котик хочет еще! Теперь он не отстанет от тебя.",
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
						name: "Котик",
						health: { max: 3, level: 3 },
						introText: "Разлегся тут!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Котик бросается в яростную атаку!",
								successText: "Когти котика полосуют твое лицо!",
								min: 1,
								max: 5
							}
						]
					},
				},
				{
					id: "victory",
					text: "Ты пожираешь тушку котика, стараясь не обращать внимание на муки совести.",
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
					text: "Солнце печет.",
					options: [
						{
							id: "ignore",
							text: "Идти дальше",
							success: "ignore"
						},
						{
							id: "sit",
							text: "Присесть на обочину под дерево и отдохнуть",
							success: "sit"
						},
						{
							id: "meditate",
							text: "Медитировать",
							success: "meditate"
						}
					]
				},
				{
					id: "ignore",
					text: "Кажется, ты переоценил свои силы",
					script: "GAME.character.state.health.level --;" +
						"GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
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
							text: "Идти дальше"
						}
					]
				},
				{
					id: "ignore",
					text: "...Солнце клонится к закату. Капли пота стекают по лбу, не давая сосредоточиться, а в желудке урчит все громче. Но, по крайней мере, ты не получил солнечный удар.",
					script: "GAME.character.state.satiation.level --;",// TODO В таких местах стоит добавить сильно больше случайности. В данном случае - зависящей от уровня энергии персонажа?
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
			id: "chapter-1-road",
			title: "Дорога",
			chapters: [ 1 ],
			cooldowns: {
				"location": 2,
			},
			steps: [
				{
					id: "start",
					text: "топ-топ-топ, ничего не происходит, устал",
					options: [
						{
							id: "rest",
							text: "присесть посреди чистого поля, передохнуть, подумать",
							success: "rest"
						},
						{
							id: "go",
							text: "упорно переть вперед, не давая себе расслабляться",
							success: "go"
						}
					]
				},
				{
					id: "rest",
					text: "Вроде и отдохнул, но... Начинается дождь, а ты - в чистом поле. Укрыться негде. Простыл и заболел.",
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
					text: "Упорно идешь ли за ли. Устал, но стал ближе к цели.",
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
					text: "Луна ярко светит.",
					options: [
						{
							id: "go",
							text: "Идти дальше, несмотря на ночь",
							success: "go"
						},
						{
							id: "walk",
							text: "Прогуляться неспеша по окрестностям",
							success: "walk"
						},
						{
							id: "fire",
							text: "Развести костер и спать",
							success: "fire"
						}
					]
				},
				{
					id: "go",
					text: "Топаешь всю ночь напролет напролом. Устал, свернул не туда, лучше бы не ходил.",
					script: "GAME.character.state.satiation.level --;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "walk",
					text: "Красиво. Луна. Садишься и медитируешь на луну - получается! Ночь какая-то особая.",
					script: "GAME.character.state.energy.max ++;",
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
					text: "Убеждает присоединиться к странной вере, угрожает иначе побить.",
					options: [
						{
							id: "kill",
							text: "побить",
							success: "hit"
						},
						{
							id: "bow",
							text: "признать его правоту и поклониться его божеству",
							success: "bow"
						},
						{
							id: "help",
							text: "дать денег",
							requirement: "GAME.character.state.money >= 1;",
							success: "help"
						},
						{
							id: "cast",
							requirement: "",// TODO Check a specific spell availability
							text: "показать чудо (заклинание) и переубедить его в свою пользу",
							success: "cast"
						}
					]
				},
				{
					id: "hit",
					enemy: {
						name: "Миссионер-культист",
						health: { max: 8, level: 8 },
						introText: "Культист возносит молитву Кутулуху!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Культист пытается обмотать тебя щупальцем!",
								successText: "Кончик щупальца проникает тебе в рот!",
								min: 1,
								max: 4
							},
							{
								attack: false,
								attackText: "С неожиданным проворством культист отскакивает назад...",
								successText: "Твоя атака разрушает все на том месте, где... уже нет культиста.",
								min: 1,
								max: 2
							}
						]
					},
				},
				{
					id: "defeat",
					text: "Миссионер приносит тебя в жертву демонам!",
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
					text: "Ты побеждаешь! Что делать с миссионером?",
					options: [
						{
							id: "kill",
							text: "Принести в жертву его же богам",
							success: "kill"
						},
						{
							id: "convince",
							text: "Прочитать проповедь",
							success: "convince"
						}
					]
				},
				{
					id: "kill",
					text: "Цинично приносишь миссионера в жертву его же демонам. Но что-то и с тобой тоже явно не так?",
					script: "GAME.character.state.karma --;", // TODO Give some reward, possibly a spell
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "convince",
					text: "Убеждаешь миссионера, что он неправ.",
					script: "GAME.character.state.karma ++;",
					options: [
						{
							id: "ok",
							text: "Идти дальше"
						}
					]
				},
				{
					id: "bow",
					text: "Признаешь его правоту и поклоняешься его божеству. Чувствуешь, что сделал фигню.",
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
					text: "Признаешь его правоту и даешь денег. Чувствуешь, что сделал полнейшую фигню.",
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
					text: "Показал чудо (прочитал заклинание). Миссионер понял, что был неправ.",
					script: "GAME.character.state.karma ++;",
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
					text: "стражник ловит вора, который кричит, что ничего не крал",
					options: [
						{
							id: "catch",
							text: "поймать",
							success: "catch"
						},
						{
							id: "stop",
							text: "остановить стражника",
							success: "stop"
						},
						{
							id: "ignore",
							text: "Внимательно следить, чтобы тебя самого не обокрали",
							success: "ignore"
						},
						{
							id: "steal",
							text: "втихую спереть что-то",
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
					text: "Пока вы с вором дрались, подбежала стража и накостыляла (только ему, к счастью). Тебя же просто поблагодарили.",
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
					text: "Ты пытаешься 'случайно' преградить путь страже, но это приводит лишь к тому, что ночь ты проводишь в темнице, крепко побитый. Впрочем, тебе там даже кидают лепешку (непонятно из чего) и дают выспаться, а наутро выпускают.",
					script: "GAME.character.state.health.level -= 1;" +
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
					text: "Ты проходишь дальше, не обращая внимания и тщательно следя за собственным кошельком.",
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
					text: "Стражник пытается арестовать.",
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
							text: "Подкупить",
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
								attackText: "Стражник лупит тебя мечом...",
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
					text: "Убит при попытке сопротивления.",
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
					text: "Остаток дня ты проводишь на допросе, а остаток жизни - в тюрьме.",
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
					text: "Вы со стражником договариваетесь, что он тебя просто не заметил и минуту назад вы мирно разминулись.",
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
					text: "идешь по полю, налетает саранча",
					options: [
						{
							id: "help",
							text: "помочь крестьянину отгонять саранчу с поля",
							success: "help"
						},
						{
							id: "ignore",
							text: "не помогать",
							success: "ignore"
						},
						{
							id: "cast",
							text: "использовать заклинание",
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
					text: "Ты избавляешь попрошайку от страданий, нанося ему последний удар.",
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
							check: "tryPay(3);",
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
							check: "tryPay(3);",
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
					script: "GAME.character.state.health.max --;",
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
			id: "chapter-1-merchant",
			title: "Бродячий торговец",
			chapters: [ 1 ],
			requirement: false,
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
			requirement: false,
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