
/* =========================================================
   #AISecurity — интерактивный тест
   20 вопросов, автоматическая проверка и повторное прохождение
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Элементы теста
    const intro = document.getElementById("quizIntro");
    const player = document.getElementById("quizPlayer");
    const result = document.getElementById("quizResult");

    const startButton = document.getElementById("startQuizButton");
    const nextButton = document.getElementById("quizNextButton");
    const restartButton = document.getElementById("restartQuizButton");

    const counter = document.getElementById("quizCounter");
    const progressTrack = document.getElementById("quizProgressTrack");
    const progressFill = document.getElementById("quizProgressFill");

    const questionCard = document.getElementById("quizQuestionCard");
    const questionTopic = document.getElementById("quizQuestionTopic");
    const questionText = document.getElementById("quizQuestionText");

    const optionsContainer = document.getElementById("quizOptions");
    const feedback = document.getElementById("quizFeedback");
    const answerHint = document.getElementById("quizAnswerHint");

    const scoreNumber = document.getElementById("quizScoreNumber");
    const scorePercent = document.getElementById("quizScorePercent");
    const levelLabel = document.getElementById("quizLevelLabel");
    const levelDescription = document.getElementById("quizLevelDescription");

    const levelCards = document.querySelectorAll(".quiz-level-card");


    // =====================================================
    // 20 ВОПРОСОВ
    // =====================================================

    const questions = [

        {
            topic: "ИИ И КИБЕРБЕЗОПАСНОСТЬ",
            question: "Как искусственный интеллект может помогать специалистам по информационной безопасности?",
            options: [
                "Анализировать большие объёмы данных и замечать подозрительную активность",
                "Полностью заменять все средства защиты и специалистов",
                "Гарантировать, что в программном обеспечении нет ошибок",
                "Автоматически подтверждать личность любого пользователя"
            ],
            answer: 0,
            explanation: "ИИ помогает анализировать данные, выявлять необычную активность и обнаруживать возможные уязвимости, но не заменяет все остальные средства защиты."
        },

        {
            topic: "ФИШИНГ И МОШЕННИЧЕСТВО",
            question: "Что может сделать мошенническое сообщение более убедительным с помощью ИИ?",
            options: [
                "Обязательно добавить много технических терминов",
                "Подстроить текст под ситуацию и имитировать стиль общения человека или организации",
                "Сделать так, чтобы сообщение нельзя было переслать",
                "Автоматически включить антивирус на устройстве получателя"
            ],
            answer: 1,
            explanation: "ИИ помогает создавать грамотные сообщения, учитывать конкретную ситуацию и имитировать стиль общения людей или организаций."
        },

        {
            topic: "ДИПФЕЙКИ",
            question: "Что называют дипфейком?",
            options: [
                "Любую фотографию, обработанную обычным фильтром",
                "Программу для резервного копирования файлов",
                "Поддельные изображения, видео или аудиозаписи, имитирующие внешность или голос реальных людей",
                "Сообщение, отправленное с неизвестного адреса"
            ],
            answer: 2,
            explanation: "Дипфейки — это поддельные изображения, видео или аудиозаписи, которые могут имитировать внешность и голос реальных людей."
        },

        {
            topic: "ОПАСНОСТЬ ДИПФЕЙКОВ",
            question: "Почему дипфейки могут повысить риск обмана?",
            options: [
                "Они всегда содержат заметные ошибки",
                "Их невозможно отправить другим людям",
                "Они автоматически удаляют информацию",
                "Они могут выглядеть и звучать достаточно убедительно"
            ],
            answer: 3,
            explanation: "Поддельные материалы могут выглядеть и звучать убедительно, поэтому человеку бывает трудно отличить их от настоящих."
        },

        {
            topic: "ПОИСК УЯЗВИМОСТЕЙ",
            question: "Почему обнаруженные ИИ ошибки в программном коде могут быть опасны?",
            options: [
                "Некоторые ошибки потенциально могут привести к несанкционированному доступу к системе",
                "Они всегда автоматически удаляют все резервные копии",
                "Они обязательно делают сайт недоступным для всех пользователей",
                "Они не позволяют устанавливать обновления"
            ],
            answer: 0,
            explanation: "Отдельные ошибки программного обеспечения могут создавать возможность несанкционированного доступа."
        },

        {
            topic: "АНАЛИЗ ПРОГРАММНОГО КОДА",
            question: "Кто может использовать инструменты ИИ для анализа программного кода и поиска уязвимостей?",
            options: [
                "Только злоумышленники",
                "Только разработчики компьютерных игр",
                "Как специалисты по кибербезопасности, так и злоумышленники",
                "Только пользователи социальных сетей"
            ],
            answer: 2,
            explanation: "Эти инструменты имеют двойное применение: специалисты ищут и устраняют недостатки, а злоумышленники могут искать слабые места защиты."
        },

        {
            topic: "АВТОНОМНЫЕ ИИ-АГЕНТЫ",
            question: "Что умеют делать автономные ИИ-агенты?",
            options: [
                "Только показывать заранее записанные ответы",
                "Выполнять последовательности задач, анализировать информацию и принимать решения в рамках поставленной цели",
                "Всегда самостоятельно определять, какие действия законны",
                "Полностью отключать необходимость контроля со стороны человека"
            ],
            answer: 1,
            explanation: "Автономные агенты могут выполнять последовательности задач, анализировать полученную информацию и принимать решения в рамках заданной цели."
        },

        {
            topic: "АВТОМАТИЗАЦИЯ КИБЕРАТАК",
            question: "Что может ускорить автоматизация с помощью ИИ в сфере киберугроз?",
            options: [
                "Только установку обновлений на компьютеры",
                "Создание резервных копий личных фотографий",
                "Проверку подлинности документов в школе",
                "Подготовку мошеннических кампаний и отдельные этапы поиска уязвимостей"
            ],
            answer: 3,
            explanation: "Автоматизация может ускорять подготовку мошеннических кампаний и отдельные этапы поиска уязвимостей."
        },

        {
            topic: "PROMPT INJECTION",
            question: "Что такое инъекция промта (Prompt Injection)?",
            options: [
                "Попытка повлиять на поведение ИИ с помощью специально сформулированных инструкций",
                "Обычное обновление антивирусной программы",
                "Метод шифрования резервных копий",
                "Способ увеличить скорость интернет-соединения"
            ],
            answer: 0,
            explanation: "Prompt Injection — это попытка изменить поведение ИИ с помощью специально сформулированных инструкций."
        },

        {
            topic: "КОСВЕННАЯ ИНЪЕКЦИЯ ПРОМТА",
            question: "Где может находиться инструкция при косвенной инъекции промта?",
            options: [
                "Только в настройках операционной системы",
                "Во внешних материалах, которые анализирует ИИ: на веб-страницах, в документах или сообщениях",
                "Только в резервной копии сервера",
                "Только в антивирусной базе данных"
            ],
            answer: 1,
            explanation: "Косвенная инъекция может содержаться во внешних источниках — веб-страницах, документах и сообщениях, которые анализирует ИИ."
        },

        {
            topic: "РИСКИ ДЛЯ ИИ-ПОМОЩНИКОВ",
            question: "Что может произойти, если ИИ-помощник не отличает посторонний текст от доверенных инструкций?",
            options: [
                "Он автоматически исправит все уязвимости сайта",
                "Он перестанет получать любые сообщения навсегда",
                "Он может отклониться от своей задачи и выполнить нежелательные действия",
                "Он обязательно сообщит пользователю правильный пароль"
            ],
            answer: 2,
            explanation: "Если агент не различает внешнее содержимое и доверенные инструкции, он может выполнить действия, не соответствующие его исходной задаче."
        },

        {
            topic: "ОГРАНИЧЕНИЕ ДОСТУПА",
            question: "Какой подход помогает снизить риск нежелательных действий ИИ-агента?",
            options: [
                "Предоставить агенту доступ ко всем данным и функциям системы",
                "Отключить проверку всех его действий",
                "Разрешить ему самостоятельно менять любые настройки",
                "Давать доступ только к тем функциям и данным, которые нужны для его задачи"
            ],
            answer: 3,
            explanation: "Рекомендуется ограничивать полномочия агента и предоставлять только минимально необходимые для его задачи доступы."
        },

        {
            topic: "КОНТРОЛЬ ДЕЙСТВИЙ ИИ",
            question: "Как следует поступать с важными действиями ИИ-агента?",
            options: [
                "Требовать дополнительной проверки и подтверждения человека",
                "Разрешать их без проверки, чтобы ускорить работу",
                "Скрывать их от администраторов",
                "Передавать управление любому внешнему документу"
            ],
            answer: 0,
            explanation: "Важные действия должны проходить дополнительную проверку и при необходимости требовать подтверждения человека."
        },

        {
            topic: "КИБЕРИНЦИДЕНТ ISPsystem",
            question: "Какая платформа использовалась несколькими десятками хостинг-провайдеров, пострадавших в описанной атаке?",
            options: [
                "Система резервного копирования Beget",
                "VMmanager 6 Hosting от ISPsystem",
                "Многофакторная аутентификация FirstVDS",
                "Почтовый сервис для рассылки сообщений"
            ],
            answer: 1,
            explanation: "В описании инцидента фигурирует платформа VMmanager 6 Hosting компании ISPsystem."
        },

        {
            topic: "ПОСЛЕДСТВИЯ АТАКИ",
            question: "Какие данные оказались под угрозой во время описанной атаки на VMmanager 6?",
            options: [
                "Только публичные названия сайтов",
                "Только фотографии с главных страниц",
                "Конфигурационные данные, пароли, ключи доступа и пользовательские файлы",
                "Только настройки цветового оформления сайтов"
            ],
            answer: 2,
            explanation: "Под угрозой оказались конфигурационные данные, пароли, ключи доступа и пользовательские файлы."
        },

        {
            topic: "ПРИМЕНЕНИЕ ИИ В АТАКЕ",
            question: "Что ISPsystem сообщила об инструментах, использованных злоумышленниками?",
            options: [
                "Что применялись специализированные инструменты на основе искусственного интеллекта",
                "Что атака была проведена только с помощью бумажных документов",
                "Что в инциденте участвовали исключительно антивирусные программы",
                "Что применение ИИ было официально исключено"
            ],
            answer: 0,
            explanation: "ISPsystem сообщила об использовании злоумышленниками специализированных инструментов на основе искусственного интеллекта."
        },

        {
            topic: "ИНЦИДЕНТ FIRSTVDS",
            question: "Какие меры FirstVDS приняла после обнаружения компрометации?",
            options: [
                "Оставила панели управления открытыми и не меняла доступы",
                "Удаляла резервные копии клиентов",
                "Отключила все сайты навсегда",
                "Ограничила доступ к панелям, проверила серверы и обновила учётные данные"
            ],
            answer: 3,
            explanation: "FirstVDS ограничила доступ к панелям, проверила серверы на вредоносные компоненты и обновила учётные данные."
        },

        {
            topic: "ИНЦИДЕНТ BEGET",
            question: "Что известно об инциденте Beget и возможном использовании ИИ?",
            options: [
                "ИИ был официально подтверждён как единственная причина инцидента",
                "Применение ИИ в опубликованном материале не подтверждено, а точный первоначальный способ проникновения публично не установлен",
                "Компания заявила, что киберинцидента не было",
                "Было подтверждено, что причиной стала только поддельная видеозапись"
            ],
            answer: 1,
            explanation: "В опубликованном материале нет подтверждения применения ИИ, а точный первоначальный способ проникновения публично не установлен."
        },

        {
            topic: "МНОГОУРОВНЕВАЯ ЗАЩИТА",
            question: "Какой набор мер соответствует комплексному подходу к защите?",
            options: [
                "Общие пароли, отключение обновлений и отсутствие резервных копий",
                "Только один антивирус без других мер",
                "Антивирус, межсетевые экраны, многофакторная аутентификация, шифрование, обнаружение вторжений и резервное копирование",
                "Публикация паролей и открытый доступ ко всем учётным записям"
            ],
            answer: 2,
            explanation: "Комплексная защита включает антивирусы, межсетевые экраны, многофакторную аутентификацию, шифрование, обнаружение вторжений и резервное копирование."
        },

        {
            topic: "ОГРАНИЧЕНИЯ ИИ-ЗАЩИТЫ",
            question: "Почему искусственный интеллект не является универсальным средством защиты?",
            options: [
                "Его работа зависит от качества данных и настройки: он может пропустить угрозу или ошибочно отметить обычную активность",
                "Он не способен анализировать электронные письма",
                "Он всегда отключает межсетевые экраны",
                "Он не может обрабатывать большие объёмы информации"
            ],
            answer: 0,
            explanation: "Эффективность ИИ зависит от качества данных и правильной настройки. При недостатках он может не заметить настоящую угрозу или ошибочно отметить обычную активность."
        }

    ];


    // =====================================================
    // КРИТЕРИИ ОЦЕНКИ
    // =====================================================

    const levels = [
        {
            id: "beginner",
            min: 0,
            max: 7,
            title: "Начальный уровень",
            description: "Вы знакомы с отдельными понятиями, но пока не всегда различаете виды ИИ-угроз и способы защиты. Рекомендуется повторить разделы о фишинге, дипфейках, поиске уязвимостей и базовых мерах кибербезопасности."
        },

        {
            id: "basic",
            min: 8,
            max: 13,
            title: "Базовый уровень",
            description: "Вы понимаете основные виды ИИ-угроз и знаете часть способов защиты. Чтобы укрепить знания, повторите примеры киберинцидентов, принципы Prompt Injection и рекомендации по защите данных."
        },

        {
            id: "confident",
            min: 14,
            max: 17,
            title: "Уверенный уровень",
            description: "Вы хорошо ориентируетесь в большинстве тем и понимаете связь между угрозами и защитой. Обратите особое внимание на нюансы реальных инцидентов, ограничения ИИ и контроль действий автоматизированных систем."
        },

        {
            id: "advanced",
            min: 18,
            max: 20,
            title: "Высокий уровень",
            description: "Вы уверенно разбираетесь в описанных ИИ-угрозах, примерах киберинцидентов и способах противодействия. Вы хорошо понимаете важность проверки информации, обновлений, ограничения доступа и контроля важных действий."
        }
    ];


    // =====================================================
    // ПЕРЕМЕННЫЕ
    // =====================================================

    let currentQuestion = 0;
    let score = 0;
    let answered = false;


    // Проверка наличия элементов HTML

    if (
        !intro ||
        !player ||
        !result ||
        !startButton ||
        !nextButton ||
        !restartButton ||
        !counter ||
        !progressTrack ||
        !progressFill ||
        !questionCard ||
        !questionTopic ||
        !questionText ||
        !optionsContainer ||
        !feedback ||
        !answerHint ||
        !scoreNumber ||
        !scorePercent ||
        !levelLabel ||
        !levelDescription ||
        questions.length !== 20
    ) {
        console.error("#AISecurity: не найдены необходимые элементы теста.");
        return;
    }


    // =====================================================
    // АНИМАЦИЯ СМЕНЫ ВОПРОСОВ
    // =====================================================

    function setQuestionAnimation() {

        questionCard.classList.remove("quiz-question-card");

        void questionCard.offsetWidth;

        questionCard.classList.add("quiz-question-card");

    }


    // =====================================================
    // ОТОБРАЖЕНИЕ ВОПРОСА
    // =====================================================

    function renderQuestion() {

        answered = false;

        const item = questions[currentQuestion];

        const currentNumber = currentQuestion + 1;

        const percentage =
            (currentNumber / questions.length) * 100;


        counter.textContent =
            `Вопрос ${currentNumber} из ${questions.length}`;

        questionTopic.textContent = item.topic;

        questionText.textContent = item.question;

        progressFill.style.width = `${percentage}%`;

        progressTrack.setAttribute(
            "aria-valuenow",
            String(currentNumber)
        );

        progressTrack.setAttribute(
            "aria-valuetext",
            `Вопрос ${currentNumber} из ${questions.length}`
        );


        // Удаляем предыдущие варианты

        optionsContainer.replaceChildren();


        // Очищаем предыдущие пояснения

        feedback.hidden = true;

        feedback.className = "quiz-feedback";

        feedback.textContent = "";

        nextButton.hidden = true;

        nextButton.innerHTML = "";

        answerHint.textContent =
            "Выберите один вариант ответа";


        // Создаём четыре варианта ответа

        item.options.forEach((optionText, index) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "quiz-option";

            button.setAttribute(
                "aria-label",
                `Вариант ${String.fromCharCode(65 + index)}: ${optionText}`
            );


            // Буква ответа

            const letter = document.createElement("span");

            letter.className = "quiz-option-letter";

            letter.textContent =
                String.fromCharCode(65 + index);


            // Текст ответа

            const text = document.createElement("span");

            text.className = "quiz-option-text";

            text.textContent = optionText;


            // Значок правильности

            const mark = document.createElement("span");

            mark.className = "quiz-option-mark";

            mark.setAttribute("aria-hidden", "true");

            mark.textContent = "✓";


            button.append(letter, text, mark);


            button.addEventListener("click", () => {

                selectAnswer(index);

            });


            optionsContainer.append(button);

        });


        setQuestionAnimation();

    }


    // =====================================================
    // ПРОВЕРКА ОТВЕТА
    // =====================================================

    function selectAnswer(selectedIndex) {

        // Нельзя выбрать несколько ответов

        if (answered) return;

        answered = true;


        const item = questions[currentQuestion];

        const isCorrect =
            selectedIndex === item.answer;


        // Начисление балла

        if (isCorrect) {

            score += 1;

        }


        const optionButtons =
            optionsContainer.querySelectorAll(".quiz-option");


        // Подсветка правильного и неправильного ответов

        optionButtons.forEach((button, index) => {

            button.disabled = true;


            if (index === item.answer) {

                button.classList.add("is-correct");

                button.querySelector(
                    ".quiz-option-mark"
                ).textContent = "✓";

            }


            if (
                index === selectedIndex &&
                !isCorrect
            ) {

                button.classList.add("is-wrong");

                button.querySelector(
                    ".quiz-option-mark"
                ).textContent = "×";

            }

        });


        // Пояснение к ответу

        feedback.hidden = false;

        feedback.classList.add(
            isCorrect ? "is-correct" : "is-wrong"
        );


        const heading = document.createElement("strong");

        heading.textContent = isCorrect
            ? "Верно! +1 балл"
            : "Ответ неверный";


        const explanation = document.createElement("span");

        explanation.textContent = isCorrect
            ? item.explanation
            : `Правильный ответ: «${item.options[item.answer]}». ${item.explanation}`;


        feedback.replaceChildren(
            heading,
            explanation
        );


        answerHint.textContent = isCorrect
            ? "Ответ засчитан"
            : "Изучите пояснение и переходите дальше";


        // Кнопка перехода

        nextButton.hidden = false;


        nextButton.innerHTML = `
            <span>
                ${currentQuestion === questions.length - 1
                    ? "Посмотреть результат"
                    : "Следующий вопрос"}
            </span>

            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                    d="M5 12H19M12 5L19 12L12 19"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        `;

    }


    // =====================================================
    // ОПРЕДЕЛЕНИЕ УРОВНЯ
    // =====================================================

    function getLevel(value) {

        return levels.find(level => {

            return value >= level.min && value <= level.max;

        });

    }


    // =====================================================
    // ПОКАЗ РЕЗУЛЬТАТА
    // =====================================================

    function showResult() {

        player.hidden = true;

        result.hidden = false;


        const level = getLevel(score);

        const percent = Math.round(
            (score / questions.length) * 100
        );


        // Общий результат

        scoreNumber.textContent = String(score);

        scorePercent.textContent = `${percent}%`;

        levelLabel.textContent = level.title;

        levelDescription.textContent =
            level.description;


        // Подсветка соответствующего уровня

        levelCards.forEach(card => {

            card.classList.toggle(
                "is-current",
                card.dataset.level === level.id
            );

        });


        // Плавная прокрутка к результату

        result.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",

            block: "center"

        });

    }


    // =====================================================
    // НАЧАЛО И ПОВТОРНОЕ ПРОХОЖДЕНИЕ
    // =====================================================

    function startTest() {

        currentQuestion = 0;

        score = 0;

        answered = false;


        intro.hidden = true;

        result.hidden = true;

        player.hidden = false;


        // Сбрасываем подсветку уровней

        levelCards.forEach(card => {

            card.classList.remove("is-current");

        });


        // Сбрасываем заполнение прогресса

        progressFill.style.width = "0%";


        renderQuestion();


        player.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",

            block: "start"

        });

    }


    // =====================================================
    // ОБРАБОТЧИКИ КНОПОК
    // =====================================================


    // Начать тест

    startButton.addEventListener("click", startTest);


    // Следующий вопрос

    nextButton.addEventListener("click", () => {

        if (!answered) return;


        // Последний вопрос — показать итог

        if (currentQuestion >= questions.length - 1) {

            showResult();

            return;

        }


        currentQuestion += 1;

        renderQuestion();

    });


    // Пройти тест заново

    restartButton.addEventListener("click", () => {

        startTest();

    });


    console.log(
        "#AISecurity: интерактивный тест успешно загружен. Вопросов: 20."
    );

});
