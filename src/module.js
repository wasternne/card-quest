const MODULE = {
	cards: [
		/*		{
					title: "Bad start",
					steps: {
						"start": {
							text: "Let's begin. Just die already, OK?",
							options: {
								"well": {
									requirement: "Math.random() < 0.2",
									text: "Высокие шансы.",
									check: "Math.random() > 0.2",
									success: "good",
									failure: "bad"
								},
								"so-so": {
									text: "Низкие шансы.",
									check: "Math.random() > 0.8",
									success: "good",
									failure: "bad"
								}
							}
						},
						"bad": {
							text: "Окай. Ты не смог, -1 к здоровью",
							script: "GAME.state.health --;",
							options: {
								"finish": {
									text: "Finish"
								}
							}
						},
						"good": {
							text: "Ух ты. Успех. Грац, чо.",
							options: {
								"finish": {
									text: "Finish"
								}
							}
						}
					}
				},
				{
					title: "Год Крысы",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Крысы!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Быка",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Быка!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Тигра",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Тигра!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Кролика",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Кролика!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Дракона",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Дракона!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Змеи",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Змеи!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Лошади",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Лошади!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Козы",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Козы!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Обезьяны",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Обезьяны!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Петуха",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Петуха!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Собаки",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Собаки!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Год Свиньи",
					cooldowns: {
						"calendar": 4
					},
					steps: {
						"start": {
							text: "Вот и еще один год пролетел. Наступает год Свиньи!",
							options: {
								"ok": {
									text: "Будем жить дальше."
								}
							}
						}
					}
				},
				{
					title: "Подруга №1 - экспозиция",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-1": 5
					},
					steps: {
						"start": {
							text: "Ты познакомился с хорошей девушкой.",
							script: "GAME.relations['girl-1'] = 0;",
							options: {
								"ok": {
									text: "Ну круто, чо."
								}
							}
						}
					}
				},
				{
					title: "Подруга №1 - завязка",
					requirement: "GAME.relations['girl-1'] == 0",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-1": 5
					},
					steps: {
						"start": {
							text: "Вы с хорошей девушкой заинтересовались друг другом.",
							script: "GAME.relations['girl-1'] = 1;",
							options: {
								"ok": {
									text: "Ух ты!"
								}
							}
						}
					}
				},
				{
					title: "Подруга №1 - кульминация",
					requirement: "GAME.relations['girl-1'] == 1",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-1": 5
					},
					steps: {
						"start": {
							text: "Вы с хорошей девушкой попали в приключение!",
							script: "GAME.relations['girl-1'] = 2;",
							options: {
								"ok": {
									text: "Ой."
								}
							}
						}
					}
				},
				{
					title: "Подруга №1 - развязка",
					requirement: "GAME.relations['girl-1'] == 2",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-1": 5
					},
					steps: {
						"start": {
							text: "Вы с хорошей девушкой разгребаете последствия приключения.",
							script: "GAME.relations['girl-1'] = 3;",
							options: {
								"ok": {
									text: "Уф."
								}
							}
						}
					}
				},
				{
					title: "Подруга №1 - эпилог",
					requirement: "GAME.relations['girl-1'] == 3",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-1": 5
					},
					steps: {
						"start": {
							text: "У вас с хорошей девушкой ничего не было. И не будет.",
							script: "GAME.relations['girl-1'] = 4;",
							options: {
								"ok": {
									text: "От печаль же."
								}
							}
						}
					}
				},
				{
					title: "Подруга №2 - экспозиция",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-2": 5
					},
					steps: {
						"start": {
							text: "Ты познакомился с плохой девушкой.",
							script: "GAME.relations['girl-2'] = 0;",
							options: {
								"ok": {
									text: "Ну круто, чо."
								}
							}
						}
					}
				},
				{
					title: "Подруга №2 - завязка",
					requirement: "GAME.relations['girl-2'] == 0",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-2": 5
					},
					steps: {
						"start": {
							text: "Вы с плохой девушкой заинтересовались друг другом.",
							script: "GAME.relations['girl-2'] = 1;",
							options: {
								"ok": {
									text: "Ух ты!"
								}
							}
						}
					}
				},
				{
					title: "Подруга №2 - кульминация",
					requirement: "GAME.relations['girl-2'] == 1",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-2": 5
					},
					steps: {
						"start": {
							text: "Вы с плохой девушкой попали в приключение!",
							script: "GAME.relations['girl-2'] = 2;",
							options: {
								"ok": {
									text: "Ой."
								}
							}
						}
					}
				},
				{
					title: "Подруга №2 - развязка",
					requirement: "GAME.relations['girl-2'] == 2",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-2": 5
					},
					steps: {
						"start": {
							text: "Вы с плохой девушкой разгребаете последствия приключения.",
							script: "GAME.relations['girl-2'] = 3;",
							options: {
								"ok": {
									text: "Уф."
								}
							}
						}
					}
				},
				{
					title: "Подруга №2 - эпилог",
					requirement: "GAME.relations['girl-2'] == 3",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-2": 5
					},
					steps: {
						"start": {
							text: "У вас с плохой девушкой ничего не было. И не будет.",
							script: "GAME.relations['girl-2'] = 4;",
							options: {
								"ok": {
									text: "От печаль же."
								}
							}
						}
					}
				},
				{
					title: "Подруга №3 - экспозиция",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-3": 5
					},
					steps: {
						"start": {
							text: "Ты познакомился со странной девушкой.",
							script: "GAME.relations['girl-3'] = 0;",
							options: {
								"ok": {
									text: "Ну круто, чо."
								}
							}
						}
					}
				},
				{
					title: "Подруга №3 - завязка",
					requirement: "GAME.relations['girl-3'] == 0",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-3": 5
					},
					steps: {
						"start": {
							text: "Вы со странной девушкой заинтересовались друг другом.",
							script: "GAME.relations['girl-3'] = 1;",
							options: {
								"ok": {
									text: "Ух ты!"
								}
							}
						}
					}
				},
				{
					title: "Подруга №3 - кульминация",
					requirement: "GAME.relations['girl-3'] == 1",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-3": 5
					},
					steps: {
						"start": {
							text: "Вы со странной девушкой попали в приключение!",
							script: "GAME.relations['girl-3'] = 2;",
							options: {
								"ok": {
									text: "Ой."
								}
							}
						}
					}
				},
				{
					title: "Подруга №3 - развязка",
					requirement: "GAME.relations['girl-3'] == 2",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-3": 5
					},
					steps: {
						"start": {
							text: "Вы со странной девушкой разгребаете последствия приключения.",
							script: "GAME.relations['girl-3'] = 3;",
							options: {
								"ok": {
									text: "Уф."
								}
							}
						}
					}
				},
				{
					title: "Подруга №3 - эпилог",
					requirement: "GAME.relations['girl-3'] == 3",
					cooldowns: {
						"girlfriends": 3,
						"girlfriend-3": 5
					},
					steps: {
						"start": {
							text: "У вас со странной девушкой ничего не было. И не будет.",
							script: "GAME.relations['girl-3'] = 4;",
							options: {
								"ok": {
									text: "От печаль же."
								}
							}
						}
					}
				},
				{
					title: "Враг №1 - экспозиция",
					cooldowns: {
						"enemies": 2,
						"enemy-1": 3
					},
					steps: {
						"start": {
							text: "Ты познакомился с хорошим парнем.",
							script: "GAME.relations['enemy-1'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Враг №1 - завязка",
					requirement: "GAME.relations['enemy-1'] == 0",
					cooldowns: {
						"enemies": 2,
						"enemy-1": 3
					},
					steps: {
						"start": {
							text: "Хороший парень нагадил тебе в тапки.",
							script: "GAME.relations['enemy-1'] = -1;",
							options: {
								"ok": {
									text: "Вот гад!"
								}
							}
						}
					}
				},
				{
					title: "Враг №1 - кульминация",
					requirement: "GAME.relations['enemy-1'] == -1",
					cooldowns: {
						"enemies": 2,
						"enemy-1": 3
					},
					steps: {
						"start": {
							text: "Вы с хорошим парнем сражаетесь!",
							script: "GAME.relations['enemy-1'] = -2;",
							options: {
								"ok": {
									text: "На тебе!"
								}
							}
						}
					}
				},
				{
					title: "Враг №1 - развязка",
					requirement: "GAME.relations['enemy-1'] == -2",
					cooldowns: {
						"enemies": 2,
						"enemy-1": 3
					},
					steps: {
						"start": {
							text: "Хороший парень пытается отомстить.",
							script: "GAME.relations['enemy-1'] = -3;",
							options: {
								"ok": {
									text: "Ему же хуже."
								}
							}
						}
					}
				},
				{
					title: "Враг №1 - эпилог",
					requirement: "GAME.relations['enemy-1'] == -3",
					cooldowns: {
						"enemies": 2,
						"enemy-1": 3
					},
					steps: {
						"start": {
							text: "Ты с ностальгией вспоминаешь хорошего парня и как ты его проучил.",
							script: "GAME.relations['enemy-1'] = -4;",
							options: {
								"ok": {
									text: "Ололо."
								}
							}
						}
					}
				},
				{
					title: "Враг №2 - экспозиция",
					cooldowns: {
						"enemies": 2,
						"enemy-2": 3
					},
					steps: {
						"start": {
							text: "Ты познакомился с плохим парнем.",
							script: "GAME.relations['enemy-2'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Враг №2 - завязка",
					requirement: "GAME.relations['enemy-2'] == 0",
					cooldowns: {
						"enemies": 2,
						"enemy-2": 3
					},
					steps: {
						"start": {
							text: "Плохой парень нагадил тебе в тапки.",
							script: "GAME.relations['enemy-2'] = -1;",
							options: {
								"ok": {
									text: "Вот гад!"
								}
							}
						}
					}
				},
				{
					title: "Враг №2 - кульминация",
					requirement: "GAME.relations['enemy-2'] == -1",
					cooldowns: {
						"enemies": 2,
						"enemy-2": 3
					},
					steps: {
						"start": {
							text: "Вы с плохим парнем сражаетесь!",
							script: "GAME.relations['enemy-2'] = -2;",
							options: {
								"ok": {
									text: "На тебе!"
								}
							}
						}
					}
				},
				{
					title: "Враг №2 - развязка",
					requirement: "GAME.relations['enemy-2'] == -2",
					cooldowns: {
						"enemies": 2,
						"enemy-2": 3
					},
					steps: {
						"start": {
							text: "Плохой парень пытается отомстить.",
							script: "GAME.relations['enemy-2'] = -3;",
							options: {
								"ok": {
									text: "Ему же хуже."
								}
							}
						}
					}
				},
				{
					title: "Враг №2 - эпилог",
					requirement: "GAME.relations['enemy-2'] == -3",
					cooldowns: {
						"enemies": 2,
						"enemy-2": 3
					},
					steps: {
						"start": {
							text: "Ты с ностальгией вспоминаешь плохого парня и как ты его проучил.",
							script: "GAME.relations['enemy-2'] = -4;",
							options: {
								"ok": {
									text: "Ололо."
								}
							}
						}
					}
				},
				{
					title: "Враг №3 - экспозиция",
					cooldowns: {
						"enemies": 2,
						"enemy-3": 3
					},
					steps: {
						"start": {
							text: "Ты познакомился со странным парнем.",
							script: "GAME.relations['enemy-3'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Враг №3 - завязка",
					requirement: "GAME.relations['enemy-3'] == 0",
					cooldowns: {
						"enemies": 2,
						"enemy-3": 3
					},
					steps: {
						"start": {
							text: "Странный парень нагадил тебе в тапки.",
							script: "GAME.relations['enemy-3'] = -1;",
							options: {
								"ok": {
									text: "Вот гад!"
								}
							}
						}
					}
				},
				{
					title: "Враг №3 - кульминация",
					requirement: "GAME.relations['enemy-3'] == -1",
					cooldowns: {
						"enemies": 2,
						"enemy-3": 3
					},
					steps: {
						"start": {
							text: "Вы со странным парнем сражаетесь!",
							script: "GAME.relations['enemy-3'] = -2;",
							options: {
								"ok": {
									text: "На тебе!"
								}
							}
						}
					}
				},
				{
					title: "Враг №3 - развязка",
					requirement: "GAME.relations['enemy-3'] == -2",
					cooldowns: {
						"enemies": 2,
						"enemy-3": 3
					},
					steps: {
						"start": {
							text: "Странный парень пытается отомстить.",
							script: "GAME.relations['enemy-3'] = -3;",
							options: {
								"ok": {
									text: "Ему же хуже."
								}
							}
						}
					}
				},
				{
					title: "Враг №3 - эпилог",
					requirement: "GAME.relations['enemy-3'] == -3",
					cooldowns: {
						"enemies": 2,
						"enemy-3": 3
					},
					steps: {
						"start": {
							text: "Ты с ностальгией вспоминаешь странного парня и как ты его проучил.",
							script: "GAME.relations['enemy-3'] = -4;",
							options: {
								"ok": {
									text: "Ололо."
								}
							}
						}
					}
				},
				{
					title: "Друг №1 - экспозиция",
					cooldowns: {
						"friends": 2,
						"friend-1": 3
					},
					steps: {
						"start": {
							text: "Ты познакомился с хорошим человеком.",
							script: "GAME.relations['friend-1'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Друг №1 - завязка",
					requirement: "GAME.relations['friend-1'] == 0",
					cooldowns: {
						"friends": 2,
						"friend-1": 3
					},
					steps: {
						"start": {
							text: "Хороший человек предложил тебе интересную идею.",
							script: "GAME.relations['friend-1'] = 1;",
							options: {
								"ok": {
									text: "Что-то здесь не так."
								}
							}
						}
					}
				},
				{
					title: "Друг №1 - кульминация",
					requirement: "GAME.relations['friend-1'] == 1",
					cooldowns: {
						"friends": 2,
						"friend-1": 3
					},
					steps: {
						"start": {
							text: "Вы с хорошим человеком крепко влипли!",
							script: "GAME.relations['friend-1'] = 2;",
							options: {
								"ok": {
									text: "Так и знал."
								}
							}
						}
					}
				},
				{
					title: "Друг №1 - развязка",
					requirement: "GAME.relations['friend-1'] == 2",
					cooldowns: {
						"friends": 2,
						"friend-1": 3
					},
					steps: {
						"start": {
							text: "Вы с хорошим человеком разгребаете последствия.",
							script: "GAME.relations['friend-1'] = 3;",
							options: {
								"ok": {
									text: "Зря связался с этим придурком."
								}
							}
						}
					}
				},
				{
					title: "Друг №1 - эпилог",
					requirement: "GAME.relations['friend-1'] == 3",
					cooldowns: {
						"friends": 2,
						"friend-1": 3
					},
					steps: {
						"start": {
							text: "Вы с хорошим человеком предаетесь пьянству и ностальгируете по былым временам.",
							script: "GAME.relations['friend-1'] = 4;",
							options: {
								"ok": {
									text: "Не вопрос."
								}
							}
						}
					}
				},
				{
					title: "Друг №2 - экспозиция",
					cooldowns: {
						"friends": 2,
						"friend-2": 3
					},
					steps: {
						"start": {
							text: "Ты познакомился с плохим человеком.",
							script: "GAME.relations['friend-2'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Друг №2 - завязка",
					requirement: "GAME.relations['friend-2'] == 0",
					cooldowns: {
						"friends": 2,
						"friend-2": 3
					},
					steps: {
						"start": {
							text: "Плохой человек предложил тебе интересную идею.",
							script: "GAME.relations['friend-2'] = 1;",
							options: {
								"ok": {
									text: "Что-то здесь не так."
								}
							}
						}
					}
				},
				{
					title: "Друг №2 - кульминация",
					requirement: "GAME.relations['friend-2'] == 1",
					cooldowns: {
						"friends": 2,
						"friend-2": 3
					},
					steps: {
						"start": {
							text: "Вы с плохим человеком крепко влипли!",
							script: "GAME.relations['friend-2'] = 2;",
							options: {
								"ok": {
									text: "Так и знал."
								}
							}
						}
					}
				},
				{
					title: "Друг №2 - развязка",
					requirement: "GAME.relations['friend-2'] == 2",
					cooldowns: {
						"friends": 2,
						"friend-2": 3
					},
					steps: {
						"start": {
							text: "Вы с плохим человеком разгребаете последствия.",
							script: "GAME.relations['friend-2'] = 3;",
							options: {
								"ok": {
									text: "Зря связался с этим придурком."
								}
							}
						}
					}
				},
				{
					title: "Друг №2 - эпилог",
					requirement: "GAME.relations['friend-2'] == 3",
					cooldowns: {
						"friends": 2,
						"friend-2": 3
					},
					steps: {
						"start": {
							text: "Вы с плохим человеком предаетесь пьянству и ностальгируете по былым временам.",
							script: "GAME.relations['friend-2'] = 4;",
							options: {
								"ok": {
									text: "Не вопрос."
								}
							}
						}
					}
				},
				{
					title: "Друг №3 - экспозиция",
					cooldowns: {
						"friends": 2,
						"friend-3": 3
					},
					steps: {
						"start": {
							text: "Ты познакомился со странным человеком.",
							script: "GAME.relations['friend-3'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Друг №3 - завязка",
					requirement: "GAME.relations['friend-3'] == 0",
					cooldowns: {
						"friends": 2,
						"friend-3": 3
					},
					steps: {
						"start": {
							text: "Странный человек предложил тебе интересную идею.",
							script: "GAME.relations['friend-3'] = 1;",
							options: {
								"ok": {
									text: "Что-то здесь не так."
								}
							}
						}
					}
				},
				{
					title: "Друг №3 - кульминация",
					requirement: "GAME.relations['friend-3'] == 1",
					cooldowns: {
						"friends": 2,
						"friend-3": 3
					},
					steps: {
						"start": {
							text: "Вы со странным человеком крепко влипли!",
							script: "GAME.relations['friend-3'] = 2;",
							options: {
								"ok": {
									text: "Так и знал."
								}
							}
						}
					}
				},
				{
					title: "Друг №3 - развязка",
					requirement: "GAME.relations['friend-3'] == 2",
					cooldowns: {
						"friends": 2,
						"friend-3": 3
					},
					steps: {
						"start": {
							text: "Вы со странным человеком разгребаете последствия.",
							script: "GAME.relations['friend-3'] = 3;",
							options: {
								"ok": {
									text: "Зря связался с этим придурком."
								}
							}
						}
					}
				},
				{
					title: "Друг №3 - эпилог",
					requirement: "GAME.relations['friend-3'] == 3",
					cooldowns: {
						"friends": 2,
						"friend-3": 3
					},
					steps: {
						"start": {
							text: "Вы со странным человеком предаетесь пьянству и ностальгируете по былым временам.",
							script: "GAME.relations['friend-3'] = 4;",
							options: {
								"ok": {
									text: "Не вопрос."
								}
							}
						}
					}
				},
				{
					title: "Наставник - экспозиция",
					cooldowns: {
						"teacher": 3
					},
					steps: {
						"start": {
							text: "Ты нашел амулет. Амулет говорит с тобой человеческим голосом!",
							script: "GAME.relations['teacher'] = 0;",
							options: {
								"ok": {
									text: "И чо."
								}
							}
						}
					}
				},
				{
					title: "Наставник - завязка",
					requirement: "GAME.relations['teacher'] == 0",
					cooldowns: {
						"teacher": 3,
					},
					steps: {
						"start": {
							text: "Оказывается, в амулете заточен дух, и он готов учить тебя.",
							script: "GAME.relations['teacher'] = 1;",
							options: {
								"ok": {
									text: "Что-то здесь не так."
								}
							}
						}
					}
				},
				{
					title: "Наставник - кульминация",
					requirement: "GAME.relations['teacher'] == 1",
					cooldowns: {
						"teacher": 3,
					},
					steps: {
						"start": {
							text: "Дух из амулета помогает тебе в бою, но тратит всю энергию и засыпает.",
							script: "GAME.relations['teacher'] = 2;",
							options: {
								"ok": {
									text: "Опять?! Я это уже читал."
								}
							}
						}
					}
				},
				{
					title: "Наставник - развязка",
					requirement: "GAME.relations['teacher'] == 2",
					cooldowns: {
						"teacher": 3,
					},
					steps: {
						"start": {
							text: "Ты находишь способ пробудить дух наставника и дать ему новое тело.",
							script: "GAME.relations['teacher'] = 3;",
							options: {
								"ok": {
									text: "Я сделяль."
								}
							}
						}
					}
				},
				{
					title: "Наставник - завязка",
					requirement: "GAME.relations['teacher'] == 3",
					cooldowns: {
						"teacher": 3,
					},
					steps: {
						"start": {
							text: "Вы с наставником упиваетесь в доску.",
							script: "GAME.relations['teacher'] = 4;",
							options: {
								"ok": {
									text: "Ага."
								}
							}
						}
					}
				},
				{
					title: "Торговец",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил торговца!",
							options: {
								"ok": {
									text: "Нет."
								}
							}
						}
					}
				},
				{
					title: "Стражник",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил стражника!",
							options: {
								"ok": {
									text: "Блин."
								}
							}
						}
					}
				},
				{
					title: "Монах",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил монаха!",
							options: {
								"ok": {
									text: "Ну и что."
								}
							}
						}
					}
				},
				{
					title: "Кочевник",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил кочевника!",
							options: {
								"ok": {
									text: "Надеюсь, лишь одного?"
								}
							}
						}
					}
				},
				{
					title: "Миссионер",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил миссионера!",
							options: {
								"ok": {
									text: "И убил."
								}
							}
						}
					}
				},
				{
					title: "Попрошайка",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил попрошайку!",
							options: {
								"ok": {
									text: "Обойдется."
								}
							}
						}
					}
				},
				{
					title: "Аптекарь-алхимик",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил аптекаря-алхимика!",
							options: {
								"ok": {
									text: "Есть чо попить?"
								}
							}
						}
					}
				},
				{
					title: "Культиватор",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил культиватора!",
							options: {
								"ok": {
									text: "Встать на колени."
								}
							}
						}
					}
				},
				{
					title: "Бессмертный",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил бессмертного!",
							options: {
								"ok": {
									text: "Забирай меня скорей, уноси за сто морей!"
								}
							}
						}
					}
				},
				{
					title: "Оборотень",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил оборотня!",
							options: {
								"ok": {
									text: "И как я это понял?"
								}
							}
						}
					}
				},
				{
					title: "Гадатель",
					cooldowns: {
						"encounters": 2,
					},
					steps: {
						"start": {
							text: "Ты встретил гадателя!",
							options: {
								"ok": {
									text: "Судьбу свою вверяю Небу..."
								}
							}
						}
					}
				},
				{
					title: "Чума",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Чума!",
							options: {
								"ok": {
									text: "Где моя маска?"
								}
							}
						}
					}
				},
				{
					title: "Ураган",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Ураган!",
							options: {
								"ok": {
									text: "Я лечу-у-у!"
								}
							}
						}
					}
				},
				{
					title: "Землетрясение",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Землетрясение!",
							options: {
								"ok": {
									text: "Дайте мне точку опоры!"
								}
							}
						}
					}
				},
				{
					title: "Засуха",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Засуха!",
							options: {
								"ok": {
									text: "Ну и сушняк..."
								}
							}
						}
					}
				},
				{
					title: "Наводнение",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Наводнение!",
							options: {
								"ok": {
									text: "Выжать носки"
								}
							}
						}
					}
				},
				{
					title: "Саранча",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Саранча!",
							options: {
								"ok": {
									text: "Т. е. голода тоже ждать недолго?"
								}
							}
						}
					}
				},
				{
					title: "Голод",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Голод!",
							options: {
								"ok": {
									text: "Я пропустил саранчу?"
								}
							}
						}
					}
				},
				{
					title: "Кочевники",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Набег кочевников!",
							options: {
								"ok": {
									text: "Алдан четкен чылгымны..."
								}
							}
						}
					}
				},
				{
					title: "Бандиты",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Бандиты!",
							options: {
								"ok": {
									text: "Стража! Стража!.. а, это вы и есть?"
								}
							}
						}
					}
				},
				{
					title: "Война",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Война!",
							options: {
								"ok": {
									text: "Земля; небо. Между землей и небом - война..."
								}
							}
						}
					}
				},
				{
					title: "Пожар",
					cooldowns: {
						"calamities": 5,
					},
					steps: {
						"start": {
							text: "Пожар!",
							options: {
								"ok": {
									text: "Бегать кругами и кричать."
								}
							}
						}
					}
				},
				{
					title: "Змея",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "На тебя из кустов шипит змея.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Тигр",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "На тебя из кустов мурчит тигр.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Носорог",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "На тебя из кустов ворчит носорог.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Дракон",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "На тебя с небес пикирует дракон.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Собака",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "На тебя лает бешеная собака.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Феникс",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "Феникс тебя игнорирует. Пока что.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Кирин",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "На тебя укоризненно смотрит кирин.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Черепаха",
					cooldowns: {
						"monsters": 4,
					},
					steps: {
						"start": {
							text: "Тебя догоняет черепаха.",
							options: {
								"ok": {
									text: "Сбежать"
								}
							}
						}
					}
				},
				{
					title: "Дождь",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Все хлюпает и чавкает, особенно - твоя обувь.",
							options: {
								"ok": {
									text: "И нос. Хлюп-хлюп."
								}
							}
						}
					}
				},
				{
					title: "Ветер",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Мерзкий, промозглый ветер.",
							options: {
								"ok": {
									text: "Ну хоть свежо."
								}
							}
						}
					}
				},
				{
					title: "Солнце",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Солнце слепит.",
							options: {
								"ok": {
									text: "Ну я ж не вампир?"
								}
							}
						}
					}
				},
				{
					title: "Звездная ночь",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Красиво.",
							options: {
								"ok": {
									text: "Ога."
								}
							}
						}
					}
				},
				{
					title: "Глухая ночь",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Не видно ни зги.",
							options: {
								"ok": {
									text: "Спать хочу."
								}
							}
						}
					}
				},
				{
					title: "Рассвет",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Светает.",
							options: {
								"ok": {
									text: "А что, темнело?"
								}
							}
						}
					}
				},
				{
					title: "Луна",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Светит. Сквозь все перекрытия.",
							options: {
								"ok": {
									text: "Да-да, я тоже эту песню слышал."
								}
							}
						}
					}
				},
				{
					title: "Радуга",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Семицветная.",
							options: {
								"ok": {
									text: "А чего не шести-?"
								}
							}
						}
					}
				},
				{
					title: "Магический туман",
					cooldowns: {
						"weather": 4,
					},
					steps: {
						"start": {
							text: "Ничего не видно. Даже зомби.",
							options: {
								"ok": {
									text: "Жуть."
								}
							}
						}
					}
				},
				{
					title: "Лотосовая заводь",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Ты в лотосовой заводи.",
							options: {
								"ok": {
									text: "Тону-у!"
								}
							}
						}
					}
				},
				{
					title: "Ущелье",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Ущелье мертвых.",
							options: {
								"ok": {
									text: "Бу!"
								}
							}
						}
					}
				},
				{
					title: "Храм",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Просьба соблюдать тишину",
							options: {
								"ok": {
									text: "Ом мани падме хум..."
								}
							}
						}
					}
				},
				{
					title: "Монастырь",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Просьба удалиться.",
							options: {
								"ok": {
									text: "Окай."
								}
							}
						}
					}
				},
				{
					title: "Рынок",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Берегись карманников!",
							options: {
								"ok": {
									text: "Эй, где мой кошелек?!"
								}
							}
						}
					}
				},
				{
					title: "Кострище",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Потухшее.",
							options: {
								"ok": {
									text: "Ну хоть не протухшее."
								}
							}
						}
					}
				},
				{
					title: "Дорога",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Уходит за горизонт.",
							options: {
								"ok": {
									text: "Спеть что-нибудь из Йовин"
								}
							}
						}
					}
				},
				{
					title: "Таверна",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Много не пей!",
							options: {
								"ok": {
									text: "Спеть что-нибудь"
								}
							}
						}
					}
				},
				{
					title: "Школа культиваторов",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Тебя сюда не звали",
							options: {
								"ok": {
									text: "А чо так?"
								}
							}
						}
					}
				},
				{
					title: "Пещеры",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Осторожно.",
							options: {
								"ok": {
									text: "Есть тут кто?"
								}
							}
						}
					}
				},
				{
					title: "Хижина монаха",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Благословление - 10 золотых.",
							options: {
								"ok": {
									text: "Да пошел он..."
								}
							}
						}
					}
				},
				{
					title: "Горы",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Лучше гор могут быть только горы...",
							options: {
								"ok": {
									text: "...на которых еще не бывал."
								}
							}
						}
					}
				},
				{
					title: "Перевал",
					cooldowns: {
						"locations": 2
					},
					steps: {
						"start": {
							text: "Не альбом, а натуральный перевал.",
							options: {
								"ok": {
									text: "И?"
								}
							}
						}
					}
				},*/
		{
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
							requirement: "GAME.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.inventory.count('heavenly-fire') < 1",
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
							requirement: "GAME.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.inventory.count('heavenly-fire') < 1",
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
							requirement: "GAME.inventory.count('pill-berserk') < 1",
							check: "GAME.tryBuy('pill-berserk', 1);",
							success: "bought",
							failure: "not-enough"
						},
						{
							id: "spell",
							text: "Огненный Дождь (3з)",
							requirement: "GAME.inventory.count('heavenly-fire') < 1",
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
							script: "GAME.state.satiation --;",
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
					script: "GAME.state.satiation --;",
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
					script: "GAME.state.health.level --;", // TODO Should be possible to die here.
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
						health: 10,
						introText: "Гигантский спрут вылезает из болота!",
						success: "victory",
						failure: "defeat",
						actions: [
							{
								attack: true,
								attackText: "Спрут пытается обмотать тебя щупальцем!",
								successText: "Кончик щупальца проникает тебе в рот!",
								min: 1,
								max: 3
							},
							{
								attack: false,
								attackText: "С неожиданным проворством спрут отползает обратно в болото...",
								successText: "Твоя атака разрушает все на том месте, где... уже нет спрута.",
								min: 1,
								max: 3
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
					text: "Содрав с монстра шкуру, ты немного переводишь дух - и отправляешься дальше в путь.",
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
					onAttempt: "GAME.state.health.level = GAME.state.health.max;",
					min: 0,
					max: 0
				}
			]
		}
	]
};