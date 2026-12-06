(() => {
const dictionary = {
  "Contact | Secret Pixel Garden": {
    "ru": "Контакты | Secret Pixel Garden",
    "kk": "Байланыс | Secret Pixel Garden"
  },
  "Home": {
    "ru": "Главная",
    "kk": "Басты бет"
  },
  "Welcome": {
    "ru": "Приветствие",
    "kk": "Қош келдіңіз"
  },
  "About Me": {
    "ru": "Обо мне",
    "kk": "Мен туралы"
  },
  "Education & Learning": {
    "ru": "Образование и обучение",
    "kk": "Білім және оқу жолым"
  },
  "Languages": {
    "ru": "Языки",
    "kk": "Тілдер"
  },
  "Skills & Tools": {
    "ru": "Навыки и инструменты",
    "kk": "Дағдылар мен құралдар"
  },
  "My Milestones": {
    "ru": "Мои достижения",
    "kk": "Жетістіктерім"
  },
  "Projects": {
    "ru": "Проекты",
    "kk": "Жобалар"
  },
  "Hobbies & Life": {
    "ru": "Увлечения и жизнь",
    "kk": "Қызығушылықтарым және өмірім"
  },
  "Contact": {
    "ru": "Контакты",
    "kk": "Байланыс"
  },
  "Privacy": {
    "ru": "Конфиденциальность",
    "kk": "Құпиялылық"
  },
  "Let's connect": {
    "ru": "Давайте знакомиться",
    "kk": "Байланыс орнатайық"
  },
  "For professional opportunities, projects or a friendly hello, feel free to reach out.": {
    "ru": "По вопросам работы, проектов или просто для знакомства — пишите мне.",
    "kk": "Жұмыс, жобалар немесе жай танысу үшін маған хабарласа аласыз."
  },
  "Find me here": {
    "ru": "Где меня найти",
    "kk": "Байланыс жолдары"
  },
  "Email": {
    "ru": "Электронная почта",
    "kk": "Электрондық пошта"
  },
  "Email opens your mail application. LinkedIn opens in a new tab.": {
    "ru": "Почта откроется в почтовом приложении, LinkedIn — в новой вкладке.",
    "kk": "Электрондық пошта сілтемесі пошта қолданбасын ашады, ал LinkedIn жаңа қойындыда ашылады."
  },
  "Thank you for visiting my little garden. ♡": {
    "ru": "Спасибо, что посетили мой маленький сад. ♡",
    "kk": "Кішкентай бағыма келгеніңізге рақмет. ♡"
  },
  "Contact information for Secret Pixel Garden.": {
    "ru": "Контактная информация Secret Pixel Garden.",
    "kk": "Secret Pixel Garden сайтының байланыс ақпараты."
  },
  "Main navigation": {
    "ru": "Основная навигация",
    "kk": "Негізгі мәзір"
  },
  "Website language": {
    "ru": "Язык сайта",
    "kk": "Сайт тілі"
  },
  "Hobbies & Life | Secret Pixel Garden": {
    "ru": "Увлечения и жизнь | Secret Pixel Garden",
    "kk": "Қызығушылықтарым және өмірім | Secret Pixel Garden"
  },
  "A LITTLE MORE ABOUT ME": {
    "ru": "ЕЩЁ НЕМНОГО ОБО МНЕ",
    "kk": "МЕН ТУРАЛЫ ТАҒЫ БІРАЗ"
  },
  "Life Beyond the Code": {
    "ru": "Жизнь за пределами кода",
    "kk": "Кодтан тыс өмір"
  },
  "There's more to my world than university, projects and lines of code. Here are the little things that make me, me.": {
    "ru": "Мой мир — это не только университет, проекты и строки кода. Вот мелочи, которые делают меня собой.",
    "kk": "Менің әлемім университетпен, жобалармен және кодпен шектелмейді. Мені өзім ететін кішкентай нәрселер осылар."
  },
  "Welcome to another corner of my little garden. ♡": {
    "ru": "Добро пожаловать в ещё один уголок моего сада. ♡",
    "kk": "Бағымның тағы бір бұрышына қош келдіңіз. ♡"
  },
  "01 — THINGS I LOVE": {
    "ru": "01 — ЧТО Я ЛЮБЛЮ",
    "kk": "01 — МЕН ЖАҚСЫ КӨРЕТІН НӘРСЕЛЕР"
  },
  "My Interests": {
    "ru": "Мои интересы",
    "kk": "Қызығушылықтарым"
  },
  "Little passions that bring color, inspiration and joy into my everyday life.": {
    "ru": "Маленькие увлечения, которые наполняют мои будни красками, вдохновением и радостью.",
    "kk": "Күнделікті өміріме сән беріп, шабыт пен қуаныш сыйлайтын қызығушылықтарым."
  },
  "Reading": {
    "ru": "Чтение",
    "kk": "Кітап оқу"
  },
  "I love detective stories, manga and manhwa. Getting lost in a good story is one of my favorite ways to relax.": {
    "ru": "Я люблю детективы, мангу и манхву. Погрузиться в хорошую историю — один из моих любимых способов отдохнуть.",
    "kk": "Детективтерді, манга мен манхваны жақсы көремін. Қызықты оқиғаға ену — сүйікті демалыс тәсілдерімнің бірі."
  },
  "Arts & Crafts": {
    "ru": "Творчество и рукоделие",
    "kk": "Шығармашылық және қолөнер"
  },
  "From drawing to making little handmade accessories, I've always enjoyed creating things with my own hands.": {
    "ru": "От рисования до создания аксессуаров — мне всегда нравилось делать что-то своими руками.",
    "kk": "Сурет салудан шағын аксессуарлар жасауға дейін — өз қолыммен бірдеңе жасағанды ұнатамын."
  },
  "Music": {
    "ru": "Музыка",
    "kk": "Музыка"
  },
  "Music is a little part of almost everything I do. My playlists change with my mood, from soft melodies to energetic songs.": {
    "ru": "Музыка сопровождает почти всё, что я делаю. Мои плейлисты меняются с настроением: от нежных мелодий до энергичных песен.",
    "kk": "Музыка барлық ісіме дерлік серік. Плейлистерім көңіл күйіме қарай нәзік әуендерден жігерлі әндерге ауысады."
  },
  "Style & Inspiration": {
    "ru": "Стиль и вдохновение",
    "kk": "Стиль және шабыт"
  },
  "I enjoy expressing myself through little details, cute accessories and different styles. I love collecting inspiration and finding beauty in everyday things.": {
    "ru": "Мне нравится выражать себя через детали, милые аксессуары и разные стили, собирать идеи и замечать красоту повседневности.",
    "kk": "Ұсақ бөлшектер, сүйкімді аксессуарлар мен түрлі стильдер арқылы өзімді білдіруді, шабыт жинап, күнделікті өмірдің сұлулығын байқауды ұнатамын."
  },
  "Languages & Cultures": {
    "ru": "Языки и культуры",
    "kk": "Тілдер мен мәдениеттер"
  },
  "Learning languages and discovering different cultures make the world feel bigger and more fascinating to me.": {
    "ru": "Изучение языков и знакомство с культурами делают мир шире и интереснее.",
    "kk": "Тіл үйреніп, түрлі мәдениеттермен танысқан сайын әлем маған кең әрі қызықты болып көрінеді."
  },
  "Personal Growth": {
    "ru": "Личностный рост",
    "kk": "Тұлғалық даму"
  },
  "I love setting goals, exploring new ideas and slowly becoming the person I dream of being.": {
    "ru": "Люблю ставить цели, изучать новые идеи и постепенно становиться той, кем мечтаю быть.",
    "kk": "Мақсат қоюды, жаңа идеяларды зерттеуді және армандаған тұлғама біртіндеп айналуды ұнатамын."
  },
  "Life is made of little things that make us happy. ♡": {
    "ru": "Жизнь состоит из мелочей, которые делают нас счастливыми. ♡",
    "kk": "Өмір бізді бақытты ететін кішкентай нәрселерден тұрады. ♡"
  },
  "02 — MY LITTLE SOUNDTRACK": {
    "ru": "02 — МОЙ МАЛЕНЬКИЙ САУНДТРЕК",
    "kk": "02 — МЕНІҢ ШАҒЫН САУНДТРЕГІМ"
  },
  "My Music Corner": {
    "ru": "Мой музыкальный уголок",
    "kk": "Музыкалық бұрышым"
  },
  "A little soundtrack to my everyday life.": {
    "ru": "Маленький саундтрек моих будней.",
    "kk": "Күнделікті өмірімнің шағын саундтрегі."
  },
  "Let's listen to my favorites! ♡": {
    "ru": "Послушаем мои любимые песни! ♡",
    "kk": "Сүйікті әндерімді тыңдайық! ♡"
  },
  "NOW SELECTED · 01 / 08": {
    "ru": "ВЫБРАНО · 01 / 08",
    "kk": "ТАҢДАЛҒАН · 01 / 08"
  },
  "Listen on Spotify ↗": {
    "ru": "Слушать в Spotify ↗",
    "kk": "Spotify-да тыңдау ↗"
  },
  "Opens Spotify in a new tab.": {
    "ru": "Spotify откроется в новой вкладке.",
    "kk": "Spotify жаңа қойындыда ашылады."
  },
  "Enable JavaScript to switch songs, or use the Spotify link above.": {
    "ru": "Включите JavaScript для переключения песен или воспользуйтесь ссылкой Spotify выше.",
    "kk": "Әндерді ауыстыру үшін JavaScript қосыңыз немесе жоғарыдағы Spotify сілтемесін пайдаланыңыз."
  },
  "AI-generated fan art · Unofficial illustrations": {
    "ru": "Фан-арт, созданный ИИ · Неофициальные иллюстрации",
    "kk": "ЖИ жасаған фан-арт · Бейресми иллюстрациялар"
  },
  "Every mood has its own melody. ♡": {
    "ru": "У каждого настроения своя мелодия. ♡",
    "kk": "Әр көңіл күйдің өз әуені бар. ♡"
  },
  "03 — UNIVERSITY MEMORIES": {
    "ru": "03 — УНИВЕРСИТЕТСКИЕ ВОСПОМИНАНИЯ",
    "kk": "03 — УНИВЕРСИТЕТТЕГІ ЕСТЕЛІКТЕР"
  },
  "Student Life": {
    "ru": "Студенческая жизнь",
    "kk": "Студенттік өмір"
  },
  "Little moments from my university journey, one memory at a time.": {
    "ru": "Маленькие моменты моего университетского пути, воспоминание за воспоминанием.",
    "kk": "Университеттегі өмірімнен есте қалған шағын сәттер."
  },
  "I arrived late to my very first programming lecture and sat at the back. I could barely hear anything and felt completely lost. What a beginning!": {
    "ru": "Я опоздала на свою первую лекцию по программированию и села сзади. Почти ничего не слышала и совсем растерялась. Вот это начало!",
    "kk": "Алғашқы бағдарламалау дәрісіне кешігіп, артқы қатарға отырдым. Ештеңе дерлік естімей, абдырап қалдым. Бастамасы қызық болды!"
  },
  "Year 1 · Autumn": {
    "ru": "1 курс · Осень",
    "kk": "1-курс · Күз"
  },
  "My First Programming Lecture": {
    "ru": "Моя первая лекция по программированию",
    "kk": "Алғашқы бағдарламалау дәрісім"
  },
  "▶ Play": {
    "ru": "▶ Воспроизвести",
    "kk": "▶ Ойнату"
  },
  "Enable JavaScript to explore all fourteen memories.": {
    "ru": "Включите JavaScript, чтобы посмотреть все четырнадцать воспоминаний.",
    "kk": "Он төрт естеліктің бәрін көру үшін JavaScript қосыңыз."
  },
  "Every little memory is a part of my growing story. ♡": {
    "ru": "Каждое воспоминание — часть истории моего роста. ♡",
    "kk": "Әрбір естелік — менің қалыптасу жолымның бір бөлігі. ♡"
  },
  "04 — EVERYDAY JOYS": {
    "ru": "04 — ПОВСЕДНЕВНЫЕ РАДОСТИ",
    "kk": "04 — КҮНДЕЛІКТІ ҚУАНЫШТАР"
  },
  "Little Things About Me": {
    "ru": "Мелочи обо мне",
    "kk": "Өзім туралы шағын деректер"
  },
  "Small favorites that make my everyday life a little brighter.": {
    "ru": "Любимые мелочи, которые делают мои будни ярче.",
    "kk": "Күнделікті өміріме қуаныш сыйлайтын сүйікті нәрселерім."
  },
  "Sweet & spicy": {
    "ru": "Сладкое и острое",
    "kk": "Тәтті және ащы"
  },
  "I like sweets that are not too sweet, and spicy food that is not too spicy.": {
    "ru": "Люблю не слишком сладкие сладости и не слишком острую еду.",
    "kk": "Қантты тым көп қоспаған тәттілер мен аса ащы емес тағамдарды ұнатамын."
  },
  "Favorite flowers": {
    "ru": "Любимые цветы",
    "kk": "Сүйікті гүлдер"
  },
  "Lilies are my favorite flowers.": {
    "ru": "Мои любимые цветы — лилии.",
    "kk": "Сүйікті гүлдерім — лалагүлдер."
  },
  "Comfort food": {
    "ru": "Любимая еда",
    "kk": "Сүйікті тағамдар"
  },
  "I love Popeyes, Korean kimchi and Italian pasta. I often cook pasta myself.": {
    "ru": "Люблю Popeyes, корейское кимчи и итальянскую пасту. Часто готовлю пасту сама.",
    "kk": "Popeyes, корей кимчиі мен итальян пастасын жақсы көремін. Пастаны жиі өзім дайындаймын."
  },
  "Animals": {
    "ru": "Животные",
    "kk": "Жануарлар"
  },
  "Cats are my favorite, followed by horses. I think dogs are adorable too, and I used to have one.": {
    "ru": "Больше всего люблю кошек, затем лошадей. Собаки тоже милые, раньше у меня была собака.",
    "kk": "Ең жақсы көретінім — мысықтар, одан кейін жылқылар. Иттер де сүйкімді, бұрын менің итім болған."
  },
  "Seasons": {
    "ru": "Времена года",
    "kk": "Жыл мезгілдері"
  },
  "I love spring and summer, enjoy parts of winter, and am not much of an autumn person.": {
    "ru": "Люблю весну и лето, некоторые моменты зимы, а осень не очень.",
    "kk": "Көктем мен жазды, қыстың кейбір сәттерін жақсы көремін, ал күзді онша ұнатпаймын."
  },
  "Rainy days": {
    "ru": "Дождливые дни",
    "kk": "Жаңбырлы күндер"
  },
  "I do not really like rain, but I love listening to its sound.": {
    "ru": "Не очень люблю дождь, но обожаю слушать его звук.",
    "kk": "Жаңбырды онша ұнатпаймын, бірақ дыбысын тыңдағанды жақсы көремін."
  },
  "Happiness is often hidden in the smallest things. ♡": {
    "ru": "Счастье часто скрывается в самых маленьких вещах. ♡",
    "kk": "Бақыт көбіне ең кішкентай нәрселерде жасырынады. ♡"
  },
  "05 — A FEW QUIRKS": {
    "ru": "05 — НЕСКОЛЬКО ОСОБЕННОСТЕЙ",
    "kk": "05 — БІРНЕШЕ ЕРЕКШЕЛІК"
  },
  "Random Facts": {
    "ru": "Случайные факты",
    "kk": "Өзім туралы қызықты деректер"
  },
  "A few unexpected things that make me, me.": {
    "ru": "Несколько неожиданных фактов, которые делают меня собой.",
    "kk": "Өзіме тән бірнеше қызықты ерекшелік."
  },
  "Productive procrastination": {
    "ru": "Продуктивная прокрастинация",
    "kk": "Өнімді прокрастинация"
  },
  "Before exams, I sometimes end up learning something completely unrelated to the exam.": {
    "ru": "Перед экзаменами иногда начинаю изучать что-то совершенно не связанное с экзаменом.",
    "kk": "Емтихан алдында кейде оған мүлде қатысы жоқ нәрсені үйреніп кетемін."
  },
  "A little pronunciation quirk": {
    "ru": "Особенность произношения",
    "kk": "Айтылу ерекшелігі"
  },
  "Sometimes my Russian “ш” sounds more like “ч”.": {
    "ru": "Иногда моё русское «ш» звучит скорее как «ч».",
    "kk": "Кейде орысша «ш» дыбысым «ч» сияқты естіледі."
  },
  "Somewhere in between": {
    "ru": "Где-то посередине",
    "kk": "Екі мінездің ортасында"
  },
  "My MBTI type is INTP, but I feel more like an ambivert.": {
    "ru": "Мой тип MBTI — INTP, но я чувствую себя скорее амбивертом.",
    "kk": "MBTI типім — INTP, бірақ өзімді амбивертке жақын сезінемін."
  },
  "Curiosity first": {
    "ru": "Любопытство прежде всего",
    "kk": "Қызығушылық бірінші орында"
  },
  "I enjoy experimenting and trying different ways of doing things.": {
    "ru": "Люблю экспериментировать и пробовать разные способы делать вещи.",
    "kk": "Тәжірибе жасап, түрлі тәсілдерді сынағанды ұнатамын."
  },
  "Thanks for exploring this little corner of my world. ♡": {
    "ru": "Спасибо, что исследовали этот уголок моего мира. ♡",
    "kk": "Әлемімнің осы бұрышын аралағаныңызға рақмет. ♡"
  },
  "Explore the little things beyond university and code.": {
    "ru": "Откройте мелочи жизни за пределами университета и кода.",
    "kk": "Университет пен кодтан тыс өмірдің ұсақ-түйектерін ашыңыз."
  },
  "Explore my interests": {
    "ru": "Мои интересы",
    "kk": "Қызығушылықтарымды зерттеу"
  },
  "Favorite artists": {
    "ru": "Любимые исполнители",
    "kk": "Сүйікті орындаушылар"
  },
  "Previous song": {
    "ru": "Предыдущая песня",
    "kk": "Алдыңғы ән"
  },
  "Next song": {
    "ru": "Следующая песня",
    "kk": "Келесі ән"
  },
  "More favorite artists": {
    "ru": "Другие любимые исполнители",
    "kk": "Басқа сүйікті орындаушылар"
  },
  "University memories": {
    "ru": "Университетские воспоминания",
    "kk": "Университет естеліктері"
  },
  "My first programming lecture": {
    "ru": "Моя первая лекция по программированию",
    "kk": "Алғашқы бағдарламалау дәрісім"
  },
  "Previous memory": {
    "ru": "Предыдущее воспоминание",
    "kk": "Алдыңғы естелік"
  },
  "Next memory": {
    "ru": "Следующее воспоминание",
    "kk": "Келесі естелік"
  },
  "Start automatic slideshow": {
    "ru": "Запустить автоматическое слайд-шоу",
    "kk": "Автоматты слайд-шоуды бастау"
  },
  "Choose a memory": {
    "ru": "Выбрать воспоминание",
    "kk": "Естелікті таңдау"
  },
  "My First Campus Photo": {
    "ru": "Моё первое фото кампуса",
    "kk": "Кампустың алғашқы фотосы"
  },
  "After the Exams": {
    "ru": "После экзаменов",
    "kk": "Емтихандардан кейін"
  },
  "Orientation Days": {
    "ru": "Дни ориентации",
    "kk": "Бағдарлау күндері"
  },
  "Preparing for IELTS": {
    "ru": "Подготовка к IELTS",
    "kk": "IELTS-ке дайындық"
  },
  "A Winter View": {
    "ru": "Зимний вид",
    "kk": "Қысқы көрініс"
  },
  "Late Study Sessions": {
    "ru": "Поздние занятия",
    "kk": "Кешкі оқу"
  },
  "A Museum Visit": {
    "ru": "Посещение музея",
    "kk": "Мұражайға бару"
  },
  "Learning Korean": {
    "ru": "Изучение корейского",
    "kk": "Корей тілін үйрену"
  },
  "Graduation Volunteer": {
    "ru": "Волонтёр на выпускном",
    "kk": "Бітіру кешіндегі ерікті"
  },
  "Smart Campus Project": {
    "ru": "Проект Smart Campus",
    "kk": "Smart Campus жобасы"
  },
  "A Little Creative Chaos": {
    "ru": "Немного творческого хаоса",
    "kk": "Аздап шығармашылық бейберекет"
  },
  "A LITTLE CORNER OF THE INTERNET": {
    "ru": "МАЛЕНЬКИЙ УГОЛОК ИНТЕРНЕТА",
    "kk": "ИНТЕРНЕТТІҢ КІШКЕНТАЙ БҰРЫШЫ"
  },
  "Welcome to my world.": {
    "ru": "Добро пожаловать в мой мир.",
    "kk": "Менің әлеміме қош келдіңіз."
  },
  "A little world of learning, creativity and dreams.": {
    "ru": "Маленький мир учёбы, творчества и мечтаний.",
    "kk": "Оқу, шығармашылық және армандардың шағын әлемі."
  },
  "Explore my world ↓": {
    "ru": "Исследовать мой мир ↓",
    "kk": "Менің әлеміммен танысыңыз ↓"
  },
  "01 — MEET THE GARDENER": {
    "ru": "01 — ЗНАКОМСТВО С САДОВНИЦЕЙ",
    "kk": "01 — БАҒБАНМЕН ТАНЫСУ"
  },
  "A little about me": {
    "ru": "Немного обо мне",
    "kk": "Өзім туралы қысқаша"
  },
  "Character coming soon...": {
    "ru": "Персонаж скоро появится...",
    "kk": "Кейіпкер жақында пайда болады..."
  },
  "click me ♡": {
    "ru": "нажми на меня ♡",
    "kk": "мені бас ♡"
  },
  "Hi! Nice to meet you ♡": {
    "ru": "Привет! Приятно познакомиться ♡",
    "kk": "Сәлем! Танысқаныма қуаныштымын ♡"
  },
  "I'm a third-year Information Systems student at Kazakh-British Technical University (KBTU).": {
    "ru": "Я студентка третьего курса специальности «Информационные системы» Казахстанско-Британского технического университета (КБТУ).",
    "kk": "Мен Қазақстан-Британ техникалық университетінің (ҚБТУ) «Ақпараттық жүйелер» мамандығының үшінші курс студентімін."
  },
  "I love learning languages, exploring new things and finding little ways to grow every day.": {
    "ru": "Люблю изучать языки, открывать новое и каждый день находить маленькие возможности для роста.",
    "kk": "Тіл үйренуді, жаңа нәрселерді танып-білуді және күн сайын өзімді дамытуды ұнатамын."
  },
  "This website is a little collection of my interests, experiences, achievements and dreams.": {
    "ru": "Этот сайт — маленькая коллекция моих интересов, опыта, достижений и мечтаний.",
    "kk": "Бұл сайт — қызығушылықтарымның, тәжірибемнің, жетістіктерім мен армандарымның шағын жинағы."
  },
  "I hope you enjoy my website hehe!": {
    "ru": "Надеюсь, вам понравится мой сайт, хе-хе!",
    "kk": "Сайтым сізге ұнайды деп үміттенемін, хе-хе!"
  },
  "02 — ALWAYS GROWING": {
    "ru": "02 — ПОСТОЯННО РАСТУ",
    "kk": "02 — ҮНЕМІ ДАМУ"
  },
  "Learning is my way of growing, one little step at a time.": {
    "ru": "Учёба — мой способ расти, шаг за шагом.",
    "kk": "Білім алу — күн сайын өзімді дамытудың жолы."
  },
  "My Educational Journey": {
    "ru": "Мой образовательный путь",
    "kk": "Білім алу жолым"
  },
  "01 — ROOTS": {
    "ru": "01 — ИСТОКИ",
    "kk": "01 — БАСТАУЫ"
  },
  "Innoverse Private School": {
    "ru": "Частная школа Innoverse",
    "kk": "Innoverse жекеменшік мектебі"
  },
  "Taldykorgan, Kazakhstan": {
    "ru": "Талдыкорган, Казахстан",
    "kk": "Талдықорған, Қазақстан"
  },
  "Where my educational journey began.": {
    "ru": "Здесь начался мой образовательный путь.",
    "kk": "Білім алу жолым осы жерден басталды."
  },
  "A new beginning": {
    "ru": "Новое начало",
    "kk": "Жаңа бастама"
  },
  "UNT score:": {
    "ru": "Баллы ЕНТ:",
    "kk": "ҰБТ нәтижесі:"
  },
  "127 points": {
    "ru": "127 баллов",
    "kk": "127 балл"
  },
  "Admitted to KBTU on a government scholarship.": {
    "ru": "Поступила в КБТУ на государственный грант.",
    "kk": "ҚБТУ-ға мемлекеттік грантпен түстім."
  },
  "03 — 2024–PRESENT": {
    "ru": "03 — 2024–НАСТОЯЩЕЕ ВРЕМЯ",
    "kk": "03 — 2024–ҚАЗІРГІ УАҚЫТ"
  },
  "Kazakh-British Technical University": {
    "ru": "Казахстанско-Британский технический университет",
    "kk": "Қазақстан-Британ техникалық университеті"
  },
  "Information Systems": {
    "ru": "Информационные системы",
    "kk": "Ақпараттық жүйелер"
  },
  "Third-year undergraduate student": {
    "ru": "Студентка третьего курса бакалавриата",
    "kk": "Бакалавриаттың үшінші курс студенті"
  },
  "Still growing...": {
    "ru": "Продолжаю расти...",
    "kk": "Даму үстіндемін..."
  },
  "My Learning Journey": {
    "ru": "Мой путь обучения",
    "kk": "Білім алу жолым"
  },
  "Completed Courses": {
    "ru": "Пройденные курсы",
    "kk": "Оқып аяқтаған пәндерім"
  },
  "The courses that shaped my interests": {
    "ru": "Курсы, сформировавшие мои интересы",
    "kk": "Қызығушылықтарымның қалыптасуына ықпал еткен пәндер"
  },
  "Programming Principles I": {
    "ru": "Принципы программирования I",
    "kk": "Бағдарламалау негіздері I"
  },
  "Discrete Structures": {
    "ru": "Дискретные структуры",
    "kk": "Дискретті құрылымдар"
  },
  "I could spend hours solving problems simply because I enjoyed the process.": {
    "ru": "Я могла часами решать задачи просто потому, что мне нравился процесс.",
    "kk": "Есеп шығару үдерісі ұнағандықтан, сағаттап есеп шығара алатынмын."
  },
  "Databases": {
    "ru": "Базы данных",
    "kk": "Деректер базасы"
  },
  "A demanding instructor motivated me to put ten times more effort into learning.": {
    "ru": "Требовательный преподаватель мотивировал меня учиться в десять раз усерднее.",
    "kk": "Талапшыл оқытушы мені он есе көп күш салуға ынталандырды."
  },
  "Introduction to Machine Learning": {
    "ru": "Введение в машинное обучение",
    "kk": "Машиналық оқытуға кіріспе"
  },
  "The course that sparked my interest in machine learning.": {
    "ru": "Курс, пробудивший мой интерес к машинному обучению.",
    "kk": "Машиналық оқытуға қызығушылығымды оятқан курс."
  },
  "Currently Learning": {
    "ru": "Изучаю сейчас",
    "kk": "Қазір оқып жүрген пәндерім"
  },
  "What I am exploring right now": {
    "ru": "Что я изучаю в данный момент",
    "kk": "Қазір меңгеріп жүрген пәндерім"
  },
  "Advanced Statistics": {
    "ru": "Продвинутая статистика",
    "kk": "Тереңдетілген статистика"
  },
  "My favourite subject right now. Challenging, but incredibly fascinating.": {
    "ru": "Мой любимый предмет сейчас. Сложный, но невероятно интересный.",
    "kk": "Қазіргі сүйікті пәнім. Қиын, бірақ өте қызықты."
  },
  "Basics of Information Systems": {
    "ru": "Основы информационных систем",
    "kk": "Ақпараттық жүйелер негіздері"
  },
  "Cyber Security Fundamentals": {
    "ru": "Основы кибербезопасности",
    "kk": "Киберқауіпсіздік негіздері"
  },
  "Fundamentals of Business for Information Systems": {
    "ru": "Основы бизнеса для информационных систем",
    "kk": "Ақпараттық жүйелерге арналған бизнес негіздері"
  },
  "Software Engineering": {
    "ru": "Программная инженерия",
    "kk": "Бағдарламалық инженерия"
  },
  "World Literature": {
    "ru": "Мировая литература",
    "kk": "Әлем әдебиеті"
  },
  "Future Learning Goals": {
    "ru": "Будущие цели обучения",
    "kk": "Алдағы оқу мақсаттарым"
  },
  "Little steps towards big dreams": {
    "ru": "Маленькие шаги к большим мечтам",
    "kk": "Үлкен армандарға бастайтын шағын қадамдар"
  },
  "Professional Experience": {
    "ru": "Профессиональный опыт",
    "kk": "Кәсіби тәжірибе"
  },
  "After completing my four-year bachelor's degree, I plan to gain three years of professional experience while fulfilling my government scholarship work obligation.": {
    "ru": "После четырёхлетнего бакалавриата планирую получить три года профессионального опыта, выполняя обязательство по отработке государственного гранта.",
    "kk": "Төрт жылдық бакалавриатты аяқтаған соң мемлекеттік грантты өтеу міндетін орындай отырып, үш жыл кәсіби тәжірибе жинауды жоспарлаймын."
  },
  "Chinese Language": {
    "ru": "Китайский язык",
    "kk": "Қытай тілі"
  },
  "Learn Chinese well enough to pursue higher education in the language.": {
    "ru": "Выучить китайский достаточно хорошо, чтобы получать высшее образование на этом языке.",
    "kk": "Жоғары білімді қытай тілінде алатындай деңгейге жету."
  },
  "Master's in Data Science": {
    "ru": "Магистратура по Data Science",
    "kk": "Data Science бойынша магистратура"
  },
  "Study in China, ideally at a university such as Peking University.": {
    "ru": "Учиться в Китае, в идеале в университете вроде Пекинского университета.",
    "kk": "Қытайда, мүмкіндігінше Бейжің университеті сияқты оқу орнында білім алу."
  },
  "Technology & Business": {
    "ru": "Технологии и бизнес",
    "kk": "Технология және бизнес"
  },
  "Explore opportunities at companies like Alibaba and learn how technology and business work together.": {
    "ru": "Изучить возможности в компаниях вроде Alibaba и понять, как взаимодействуют технологии и бизнес.",
    "kk": "Alibaba сияқты компаниялардағы мүмкіндіктерді зерттеп, технология мен бизнестің байланысын түсіну."
  },
  "Giving Back": {
    "ru": "Вклад в развитие страны",
    "kk": "Елге үлес қосу"
  },
  "Bring valuable knowledge and innovative ideas back to Kazakhstan.": {
    "ru": "Привезти ценные знания и инновационные идеи в Казахстан.",
    "kk": "Қазақстанға құнды білім мен инновациялық идеялар әкелу."
  },
  "03 — CONNECTING WORLDS": {
    "ru": "03 — СОЕДИНЯЯ МИРЫ",
    "kk": "03 — ӘЛЕМДЕРДІ БАЙЛАНЫСТЫРУ"
  },
  "Every language opens a door to a new world.": {
    "ru": "Каждый язык открывает дверь в новый мир.",
    "kk": "Әр тіл жаңа әлемге есік ашады."
  },
  "Kazakh": {
    "ru": "Казахский",
    "kk": "Қазақ тілі"
  },
  "Native speaker": {
    "ru": "Родной язык",
    "kk": "Ана тілі"
  },
  "One of my two native languages.": {
    "ru": "Один из двух моих родных языков.",
    "kk": "Екі ана тілімнің бірі."
  },
  "Russian": {
    "ru": "Русский",
    "kk": "Орыс тілі"
  },
  "English": {
    "ru": "Английский",
    "kk": "Ағылшын тілі"
  },
  "A language for learning and exploring.": {
    "ru": "Язык для учёбы и открытий.",
    "kk": "Оқу мен жаңалық ашу тілі."
  },
  "Korean": {
    "ru": "Корейский",
    "kk": "Корей тілі"
  },
  "Beginner": {
    "ru": "Начальный уровень",
    "kk": "Бастапқы деңгей"
  },
  "Discovering a new language and culture.": {
    "ru": "Открываю новый язык и культуру.",
    "kk": "Жаңа тіл мен мәдениетті танып жүрмін."
  },
  "04 — MY LITTLE TOOLBOX": {
    "ru": "04 — МОИ ИНСТРУМЕНТЫ",
    "kk": "04 — МЕНІҢ ҚҰРАЛДАРЫМ"
  },
  "A growing collection of things I use to learn, create and solve problems.": {
    "ru": "Растущая коллекция инструментов для учёбы, творчества и решения задач.",
    "kk": "Оқу, шығармашылық және есептерді шешуге арналған құралдарымның өсіп келе жатқан жинағы."
  },
  "Programming Languages": {
    "ru": "Языки программирования",
    "kk": "Бағдарламалау тілдері"
  },
  "Programming, data analysis and machine learning.": {
    "ru": "Программирование, анализ данных и машинное обучение.",
    "kk": "Бағдарламалау, деректерді талдау және машиналық оқыту."
  },
  "Programming fundamentals and problem solving.": {
    "ru": "Основы программирования и решение задач.",
    "kk": "Бағдарламалау негіздері және есептерді шешу."
  },
  "Object-oriented programming.": {
    "ru": "Объектно-ориентированное программирование.",
    "kk": "Объектіге бағытталған бағдарламалау."
  },
  "Databases & SQL": {
    "ru": "Базы данных и SQL",
    "kk": "Деректер базасы және SQL"
  },
  "Querying relational databases.": {
    "ru": "Запросы к реляционным базам данных.",
    "kk": "Реляциялық деректер базасына сұраныстар."
  },
  "Working with relational databases.": {
    "ru": "Работа с реляционными базами данных.",
    "kk": "Реляциялық деректер базасымен жұмыс."
  },
  "Writing queries and exploring databases.": {
    "ru": "Написание запросов и изучение баз данных.",
    "kk": "Сұраныстар жазу және деректер базасын зерттеу."
  },
  "Managing PostgreSQL databases.": {
    "ru": "Управление базами данных PostgreSQL.",
    "kk": "PostgreSQL деректер базасын басқару."
  },
  "Development Tools": {
    "ru": "Инструменты разработки",
    "kk": "Әзірлеу құралдары"
  },
  "Writing and editing code.": {
    "ru": "Написание и редактирование кода.",
    "kk": "Код жазу және өңдеу."
  },
  "Tracking changes in projects.": {
    "ru": "Отслеживание изменений в проектах.",
    "kk": "Жобалардағы өзгерістерді бақылау."
  },
  "Hosting repositories and collaborating.": {
    "ru": "Хранение репозиториев и совместная работа.",
    "kk": "Репозиторийлерді орналастыру және бірлесіп жұмыс істеу."
  },
  "Testing API requests.": {
    "ru": "Тестирование API-запросов.",
    "kk": "API сұраныстарын тестілеу."
  },
  "Data Science & Analytics": {
    "ru": "Data Science и аналитика",
    "kk": "Data Science және аналитика"
  },
  "Exploring data in interactive notebooks.": {
    "ru": "Исследование данных в интерактивных блокнотах.",
    "kk": "Интерактивті блокноттарда деректерді зерттеу."
  },
  "Managing Python environments.": {
    "ru": "Управление средами Python.",
    "kk": "Python орталарын басқару."
  },
  "AI Tools": {
    "ru": "Инструменты ИИ",
    "kk": "ЖИ құралдары"
  },
  "Learning, brainstorming and coding.": {
    "ru": "Учёба, поиск идей и программирование.",
    "kk": "Оқу, идея іздеу және бағдарламалау."
  },
  "Exploring ideas and reviewing code.": {
    "ru": "Исследование идей и проверка кода.",
    "kk": "Идеяларды зерттеу және кодты тексеру."
  },
  "Learning and exploring ideas.": {
    "ru": "Учёба и исследование идей.",
    "kk": "Оқу және идеяларды зерттеу."
  },
  "Other Tools": {
    "ru": "Другие инструменты",
    "kk": "Басқа құралдар"
  },
  "Creating UML diagrams.": {
    "ru": "Создание UML-диаграмм.",
    "kk": "UML диаграммаларын жасау."
  },
  "Practising computer networking.": {
    "ru": "Практика компьютерных сетей.",
    "kk": "Компьютерлік желілер бойынша тәжірибе."
  },
  "Creating documents, spreadsheets and presentations.": {
    "ru": "Создание документов, таблиц и презентаций.",
    "kk": "Құжаттар, кестелер және презентациялар жасау."
  },
  "Always learning, always growing...": {
    "ru": "Всегда учусь, всегда расту...",
    "kk": "Үнемі оқимын, үнемі дамимын..."
  },
  "05 — LITTLE STEPS, BIG DREAMS": {
    "ru": "05 — МАЛЕНЬКИЕ ШАГИ, БОЛЬШИЕ МЕЧТЫ",
    "kk": "05 — ШАҒЫН ҚАДАМДАР, ҮЛКЕН АРМАНДАР"
  },
  "Not every achievement is a trophy. Sometimes, it's simply becoming a better version of yourself.": {
    "ru": "Не каждое достижение — трофей. Иногда это просто становление лучшей версией себя.",
    "kk": "Жетістік әрдайым жүлдемен өлшенбейді. Кейде өзіңді жетілдірудің өзі — жетістік."
  },
  "01 — THE BEGINNING": {
    "ru": "01 — НАЧАЛО",
    "kk": "01 — БАСТАУ"
  },
  "A new chapter": {
    "ru": "Новая глава",
    "kk": "Жаңа тарау"
  },
  "Getting into KBTU was the beginning of a new chapter in my life and the first step towards my dreams.": {
    "ru": "Поступление в КБТУ стало началом новой главы моей жизни и первым шагом к мечтам.",
    "kk": "ҚБТУ-ға түсу өмірімнің жаңа тарауы және армандарыма алғашқы қадам болды."
  },
  "02 — FINDING MY WAY": {
    "ru": "02 — ПОИСК СВОЕГО ПУТИ",
    "kk": "02 — ӨЗ ЖОЛЫМДЫ ТАБУ"
  },
  "Finding my direction": {
    "ru": "Нахожу своё направление",
    "kk": "Өз бағытымды табу"
  },
  "I overcame my doubts about coding, found my direction in IT and discovered that I genuinely want to grow in this field.": {
    "ru": "Я преодолела сомнения в программировании, нашла своё направление в IT и поняла, что действительно хочу развиваться в этой сфере.",
    "kk": "Бағдарламалауға қатысты күмәнімді жеңіп, IT саласында өз бағытымды таптым және осы салада дамығым келетінін түсіндім."
  },
  "03 — READY TO BLOOM": {
    "ru": "03 — ГОТОВА РАСЦВЕСТИ",
    "kk": "03 — ГҮЛДЕНУГЕ ДАЙЫН"
  },
  "Ready for the next step": {
    "ru": "Готова к следующему шагу",
    "kk": "Келесі қадамға дайынмын"
  },
  "Completing my project and preparing my CV gave me the confidence to start looking for internships and professional opportunities.": {
    "ru": "Завершение проекта и подготовка резюме придали мне уверенности начать искать стажировки и профессиональные возможности.",
    "kk": "Жобамды аяқтау және түйіндеме дайындау маған тағылымдамалар мен кәсіби мүмкіндіктерді іздеуге сенім берді."
  },
  "Growth takes time, and that's okay.": {
    "ru": "Рост требует времени, и это нормально.",
    "kk": "Даму үшін уақыт қажет, бұл — қалыпты нәрсе."
  },
  "06 — FROM IDEAS TO REALITY": {
    "ru": "06 — ОТ ИДЕЙ К РЕАЛЬНОСТИ",
    "kk": "06 — ИДЕЯДАН ШЫНДЫҚҚА"
  },
  "My Projects": {
    "ru": "Мои проекты",
    "kk": "Жобаларым"
  },
  "A little collection of things I’ve created, explored and learned along the way.": {
    "ru": "Маленькая коллекция того, что я создала, исследовала и изучила на своём пути.",
    "kk": "Жолымда жасаған, зерттеген және үйренген дүниелерімнің шағын жинағы."
  },
  "DATABASES": {
    "ru": "БАЗЫ ДАННЫХ",
    "kk": "ДЕРЕКТЕР БАЗАСЫ"
  },
  "Database Design & SQL Analytics": {
    "ru": "Проектирование баз данных и SQL-аналитика",
    "kk": "Деректер базасын жобалау және SQL аналитикасы"
  },
  "Relational databases, SQL queries and transaction management.": {
    "ru": "Реляционные базы данных, SQL-запросы и управление транзакциями.",
    "kk": "Реляциялық деректер базасы, SQL сұраныстары және транзакцияларды басқару."
  },
  "View project": {
    "ru": "Посмотреть проект",
    "kk": "Жобаны көру"
  },
  "DATA SCIENCE": {
    "ru": "НАУКА О ДАННЫХ",
    "kk": "ДЕРЕКТЕР ҒЫЛЫМЫ"
  },
  "Data Science & Machine Learning": {
    "ru": "Data Science и машинное обучение",
    "kk": "Data Science және машиналық оқыту"
  },
  "Exploratory data analysis and machine learning models.": {
    "ru": "Разведочный анализ данных и модели машинного обучения.",
    "kk": "Деректерді бастапқы зерттеу және машиналық оқыту модельдері."
  },
  "SOFTWARE ENGINEERING": {
    "ru": "ПРОГРАММНАЯ ИНЖЕНЕРИЯ",
    "kk": "БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ"
  },
  "A daily baby care planning application.": {
    "ru": "Приложение для планирования ежедневного ухода за малышом.",
    "kk": "Сәбиге күнделікті күтім жасауды жоспарлау қолданбасы."
  },
  "A campus room reservation and availability system.": {
    "ru": "Система бронирования и проверки доступности аудиторий кампуса.",
    "kk": "Кампус бөлмелерін брондау және қолжетімділігін тексеру жүйесі."
  },
  "WEB PROGRAMMING": {
    "ru": "ВЕБ-ПРОГРАММИРОВАНИЕ",
    "kk": "ВЕБ-БАҒДАРЛАМАЛАУ"
  },
  "A creative team project inspired by a pizza ordering website.": {
    "ru": "Творческий командный проект, вдохновлённый сайтом заказа пиццы.",
    "kk": "Пиццаға тапсырыс беру сайтынан шабыт алған шығармашылық топтық жоба."
  },
  "PERSONAL WEBSITE": {
    "ru": "ПЕРСОНАЛЬНЫЙ САЙТ",
    "kk": "ЖЕКЕ САЙТ"
  },
  "My personal website combining creativity, technology and self-expression.": {
    "ru": "Мой персональный сайт, объединяющий творчество, технологии и самовыражение.",
    "kk": "Шығармашылықты, технологияны және өзімді танытуды ұштастыратын жеке сайтым."
  },
  "Every project teaches me something new.": {
    "ru": "Каждый проект учит меня чему-то новому.",
    "kk": "Әр жоба маған жаңа нәрсе үйретеді."
  },
  "Overview": {
    "ru": "Обзор",
    "kk": "Шолу"
  },
  "Designed PostgreSQL schemas, complex queries, indexes, roles and a financial transaction module.": {
    "ru": "Спроектировала схемы PostgreSQL, сложные запросы, индексы, роли и модуль финансовых транзакций.",
    "kk": "PostgreSQL схемаларын, күрделі сұраныстарды, индекстерді, рөлдерді және қаржылық транзакциялар модулін жобаладым."
  },
  "Technologies": {
    "ru": "Технологии",
    "kk": "Технологиялар"
  },
  "What I learned": {
    "ru": "Чему я научилась",
    "kk": "Не үйрендім"
  },
  "Practised transaction isolation, integrity constraints and query performance.": {
    "ru": "Практиковалась в изоляции транзакций, ограничениях целостности и оптимизации запросов.",
    "kk": "Транзакцияларды оқшаулау, тұтастық шектеулері және сұраныс өнімділігі бойынша тәжірибе жинадым."
  },
  "GitHub repository ↗": {
    "ru": "Репозиторий GitHub ↗",
    "kk": "GitHub репозиторийі ↗"
  },
  "Explored Titanic and Chipotle datasets, cleaned data and evaluated Logistic Regression and K-Nearest Neighbors models.": {
    "ru": "Исследовала наборы данных Titanic и Chipotle, очистила данные и оценила модели логистической регрессии и K ближайших соседей.",
    "kk": "Titanic және Chipotle деректер жиындарын зерттеп, деректерді тазалап, логистикалық регрессия мен K жақын көрші модельдерін бағаладым."
  },
  "Python, NumPy; Logistic Regression, KNN; feature scaling": {
    "ru": "Python, NumPy; логистическая регрессия, KNN; масштабирование признаков",
    "kk": "Python, NumPy; логистикалық регрессия, KNN; белгілерді масштабтау"
  },
  "Practised preprocessing, visualization and model evaluation.": {
    "ru": "Практиковалась в предобработке, визуализации и оценке моделей.",
    "kk": "Алдын ала өңдеу, визуализация және модельдерді бағалау бойынша тәжірибе жинадым."
  },
  "A project concept focused on organizing daily baby care.": {
    "ru": "Концепция проекта для организации ежедневного ухода за малышом.",
    "kk": "Сәбиге күнделікті күтімді ұйымдастыруға арналған жоба тұжырымдамасы."
  },
  "A university software engineering practice project focused on campus room booking.": {
    "ru": "Учебный проект по программной инженерии, посвящённый бронированию аудиторий кампуса.",
    "kk": "Кампус бөлмелерін брондауға арналған бағдарламалық инженерия бойынша оқу жобасы."
  },
  "I designed our cat mascot, worked on the presentation and created fun visual elements for our team.": {
    "ru": "Я создала нашего котика-маскота, работала над презентацией и сделала забавные визуальные элементы для команды.",
    "kk": "Командамыздың мысық маскотын жасап, презентациямен жұмыс істеп, көңілді визуалды элементтер әзірледім."
  },
  "Combining creativity, teamwork and web development in a single project.": {
    "ru": "Объединение творчества, командной работы и веб-разработки в одном проекте.",
    "kk": "Шығармашылықты, топтық жұмысты және веб-әзірлеуді бір жобада біріктіру."
  },
  "I designed the visual concept and built the website iteratively with AI-assisted coding and version control.": {
    "ru": "Я разработала визуальную концепцию и поэтапно создала сайт с помощью ИИ и контроля версий.",
    "kk": "Визуалды тұжырымдаманы әзірлеп, ЖИ көмегімен және нұсқаларды бақылау арқылы сайтты кезең-кезеңімен жасадым."
  },
  "Practising responsive design, accessibility and iterative development.": {
    "ru": "Практика адаптивного дизайна, доступности и итеративной разработки.",
    "kk": "Бейімделгіш дизайн, қолжетімділік және итеративті әзірлеу тәжірибесі."
  },
  "Say hello to Tomiris": {
    "ru": "Поздороваться с Томирис",
    "kk": "Томириспен амандасу"
  },
  "Tomiris as a chibi character": {
    "ru": "Томирис в образе чиби",
    "kk": "Томирис чиби бейнесінде"
  },
  "Show full dialogue": {
    "ru": "Показать весь диалог",
    "kk": "Диалогты толық көрсету"
  },
  "Close project": {
    "ru": "Закрыть проект",
    "kk": "Жобаны жабу"
  },
  "Privacy | Secret Pixel Garden": {
    "ru": "Конфиденциальность | Secret Pixel Garden",
    "kk": "Құпиялылық | Secret Pixel Garden"
  },
  "Privacy & ethics": {
    "ru": "Конфиденциальность и этика",
    "kk": "Құпиялылық және этика"
  },
  "A little garden that respects your privacy.": {
    "ru": "Маленький сад, уважающий вашу конфиденциальность.",
    "kk": "Құпиялылығыңызды құрметтейтін шағын бақ."
  },
  "Your privacy matters! Let me explain how this little website works.": {
    "ru": "Ваша конфиденциальность важна! Расскажу, как работает этот сайт.",
    "kk": "Құпиялылығыңыз маңызды! Бұл сайттың қалай жұмыс істейтінін түсіндірейін."
  },
  "About this website": {
    "ru": "Об этом сайте",
    "kk": "Осы сайт туралы"
  },
  "Secret Pixel Garden is a personal educational portfolio created as a university software engineering project.": {
    "ru": "Secret Pixel Garden — персональное учебное портфолио, созданное как университетский проект по программной инженерии.",
    "kk": "Secret Pixel Garden — бағдарламалық инженерия бойынша университеттік жоба ретінде жасалған жеке оқу портфолиосы."
  },
  "Personal information": {
    "ru": "Персональные данные",
    "kk": "Жеке деректер"
  },
  "This website has no registration or contact form. If you email me, I receive the information you choose to send through your email provider and use it to respond to your message. Please avoid sending sensitive information.": {
    "ru": "На сайте нет регистрации или контактной формы. Если вы напишете мне, я получу информацию, которую вы отправите через своего почтового провайдера, и использую её для ответа. Не отправляйте конфиденциальные сведения.",
    "kk": "Сайтта тіркелу немесе байланыс нысаны жоқ. Маған хат жазсаңыз, пошта провайдеріңіз арқылы жіберген ақпаратыңызды алып, жауап беру үшін пайдаланамын. Құпия ақпарат жібермеңіз."
  },
  "Cookies and hosting": {
    "ru": "Cookies и хостинг",
    "kk": "Cookie файлдары және хостинг"
  },
  "The website does not intentionally use advertising cookies or visitor analytics. The hosting provider may process technical information, such as IP addresses and access logs, under its own privacy policy.": {
    "ru": "Сайт намеренно не использует рекламные cookies или аналитику посетителей. Хостинг-провайдер может обрабатывать технические данные, например IP-адреса и журналы доступа, согласно своей политике конфиденциальности.",
    "kk": "Сайт жарнамалық cookie файлдарын немесе келушілер аналитикасын әдейі пайдаланбайды. Хостинг провайдері өз құпиялылық саясатына сәйкес IP мекенжайлары мен кіру журналдары сияқты техникалық ақпаратты өңдеуі мүмкін."
  },
  "External links": {
    "ru": "Внешние ссылки",
    "kk": "Сыртқы сілтемелер"
  },
  "Links to LinkedIn, GitHub and Spotify lead to external services governed by their own privacy policies. This website does not control their data practices.": {
    "ru": "Ссылки на LinkedIn, GitHub и Spotify ведут на внешние сервисы с собственными политиками конфиденциальности. Сайт не контролирует их обработку данных.",
    "kk": "LinkedIn, GitHub және Spotify сілтемелері өз құпиялылық саясаты бар сыртқы қызметтерге апарады. Сайт олардың деректерді өңдеуін бақыламайды."
  },
  "Content and copyright": {
    "ru": "Контент и авторские права",
    "kk": "Мазмұн және авторлық құқық"
  },
  "The portfolio includes personal photographs, credited external materials and AI-assisted illustrations. Artist illustrations are unofficial fan art and do not imply endorsement. Third-party rights remain with their respective owners.": {
    "ru": "Портфолио включает личные фотографии, внешние материалы с указанием авторства и иллюстрации, созданные с помощью ИИ. Изображения артистов — неофициальный фан-арт и не означают их одобрения. Права третьих лиц принадлежат соответствующим правообладателям.",
    "kk": "Портфолиода жеке фотосуреттер, авторлары көрсетілген сыртқы материалдар және ЖИ көмегімен жасалған иллюстрациялар бар. Орындаушылардың суреттері — бейресми фан-арт, олардың қолдауын білдірмейді. Үшінші тарап құқықтары тиісті иелерінде қалады."
  },
  "Privacy requests": {
    "ru": "Запросы о конфиденциальности",
    "kk": "Құпиялылыққа қатысты өтініштер"
  },
  "If you have a concern about personal information, a photograph or attribution, please contact me through the": {
    "ru": "Если у вас есть вопросы о персональных данных, фотографии или авторстве, свяжитесь со мной через",
    "kk": "Жеке деректер, фотосурет немесе авторлық туралы сұрағыңыз болса, маған мына бет арқылы хабарласыңыз:"
  },
  "Contact page": {
    "ru": "страницу контактов",
    "kk": "Байланыс беті"
  },
  "Privacy information for Secret Pixel Garden.": {
    "ru": "Информация о конфиденциальности Secret Pixel Garden.",
    "kk": "Secret Pixel Garden сайтының құпиялылық туралы ақпараты."
  },
  "Pixel character holding a pointer and a book": {
    "ru": "Пиксельный персонаж с указкой и книгой",
    "kk": "Қолында көрсеткіш таяқша мен кітап ұстаған пиксельдік кейіпкер"
  },
  "Hiii! Nice to see you! ♡": {
    "ru": "Привеет! Рада тебя видеть! ♡",
    "kk": "Сәлем! Сені көргеніме қуаныштымын! ♡"
  },
  "Aww, you're making me blush!": {
    "ru": "Ой, ты заставляешь меня краснеть!",
    "kk": "Ой, мені ұялтып жібердің!"
  },
  "Sending you a little love ♡": {
    "ru": "Посылаю тебе немного любви ♡",
    "kk": "Саған бір шымшым жылулық сыйлаймын ♡"
  },
  "Hehe, you found me!": {
    "ru": "Хе-хе, ты меня нашёл!",
    "kk": "Хе-хе, мені таптың!"
  },
  "A little flower for you! ✿": {
    "ru": "Цветочек для тебя! ✿",
    "kk": "Мына гүл саған! ✿"
  },
  "Hehe, you really like clicking me, huh? ♡": {
    "ru": "Хе-хе, тебе нравится нажимать на меня, да? ♡",
    "kk": "Хе-хе, мені басқанды ұнатасың ғой? ♡"
  },
  "My native language and an important part of my cultural identity.": {
    "ru": "Мой родной язык и важная часть моей культурной идентичности.",
    "kk": "Ана тілім және мәдени болмысымның маңызды бөлігі."
  },
  "Growing up bilingual in Kazakhstan, I have spoken Russian since childhood.": {
    "ru": "Я выросла в Казахстане в двуязычной среде и говорю по-русски с детства.",
    "kk": "Қазақстанда екі тілді ортада өстім, орыс тілінде бала кезімнен сөйлеймін."
  },
  "Native-level fluency": {
    "ru": "Владение на уровне родного языка",
    "kk": "Ана тілі деңгейінде еркін сөйлеймін"
  },
  "NOW SELECTED": {
    "ru": "ВЫБРАНО",
    "kk": "ТАҢДАЛҒАН"
  },
  "Ⅱ Pause": {
    "ru": "Ⅱ Пауза",
    "kk": "Ⅱ Кідірту"
  },
  "Pause automatic slideshow": {
    "ru": "Приостановить автоматическое слайд-шоу",
    "kk": "Автоматты слайд-шоуды кідірту"
  },
  "Year 1 · Winter": {
    "ru": "1 курс · Зима",
    "kk": "1-курс · Қыс"
  },
  "Year 2 · Autumn": {
    "ru": "2 курс · Осень",
    "kk": "2-курс · Күз"
  },
  "Year 2 · Winter": {
    "ru": "2 курс · Зима",
    "kk": "2-курс · Қыс"
  },
  "Year 2": {
    "ru": "2 курс",
    "kk": "2-курс"
  },
  "Year 2 · Spring": {
    "ru": "2 курс · Весна",
    "kk": "2-курс · Көктем"
  },
  "After Year 2 · Summer": {
    "ru": "После 2 курса · Лето",
    "kk": "2-курстан кейін · Жаз"
  },
  "Year 3": {
    "ru": "3 курс",
    "kk": "3-курс"
  },
  "Year 3 · Recent": {
    "ru": "3 курс · Недавно",
    "kk": "3-курс · Жақында"
  },
  "My first photo of KBTU. I remember feeling proud that this was finally my university.": {
    "ru": "Моё первое фото КБТУ. Помню, как гордилась тем, что это наконец мой университет.",
    "kk": "ҚБТУ-да түсірген алғашқы фотосуретім. Осы университеттің студенті атанғаныма мақтанғаным есімде."
  },
  "After my first year’s winter exams, the Christmas tree felt like a little celebration of making it through.": {
    "ru": "После зимних экзаменов первого курса ёлка стала маленьким праздником того, что я справилась.",
    "kk": "Бірінші курстың қысқы емтихандарынан кейін шырша қиындықтарды жеңгенімнің шағын мерекесіндей болды."
  },
  "I became an orientation mentor, handed out keychains and showed new students around campus. It was lovely to welcome them.": {
    "ru": "Я стала наставницей на ориентации, раздавала брелоки и показывала первокурсникам кампус. Было приятно их встречать.",
    "kk": "Бағдарлау кезінде тәлімгер болып, брелоктар таратып, жаңа студенттерге кампусты көрсеттім. Оларды қарсы алу өте жағымды болды."
  },
  "Balancing IELTS preparation with university was not easy, but I kept working on both.": {
    "ru": "Совмещать подготовку к IELTS с университетом было непросто, но я продолжала заниматься и тем, и другим.",
    "kk": "IELTS-ке дайындықты университетпен қатар алып жүру оңай болмады, бірақ екеуін де жалғастырдым."
  },
  "After class, I saw these snowy mountains across from campus. A little moment worth remembering.": {
    "ru": "После занятий я увидела эти заснеженные горы напротив кампуса. Маленький момент, который стоит запомнить.",
    "kk": "Сабақтан кейін кампусқа қарсы беттегі қарлы тауларды көрдім. Есте сақтауға тұрарлық шағын сәт."
  },
  "Sometimes I stayed late at university. Even during study sessions, a little Pinterest dessert inspiration found its way onto my tablet.": {
    "ru": "Иногда я задерживалась в университете. Даже во время учёбы на моём планшете появлялись идеи десертов из Pinterest.",
    "kk": "Кейде университетте кешке дейін қалатынмын. Оқу кезінде де планшетіме Pinterest-тен десерт идеялары келіп түсетін."
  },
  "A visit to an art museum was a lovely change of scenery from lectures and assignments.": {
    "ru": "Посещение художественного музея стало приятной сменой обстановки после лекций и заданий.",
    "kk": "Өнер мұражайына бару дәрістер мен тапсырмалардан кейін жағымды өзгеріс болды."
  },
  "I studied Korean alongside my toughest semester. It was challenging, but I really wanted to keep learning.": {
    "ru": "Я изучала корейский в самый сложный семестр. Было трудно, но я очень хотела продолжать.",
    "kk": "Ең қиын семестрімде корей тілін оқыдым. Қиын болды, бірақ үйренуді жалғастырғым келді."
  },
  "For our web programming team project, we made DaDa Pizza, a playful reference to Dodo Pizza. I designed our cat mascot, slides and memes!": {
    "ru": "Для командного проекта по веб-программированию мы создали DaDa Pizza — шутливую отсылку к Dodo Pizza. Я сделала котика-маскота, слайды и мемы!",
    "kk": "Веб-бағдарламалау бойынша топтық жобамызда Dodo Pizza-ға әзіл сілтеме ретінде DaDa Pizza жасадық. Мен мысық маскотын, слайдтар мен мемдерді әзірледім!"
  },
  "I helped direct graduates and their parents at the graduation ceremony. It was hot and tiring, but such an interesting experience.": {
    "ru": "На выпускном я помогала направлять выпускников и их родителей. Было жарко и утомительно, но очень интересно.",
    "kk": "Бітіру рәсімінде түлектер мен ата-аналарына бағыт көрсеттім. Ыстық әрі шаршататын, бірақ өте қызықты тәжірибе болды."
  },
  "In a software engineering lecture, we discussed ikigai and takumi. Those ideas made me think about purpose and the craft of doing things well.": {
    "ru": "На лекции по программной инженерии обсуждали икигай и такуми. Эти идеи заставили меня задуматься о предназначении и мастерстве.",
    "kk": "Бағдарламалық инженерия дәрісінде икигай мен такуми туралы талқыладық. Бұл идеялар мақсат пен істі шебер орындау туралы ойландырды."
  },
  "We stayed two or three extra hours working on our Smart Campus Room Booking System. Our joke? As late as possible, instead of as soon as possible.": {
    "ru": "Мы оставались ещё на два-три часа, работая над Smart Campus Room Booking System. Наша шутка: как можно позже вместо как можно скорее.",
    "kk": "Smart Campus Room Booking System жобасымен жұмыс істеп, қосымша екі-үш сағат қалдық. Әзіліміз: мүмкіндігінше тез емес, мүмкіндігінше кеш."
  },
  "My desk got wonderfully messy while I worked with rhinestones for a club event. A little creative chaos is part of my student life too!": {
    "ru": "На моём столе царил чудесный беспорядок, пока я работала со стразами для мероприятия клуба. Творческий хаос — тоже часть моей студенческой жизни!",
    "kk": "Клуб іс-шарасына страздармен жұмыс істегенде үстелімде керемет бейберекет орнады. Шағын шығармашылық хаос та студенттік өмірімнің бөлігі!"
  },
  "Book Animal Farm beside a tablet case and earphones.": {
    "ru": "Книга «Скотный двор» рядом с чехлом планшета и наушниками.",
    "kk": "Планшет қабы мен құлаққап жанындағы «Мал қорасы» кітабы."
  },
  "Pencil sketches of a koi and flowers beside colorful craft gems.": {
    "ru": "Карандашные рисунки карпа кои и цветов рядом с разноцветными стразами.",
    "kk": "Түрлі түсті тастар жанындағы кои балығы мен гүлдердің қарындаш суреттері."
  },
  "Phone with a pastel illustrated case and white earphones.": {
    "ru": "Телефон с пастельным чехлом и белыми наушниками.",
    "kk": "Пастель түсті суретті қабы бар телефон және ақ құлаққап."
  },
  "Black bag decorated with cat charms and a pink accessory.": {
    "ru": "Чёрная сумка с подвесками-котиками и розовым аксессуаром.",
    "kk": "Мысық салпыншақтары мен қызғылт аксессуары бар қара сөмке."
  },
  "Turquoise bus on a street lined with flowering cherry trees in Jeju.": {
    "ru": "Бирюзовый автобус на улице с цветущей сакурой на Чеджу.",
    "kk": "Чеджуда гүлдеген шие ағаштары бар көшедегі көгілдір автобус."
  },
  "Study desk with a tablet, handwritten notes and stationery": {
    "ru": "Учебный стол с планшетом, рукописными заметками и канцелярией",
    "kk": "Планшет, қолжазба жазбалар және кеңсе құралдары бар оқу үстелі"
  },
  "JVKE on Spotify (opens new tab)": {
    "ru": "JVKE в Spotify (новая вкладка)",
    "kk": "JVKE Spotify-да (жаңа қойынды)"
  },
  "CORTIS on Spotify (opens new tab)": {
    "ru": "CORTIS в Spotify (новая вкладка)",
    "kk": "CORTIS Spotify-да (жаңа қойынды)"
  },
  "The Neighbourhood on Spotify (opens new tab)": {
    "ru": "The Neighbourhood в Spotify (новая вкладка)",
    "kk": "The Neighbourhood Spotify-да (жаңа қойынды)"
  },
  "JENNIE on Spotify (opens new tab)": {
    "ru": "JENNIE в Spotify (новая вкладка)",
    "kk": "JENNIE Spotify-да (жаңа қойынды)"
  },
  "Shawn Mendes on Spotify (opens new tab)": {
    "ru": "Shawn Mendes в Spotify (новая вкладка)",
    "kk": "Shawn Mendes Spotify-да (жаңа қойынды)"
  },
  "The Weeknd on Spotify (opens new tab)": {
    "ru": "The Weeknd в Spotify (новая вкладка)",
    "kk": "The Weeknd Spotify-да (жаңа қойынды)"
  },
  "ROSÉ on Spotify (opens new tab)": {
    "ru": "ROSÉ в Spotify (новая вкладка)",
    "kk": "ROSÉ Spotify-да (жаңа қойынды)"
  },
  "LISA on Spotify (opens new tab)": {
    "ru": "LISA в Spotify (новая вкладка)",
    "kk": "LISA Spotify-да (жаңа қойынды)"
  },
  "The website does not intentionally use advertising cookies or visitor analytics. The hosting provider may process technical information, such as IP addresses and access logs, under its own privacy policy. The selected website language is stored locally in your browser.": {
    "ru": "Сайт намеренно не использует рекламные cookies или аналитику посетителей. Хостинг-провайдер может обрабатывать технические данные, например IP-адреса и журналы доступа, согласно своей политике конфиденциальности. Выбранный язык сайта хранится локально в браузере.",
    "kk": "Сайт жарнамалық cookie файлдарын немесе келушілер аналитикасын әдейі пайдаланбайды. Хостинг провайдері өз құпиялылық саясатына сәйкес IP мекенжайлары мен кіру журналдары сияқты техникалық ақпаратты өңдеуі мүмкін. Таңдалған сайт тілі браузерде жергілікті сақталады."
  },
  "One of the most challenging yet enjoyable courses of my first year.": {
    "ru": "Один из самых сложных, но увлекательных предметов первого курса.",
    "kk": "Бірінші курстағы ең қиын, бірақ қызықты пәндердің бірі."
  }
};
let lang = 'en';
try { lang = localStorage.getItem('garden-language') || 'en'; } catch {}
const requested = new URLSearchParams(location.search).get('lang');
if (requested && ['en','ru','kk'].includes(requested)) { lang=requested; try { localStorage.setItem('garden-language',lang); } catch {} }
if (!['en','ru','kk'].includes(lang)) lang='en';
const normalize = s => s.trim().replace(/\s+/g,' ');
window.gardenT = s => dictionary[normalize(s)]?.[lang] || s;
document.documentElement.lang = lang;
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let node;
while ((node=walker.nextNode())) {
 if (node.parentElement.closest('script,style,code')) continue;
 const original=node.nodeValue, translated=window.gardenT(original);
 if (translated!==original) node.nodeValue=original.match(/^\s*/)[0]+translated+original.match(/\s*$/)[0];
}
document.title=window.gardenT(document.title);
document.querySelectorAll('[alt],[title],[aria-label],[placeholder],meta[name="description"]').forEach(el=>{
 for(const attr of ['alt','title','aria-label','placeholder','content']) if(el.hasAttribute(attr)) el.setAttribute(attr,window.gardenT(el.getAttribute(attr)));
});
try { const y=sessionStorage.getItem('garden-scroll'); if(y!==null){sessionStorage.removeItem('garden-scroll'); window.addEventListener('load',()=>window.scrollTo(0,Number(y)),{once:true});} } catch {}
const select=document.querySelector('#language');
if(select){
 select.querySelectorAll('option').forEach(o=>o.disabled=false);
 select.value=lang;
 select.addEventListener('change',()=>{
 const next = select.value;
 if (!['en','ru','kk'].includes(next) || next === lang) return;
 try { sessionStorage.setItem('garden-scroll',String(window.scrollY)); } catch {}
 try { localStorage.setItem('garden-language',next); } catch {}
 const url = new URL(location.href);
 url.searchParams.set('lang',next);
 location.replace(url.href);
 });
}
})();
