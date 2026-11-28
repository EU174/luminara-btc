# Bitcoin Infrastructure / Инфраструктура Bitcoin

This export contains all 65 published lesson texts across 13 chapters. Each JSON file includes Markdown lesson text and bibliographic references. Select `body.<locale>` for Russian (`ru`), English (`en`), Ukrainian (`uk`), Kazakh (`kk`), Uzbek (`uz`), Spanish (`es`), French (`fr`), or Armenian (`hy`).

Read or download the files directly from this repository. For the interactive reader, use the canonical URL in each file. Internal fragment links in lesson text are relative to that reader.

Luminara BTC releases its own educational text and translations in this export under [CC BY-SA 4.0](LICENSE). To attribute a lesson, credit Luminara BTC, give the title and canonical URL, link the licence and indicate changes. Bibliography entries link to independent sources, which retain their own rights. This export includes no copies of third-party publications, scripts or media assets.

[Hosted course](https://luminarabtc.academy/atlas#/research?t=bitcoin-atlas-v2&g=ecosystems) · [Full content index](index.json)

To extract a Markdown lesson after downloading or cloning this repository, run
the following from its root. Pass any exported scene file and locale.

```sh
node -e 'const fs = require("node:fs"); const [path, locale] = process.argv.slice(1); const scene = JSON.parse(fs.readFileSync(path, "utf8")); if (!Object.hasOwn(scene.body, locale)) throw new Error("Locale unavailable"); console.log("# " + scene.title[locale] + "\n\n" + scene.body[locale] + "\n\n" + scene.sources.map(s => "- [" + s.title[locale] + "](" + s.url + ")").join("\n") + "\n\nLuminara BTC · " + scene.canonicalUrl + " · CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/");' content/scenes/bitcoin-atlas-v2-ch01--s01.json hy > lesson.hy.md
```

## Chapter 1 · UTXO, Script, and the Queue for a Block

Глава 1 · UTXO, Script и очередь за блоком

- [Part 1 · A Coin as a Chain of Signatures](scenes/bitcoin-atlas-v2-ch01--s01.json) · Часть 1 · Монета как цепочка подписей
- [Part 2 · Script: A Language Without Loops](scenes/bitcoin-atlas-v2-ch01--s02.json) · Часть 2 · Script: язык без циклов
- [Part 3 · The Queue for a Block](scenes/bitcoin-atlas-v2-ch01--s03.json) · Часть 3 · Очередь за блоком
- [Cluster mempool: how a node selects transactions](scenes/bitcoin-atlas-v2-ch01--s04.json) · Cluster mempool: как узел выбирает транзакции
- [Part 5 · What This Means for the User](scenes/bitcoin-atlas-v2-ch01--s05.json) · Часть 5 · Что из этого следует для пользователя

## Chapter 2 · Keys Without Intermediaries

Глава 2 · Ключи без посредников

- [Part 1 · The Key as a Property Right](scenes/bitcoin-atlas-v2-ch02--s01.json) · Часть 1 · Ключ как право собственности
- [An intermediary and the right to withdraw](scenes/bitcoin-atlas-v2-ch02--s02.json) · Посредник и право на вывод
- [The mechanics of self-custody](scenes/bitcoin-atlas-v2-ch02--s03.json) · Механика самостоятельного хранения
- [Inheritance: access conditions and documents](scenes/bitcoin-atlas-v2-ch02--s04.json) · Наследование: условия доступа и документы
- [The responsibilities of self-custody](scenes/bitcoin-atlas-v2-ch02--s05.json) · Цена самостоятельного хранения

## Chapter 3 · Privacy — The Right Not to Show

Глава 3 · Приватность — право не показывать

- [Part 1 · A Transparent Ledger](scenes/bitcoin-atlas-v2-ch03--s01.json) · Часть 1 · Прозрачный реестр
- [CoinJoin and the limits of heuristics](scenes/bitcoin-atlas-v2-ch03--s02.json) · CoinJoin и пределы эвристик
- [Privacy in an ordinary payment](scenes/bitcoin-atlas-v2-ch03--s03.json) · Приватность в обычном платеже
- [Where payment privacy ends](scenes/bitcoin-atlas-v2-ch03--s04.json) · Где заканчивается приватность платежа
- [Privacy and the scope of legislation](scenes/bitcoin-atlas-v2-ch03--s05.json) · Приватность и область действия закона

## Chapter 4 · The Mining Industry

Глава 4 · Индустрия майнинга

- [Part 1 · An Industry Built on SHA-256](scenes/bitcoin-atlas-v2-ch04--s01.json) · Часть 1 · Индустрия на SHA-256
- [A pool and block construction](scenes/bitcoin-atlas-v2-ch04--s02.json) · Пул и составление блока
- [Mining economics under pressure](scenes/bitcoin-atlas-v2-ch04--s03.json) · Экономика майнинга под нагрузкой
- [Energy infrastructure and AI](scenes/bitcoin-atlas-v2-ch04--s04.json) · Энергетическая площадка и ИИ
- [Hashrate and the security budget](scenes/bitcoin-atlas-v2-ch04--s05.json) · Хешрейт и бюджет безопасности

## Chapter 5 · Who Governs Bitcoin Core

Глава 5 · Кто управляет Bitcoin Core

- [Who determines validation rules](scenes/bitcoin-atlas-v2-ch05--s01.json) · Кто определяет правила проверки
- [OP_RETURN: policy and consensus](scenes/bitcoin-atlas-v2-ch05--s02.json) · OP_RETURN: политика и консенсус
- [BIP-110: a proposal and agreement](scenes/bitcoin-atlas-v2-ch05--s03.json) · BIP-110: предложение и согласование
- [Covenants: proposals and constraints](scenes/bitcoin-atlas-v2-ch05--s04.json) · Ковенанты: предложения и ограничения
- [Caution and protocol change](scenes/bitcoin-atlas-v2-ch05--s05.json) · Осторожность и изменение протокола

## Chapter 6 · The Quantum Threat

Глава 6 · Квантовая угроза

- [Part 1 · What Exactly a Quantum Computer Breaks](scenes/bitcoin-atlas-v2-ch06--s01.json) · Часть 1 · Что именно ломает квантовый компьютер
- [Resource estimates for a quantum attack](scenes/bitcoin-atlas-v2-ch06--s02.json) · Оценки ресурсов квантовой атаки
- [BIP-360 and the limits of key protection](scenes/bitcoin-atlas-v2-ch06--s03.json) · BIP-360 и границы защиты ключа
- [BIP-361: migration and rescue](scenes/bitcoin-atlas-v2-ch06--s04.json) · BIP-361: миграция и восстановление
- [Planning without promising a date](scenes/bitcoin-atlas-v2-ch06--s05.json) · Планировать без обещания даты

## Chapter 7 · Mapping Bitcoin L2

Глава 7 · Карта Bitcoin L2

- [What to check in a second layer](scenes/bitcoin-atlas-v2-ch07--s01.json) · Что проверять у второго слоя
- [Five questions for infrastructure](scenes/bitcoin-atlas-v2-ch07--s02.json) · Пять вопросов к инфраструктуре
- [A map of trust models](scenes/bitcoin-atlas-v2-ch07--s03.json) · Карта моделей доверия
- [Popularity is not verification](scenes/bitcoin-atlas-v2-ch07--s04.json) · Популярность не заменяет проверку
- [How to conduct your own check](scenes/bitcoin-atlas-v2-ch07--s05.json) · Как провести свою проверку

## Chapter 8 · Sidechains, reserves and exit

Глава 8 · Сайдчейны, резервы и выход

- [A sidechain and its BTC reserve](scenes/bitcoin-atlas-v2-ch08--s01.json) · Сайдчейн и резерв BTC
- [Liquid: a validation bug and a shared failure](scenes/bitcoin-atlas-v2-ch08--s02.json) · Liquid: ошибка проверки и общий отказ
- [Recovery after an incident](scenes/bitcoin-atlas-v2-ch08--s03.json) · Восстановление после инцидента
- [Who signs the return](scenes/bitcoin-atlas-v2-ch08--s04.json) · Кто подписывает возврат
- [Five questions for a sidechain](scenes/bitcoin-atlas-v2-ch08--s05.json) · Пять вопросов к сайдчейну

## Chapter 9 · BitVM and verifiable bridges

Глава 9 · BitVM и проверяемые мосты

- [BitVM: checking a dispute instead of the whole computation](scenes/bitcoin-atlas-v2-ch09--s01.json) · BitVM: проверять спор, а не всё вычисление
- [What “one honest participant” means](scenes/bitcoin-atlas-v2-ch09--s02.json) · Что означает «один честный участник»
- [The cost of challenging](scenes/bitcoin-atlas-v2-ch09--s03.json) · Цена оспаривания
- [A demonstration and an operating system](scenes/bitcoin-atlas-v2-ch09--s04.json) · Демонстрация и работающая система
- [What a bridge proves](scenes/bitcoin-atlas-v2-ch09--s05.json) · Что доказывает мост

## Chapter 10 · Bitcoin payments and custody models

Глава 10 · Платежи Bitcoin и модели хранения

- [Ark: a shared output and deadlines](scenes/bitcoin-atlas-v2-ch10--s01.json) · Ark: общий выход и сроки
- [State transfer and operators](scenes/bitcoin-atlas-v2-ch10--s02.json) · Передача состояния и операторы
- [Ecash: privacy of a claim](scenes/bitcoin-atlas-v2-ch10--s03.json) · Ecash: приватность обязательства
- [Checking a payment request](scenes/bitcoin-atlas-v2-ch10--s04.json) · Проверка платёжного запроса
- [Five questions for a payment wallet](scenes/bitcoin-atlas-v2-ch10--s05.json) · Пять вопросов к платёжному кошельку

## Chapter 11 · Markets and protocol verification

Глава 11 · Рынок и проверка протокола

- [A market event and protocol operation](scenes/bitcoin-atlas-v2-ch11--s01.json) · Рыночное событие и работа протокола
- [An exchange-traded product and BTC confer different rights](scenes/bitcoin-atlas-v2-ch11--s02.json) · Биржевой продукт и BTC — разные права
- [Service rules and Bitcoin rules](scenes/bitcoin-atlas-v2-ch11--s03.json) · Правило сервиса и правило Bitcoin
- [Price, mining and network rules](scenes/bitcoin-atlas-v2-ch11--s04.json) · Цена, майнинг и правила сети
- [What the user can verify](scenes/bitcoin-atlas-v2-ch11--s05.json) · Что проверяет пользователь

## Chapter 12 · Your own Bitcoin infrastructure

Глава 12 · Собственная инфраструктура Bitcoin

- [A map of your own infrastructure](scenes/bitcoin-atlas-v2-ch12--s01.json) · Карта собственной инфраструктуры
- [Your node and an external server](scenes/bitcoin-atlas-v2-ch12--s02.json) · Свой узел и чужой сервер
- [PSBT: separate preparation from signing](scenes/bitcoin-atlas-v2-ch12--s03.json) · PSBT: подготовить отдельно от подписи
- [Channel state and exit](scenes/bitcoin-atlas-v2-ch12--s04.json) · Состояние каналов и выход
- [Testing without real funds](scenes/bitcoin-atlas-v2-ch12--s05.json) · Проверка без реальных средств

## Chapter 13 · A security and recovery plan

Глава 13 · План безопасности и восстановления

- [A plan you can update](scenes/bitcoin-atlas-v2-ch13--s01.json) · План, который можно обновлять
- [Track proposals separately from activation](scenes/bitcoin-atlas-v2-ch13--s02.json) · Следить за предложением и активацией отдельно
- [Three failure scenarios](scenes/bitcoin-atlas-v2-ch13--s03.json) · Три сценария отказа
- [A short monitoring list](scenes/bitcoin-atlas-v2-ch13--s04.json) · Короткий список наблюдений
- [A personal plan: verify and preserve](scenes/bitcoin-atlas-v2-ch13--s05.json) · Личный план: проверить и сохранить
