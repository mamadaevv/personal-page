(function () {
  'use strict';

  var translations = {
    'Николай Мамадаев — продуктовый дизайнер': 'Nikolay Mamadaev — Product Designer', 'Николай Мамадаев': 'Nikolay Mamadaev',
    'К основному содержимому': 'Skip to main content', 'Навыки': 'Skills', 'Опыт работы': 'Experience',
    'Портфолио': 'Portfolio', 'Активность': 'Elsewhere', 'Контакты': 'Contact', 'Ещё разделы': 'More sections',
    'Акцентный цвет': 'Accent color', 'Оттенок акцента': 'Accent shade', 'Тема': 'Theme', 'Скругление углов': 'Corner radius',
    'Типографика': 'Typography', 'Фон страницы': 'Page background', 'Вкл': 'On', 'Выкл': 'Off',
    'Создаю интерфейсы для продуктов': 'I design product interfaces', '10+ лет опыта': '10+ years of experience',
    'Продуктовое мышление': 'Product thinking', 'Дизайн-системы': 'Design systems', 'Менторство и наставничество': 'Mentoring and coaching',
    'AI инструменты и вайбкодинг': 'AI tools and vibe coding', 'Написать мне': 'Get in touch',
    'Смотреть портфолио': 'View portfolio', 'Резюме': 'Resume', 'Николай М:': 'Nikolay M:',
    'Платформа для работы с AI': 'AI platform', 'Интерфейс для обучения и использования AI‑моделей в бизнес‑процессах: работа с данными, сценариями автоматизации и Smart OCR.': 'An interface for training and using AI models in business processes, including data, automation workflows and Smart OCR.',
    'Графический редактор Lunacy': 'Lunacy graphics editor',
    'Работа над интерфейсом Lunacy в команде Icons8: user flow, сложные прототипы, улучшение функциональности и интерфейсной логики.': 'Worked on the Lunacy interface with the Icons8 team: user flows, complex prototypes, and improvements to features and interaction logic.',
    'Игровой движок MANU': 'MANU game engine',
    'Редизайн и развитие интерфейса игрового движка: новая концепция работы, обновлённая визуальная система и проработка сотен сложных пользовательских сценариев.': 'Redesigned and evolved the game engine interface, introducing a new workflow concept, refreshed visual system and hundreds of detailed user flows.',
    'Мобильное приложение для сети клиник': 'Mobile app for a clinic network',
    'Дизайн мобильного приложения для записи к врачам и работы с медицинскими услугами. Фокус на простом пользовательском пути, понятной навигации и быстром доступе к нужным действиям.': 'Designed a mobile app for booking doctor appointments and accessing healthcare services, focusing on a clear journey, simple navigation and quick access to key actions.',
    'Веб-панель для оркестрации автоматизаций': 'Web dashboard for automation orchestration',
    'Веб-кабинет оркестратора Primo RPA: проекты, запуск и контроль RPA-роботов. Редизайн ключевых экранов под продакшен без остановки релизов.': 'Primo RPA orchestrator web app for projects, launching and monitoring RPA bots. Redesigned key screens for production without pausing releases.',
    'Концепт сервиса распределения задач': 'Task allocation service concept',
    'Продуктовый концепт сервиса для постановки, распределения и отслеживания задач, с акцентом на прозрачность процессов и удобство командной работы.': 'A product concept for creating, assigning and tracking tasks, with an emphasis on process transparency and smooth teamwork.',
    'Таск-трекер для бек-офис системы': 'Task tracker for a back-office system',
    'Интерфейс для планирования и распределения задач в операционном отделе: общий пул, личный ToDo, обзор по исполнителям; вкладки, фильтры, доска / список / таблица, Drag&Drop.': 'An operations task-planning interface with a shared pool, personal to-do list and assignee overview, plus tabs, filters and board, list and table views with drag and drop.',
    'Интерфейс для планирования и распределения задач в операционном отделе: общий пул, личный ToDo, обзор по исполнителям; вкладки, фильтры, виды доска / список / таблица, Drag&Drop.': 'An operations task-planning interface with a shared pool, personal to-do list and assignee overview, plus tabs, filters and board, list and table views with drag and drop.',
    'Колоночный вид — плагин для Obsidian': 'Columns View — an Obsidian plugin',
    'Интерфейс для многоколоночной работы с заметками: удобная навигация, фильтрация и настройка колончатого отображения прямо в редакторе Obsidian.': 'A multi-column workspace for notes, with easy navigation, filtering and column layout controls right in the Obsidian editor.',
    'Люблю делать разные мини-проекты или делиться чем-то полезным с миром.': 'I enjoy making small projects and sharing useful things.',
    'Выкладываю полезные файлы и плагины для сообщества.': 'Useful files and plugins for the community.',
    'Красивые картинки с элементами интерфейсов.': 'Visual explorations of interface elements.',
    'Дизайн не пицца': 'Design Is Not Pizza',
    'Мой канал про дизайн. Посты на тему продуктового дизайна и полезные ссылки.': 'My channel about product design, with useful links and notes.',
    'В моём опыте есть и запуск первых версий продукта с нуля, и развитие уже зрелых решений, где важно не сломать привычный сценарий, а аккуратно улучшить его.': 'My experience spans launching products from scratch and evolving mature solutions, where the goal is to improve the experience without disrupting familiar workflows.',
    'Ниже я собрал примеры задач от бизнеса и то, как я их решал': 'Here are examples of business challenges and how I approached them.',
    'Продуктовый подход и логика в интерфейсах': 'Product thinking and interface logic',
    'Сделать сложный продукт понятнее, чтобы пользователи доходили до ключевых действий.': 'Make a complex product easier to understand so people can reach key actions.',
    'Анализирую путь пользователя и убираю шаги, которые не помогают ему продвинуться к цели.': 'I analyze user journeys and remove steps that do not help people reach their goals.',
    'Проектирую флоу так, чтобы в каждом шаге было понятно, что происходит и что делать дальше.': 'I design flows so each step makes it clear what is happening and what to do next.',
    'Делаю так, чтобы даже сложный функционал выглядел естественно, использовал знакомые паттерны и привычные элементы интерфейса.': 'I make complex features feel intuitive by using familiar patterns and interface elements.',
    'Улучшить первые шаги в продукте и подвести человека к первой ценности.': 'Improve onboarding and help people reach value sooner.',
    'Убираю всё, что отвлекает от первого результата: лишние шаги, необязательные поля, второстепенные детали.': 'I remove distractions from the first successful outcome: extra steps, optional fields and secondary details.',
    'Заменяю длинные объяснения небольшими подсказками в момент, когда они действительно нужны без длинных туров и сложных инструкций.': 'I replace long explanations with timely hints, avoiding lengthy tours and complicated instructions.',
    'Снизить нагрузку на техподдержку за счёт интерфейса.': 'Reduce support requests through better interface design.',
    'Собираю частые обращения и на их основе упрощаю сценарий и интерфейс так, чтобы человек мог решить вопрос самостоятельно.': 'I review common support requests and simplify flows so people can solve issues on their own.',
    'Связать интерфейс с целями продукта, а не только с набором фич.': 'Connect the interface to product goals, not just a list of features.',
    'Начинаю с того, какую задачу бизнеса и пользователя мы решаем, и уже под это собираю сценарии и интерфейс.': 'I start with the business and user problem, then shape the flows and interface around it.',
    'Перевожу проблемы в сценариях в понятные гипотезы и помогаю продакту выбрать, что действительно даёт эффект.': 'I turn flow problems into clear hypotheses and help product teams prioritize what will make a difference.',
    'Дизайн‑системы и консистентность': 'Design systems and consistency',
    'Привести несколько продуктов или модулей к единому виду и логике.': 'Bring multiple products or modules into a consistent visual language and logic.',
    'Собираю общий UI‑kit и базовые принципы, которые можно использовать во всех продуктах.': 'I create a shared UI kit and core principles that work across products.',
    'Выделяю повторяющиеся паттерны и свожу их к одной системе, вместо десятка похожих решений.': 'I identify recurring patterns and unify them instead of maintaining many near-duplicates.',
    'Перевожу разрозненные решения в общую дизайн‑систему, чтобы ей было удобно пользоваться и дизайнерам, и разработчикам.': 'I bring scattered decisions into one design system that is practical for both designers and developers.',
    'Сделать интерфейс так, чтобы его можно было спокойно расширять и не городить костыли.': 'Build interfaces that can grow without accumulating fragile workarounds.',
    'Формулирую простые дизайн‑принципы и правила использования компонентов.': 'I define clear design principles and component usage rules.',
    'Настраиваю структуру дизайн‑системы так, чтобы её было реально поддерживать и дополнять новыми паттернами.': 'I structure design systems so teams can maintain them and add new patterns over time.',
    'Навести порядок в интерфейсах, которые долго росли кусками.': 'Bring consistency to interfaces that have grown piecemeal over time.',
    'Объединяю похожие решения в общие компоненты и паттерны, убираю дубли и случайные отличия.': 'I consolidate similar solutions into shared components and patterns, removing duplication and accidental differences.',
    'Слежу за тем, чтобы интерфейс выглядел аккуратно и современно: читаемая типографика, иерархия, акценты без визуального шума.': 'I keep interfaces clear and current with readable typography, strong hierarchy and focused accents.',
    'Обновить внешний вид продукта, чтобы он не выглядел устаревшим на фоне конкурентов.': 'Refresh a product so it does not feel dated next to competitors.',
    'Начинаю с часто используемых экранов и элементов, чтобы эффект был заметен и для пользователей, и для бизнеса.': 'I start with frequently used screens and components so the impact is visible to users and the business.',
    'Подстраиваю этапы обновления под текущую дорожную карту и работу разработки, чтобы не ломать привычные сценарии и релизы.': 'I fit the redesign into the roadmap and development work without disrupting familiar flows or releases.',
    'Настраиваю базовый стиль: типографика, цвет, отступы — чтобы интерфейс выглядел аккуратно и современно.': 'I refine the foundations — typography, color and spacing — for a clean, modern interface.',
    'Исследования, метрики и аналитика': 'Research, metrics and analytics',
    'Получить реальную картину поведения пользователей, а не полагаться на догадки команды.': 'Understand how people actually behave instead of relying on team assumptions.',
    'Общаюсь с пользователями: смотрю, как они решают свои задачи в продукте и что делают на каждом шаге.': 'I talk with users and observe how they complete tasks at each step.',
    'Перевожу выводы из исследований в конкретные изменения в интерфейсе и сценариях.': 'I turn research findings into concrete changes to interfaces and flows.',
    'Убедиться, что ключевые сценарии работают, прежде чем выкатывать их в прод.': 'Make sure key flows work before they go live.',
    'Готовлю простые сценарии юзабилити‑тестов под реальные задачи пользователей.': 'I prepare straightforward usability tests around real user tasks.',
    'Понимать, как изменения в интерфейсе влияют на ключевые метрики продукта.': 'Understand how interface changes affect key product metrics.',
    'Помогаю описать ключевые события и воронки, которые отражают реальные шаги пользователя.': 'I help define events and funnels that reflect real user journeys.',
    'Смотрю на метрики вместе с реальными сценариями использования и предлагаю, что в интерфейсе поменять, чтобы людям было проще и продукт работал лучше.': 'I combine metrics with real usage patterns to identify interface changes that make the product easier to use and more effective.',
    'Развитие команды дизайнеров и наставничество': 'Design team growth and mentoring',
    'Выстроить понятные процессы внутри дизайн-команды.': 'Build clear processes within a design team.',
    'Ввожу регулярные дизайн‑ревью с разбором реализованных задач, где каждый может получить полезную экологичную обратную связь.': 'I run regular design reviews where teams discuss shipped work and share constructive feedback.',
    'Договариваюсь о шаблоне постановки задачи и прозрачных критериях приёмки, чтобы всем было ясно, когда задачу считать действительно законченой.': 'I establish a task brief template and clear acceptance criteria so everyone knows when work is complete.',
    'Настраиваю порядок работ, который позволяет выполнять как плановые задачи, так и "горящие".': 'I organize work so teams can handle planned tasks as well as urgent requests.',
    'Сделать так, чтобы дизайн, продукт и разработка работали как одна команда, а не три отдельных лагеря.': 'Help design, product and engineering work as one team.',
    'Беру на себя роль связующего: обсуждаю сценарии с продактом, ограничения — с разработкой и фиксирую решения в интерфейсе.': 'I connect the teams: discuss flows with product, constraints with engineering, and capture decisions in the interface.',
    'Нанять и вырастить продуктовых дизайнеров для работы над сложным продуктом.': 'Hire and grow product designers for complex products.',
    'Помогаю сформировать необходимые требования к кандидату.': 'I help define the skills and experience needed for the role.',
    'Участвую в отборе: проверяю, как кандидат работает со сценариями, ограничениями и сложными кейсами.': 'I take part in hiring and assess how candidates handle flows, constraints and complex cases.',
    'Выстраиваиваю интервью так, чтобы можно было оценить ход мысли и используемые инструменты.': 'I structure interviews to understand how candidates think and what tools they use.',
    'Настраиваю онбординг через реальные задачи и регулярные разборы, чтобы дизайнер быстрее разобрался в продукте и начал приносить пользу.': 'I use real tasks and regular reviews in onboarding so designers can learn the product and contribute sooner.',
    'Провожу регулярные созвоны один на один с дизайнерами: разбираем решения, точки роста и следующие шаги.': 'I hold regular one-to-ones to discuss decisions, growth areas and next steps.',
    'Февраль 2023 — Ноябрь 2025': 'February 2023 — November 2025', '2 года 10 месяцев': '2 years 10 months',
    'Платформа для автоматизации бизнес‑процессов с комплексом продуктов: студией для создания роботов, оркестратором для их управления, Idea Hub для отбора процессов и AI‑серверами для работы с моделями и распознаванием данных.': 'A business process automation platform with tools for building and managing bots, selecting processes in Idea Hub, and running AI models and data recognition.',
    'Июль 2022 — Январь 2023': 'July 2022 — January 2023', '7 месяцев': '7 months',
    'Векторный редактор для UI/UX и веб‑дизайна с поддержкой Sketch‑файлов, встроенной библиотекой иконок/фото/иллюстраций и набором AI‑инструментов для ускорения рутинных задач.': 'A vector editor for UI/UX and web design, with Sketch file support, a built-in library of icons, photos and illustrations, and AI tools for routine tasks.',
    'Январь 2019 — Декабрь 2021': 'January 2019 — December 2021', '3 года': '3 years',
    'No-code/low-code платформа для создания 2D и 3D игр без необходимости писать код.': 'A no-code/low-code platform for creating 2D and 3D games.',
    'Октябрь 2017 — Декабрь 2018': 'October 2017 — December 2018', '1 год 3 месяца': '1 year 3 months',
    'Защищённый мессенджер с end‑to‑end шифрованием и отсутствием хранения сообщений на серверах, сфокусированный на максимальной приватности пользователей.': 'A secure messenger focused on user privacy, with end-to-end encryption and no message storage on servers.',
    'Июль 2016 — Октябрь 2017': 'July 2016 — October 2017', '1 год 4 месяца': '1 year 4 months',
    'Международная технологическая компания, специализирующаяся на заказной разработке и инженерных решениях для крупных корпоративных клиентов.': 'An international technology company delivering custom software and engineering solutions for enterprise clients.',
    'Июнь 2015 — Июнь 2016': 'June 2015 — June 2016', '1 год 1 месяц': '1 year 1 month',
    'Студия разработки мобильных и веб‑приложений под ключ для бизнеса и предпринимателей.': 'A studio building turnkey mobile and web apps for businesses and entrepreneurs.',
    'Показать все': 'Show all', 'Отвечу сегодня': 'I usually reply today', 'ВКонтакте': 'VK', 'Стабильный коннект': 'A reliable connection',
    'Яндекс': 'Yandex', 'Да, тут тоже можно': 'You can reach me here too', 'Почта': 'Email', 'Скопировать адрес': 'Copy email address',
    'Дизайн и разработка сайта — Николай Мамадаев': 'Designed and built by Nikolay Mamadaev',
    'Политика cookie': 'Cookie policy', 'Старая версия сайта': 'Previous version of the site',
    'Новая версия сайта': 'New version of the site',
    'Сайт использует cookie для комфортной работы. Подробнее — в': 'This site uses cookies to work smoothly. Read more in the',
    'политике cookie': 'cookie policy', 'Принять': 'Accept'
  };

  var originalByEnglish = Object.create(null);
  Object.keys(translations).forEach(function (ru) { originalByEnglish[translations[ru]] = ru; });

  function getLanguage() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get('lang');
    if (fromUrl === 'en' || fromUrl === 'ru') return fromUrl;
    try {
      var stored = localStorage.getItem('lang');
      if (stored === 'en' || stored === 'ru') return stored;
    } catch (e) {}
    return 'ru';
  }

  function swapText(language) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var value = node.nodeValue;
      var trimmed = value.trim();
      if (!trimmed) continue;
      var key = trimmed.replace(/\s+/g, ' ');
      var replacement = language === 'en' ? translations[key] : originalByEnglish[key];
      if (replacement) node.nodeValue = value.replace(trimmed, replacement);
    }
    document.documentElement.lang = language;
    document.title = language === 'en' ? translations['Николай Мамадаев — продуктовый дизайнер'] : 'Николай Мамадаев — продуктовый дизайнер';
    var labels = {
      'К основному содержимому': 'Skip to main content',
      'На главную': 'Home',
      'Разделы страницы': 'Page sections',
      'Ключевые компетенции': 'Core competencies',
      'Primo RPA — открыть сайт компании': 'Primo RPA — open company website',
      'Icons8 (Lunacy) — открыть сайт компании': 'Icons8 (Lunacy) — open company website',
      'MANU Video Game Maker — открыть сайт компании': 'MANU Video Game Maker — open company website',
      'AEGEES — открыть сайт компании': 'AEGEES — open company website',
      'Orion Innovation (ex MERA) — открыть сайт компании': 'Orion Innovation (ex MERA) — open company website',
      'SpaceshipApps — открыть сайт компании': 'SpaceshipApps — open company website',
      'Скопировать адрес электронной почты в буфер обмена': 'Copy email address to clipboard'
    };
    document.querySelectorAll('[aria-label]').forEach(function (element) {
      var label = element.getAttribute('aria-label');
      if (language === 'en' && labels[label]) element.setAttribute('aria-label', labels[label]);
      else if (language === 'ru') {
        Object.keys(labels).some(function (ru) {
          if (labels[ru] === label) { element.setAttribute('aria-label', ru); return true; }
          return false;
        });
      }
    });
    var description = document.querySelector('meta[name="description"]');
    if (description && language === 'en') description.content = 'Product designer with 10+ years of experience building digital products, interfaces and design systems.';
    if (description && language === 'ru') description.content = 'Продуктовый дизайнер и вайбкодер с опытом более 10 лет. Проектирую цифровые продукты, интерфейсы и дизайн‑системы, совмещая UX, no-code и код для аккуратных рабочих решений.';
    var button = document.querySelector('[data-legacy-lang-toggle]');
    if (button) { button.textContent = language === 'en' ? 'RU' : 'EN'; button.setAttribute('aria-label', language === 'en' ? 'Переключить язык на русский' : 'Switch language to English'); }
    document.querySelectorAll('a[href*="/old-site/"]').forEach(function (link) {
      try { var url = new URL(link.href); url.searchParams.set('lang', language); link.href = url.href; } catch (e) {}
    });
    var newSiteLink = document.querySelector('[data-new-site-link]');
    if (newSiteLink) {
      try {
        var newSiteUrl = new URL(newSiteLink.href, window.location.href);
        newSiteUrl.searchParams.set('lang', language);
        newSiteLink.href = newSiteUrl.pathname + newSiteUrl.search + newSiteUrl.hash;
      } catch (e) {}
    }
  }

  function applyLanguage(language) {
    var url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState({}, '', url.toString());
    try { localStorage.setItem('lang', language); } catch (e) {}
    swapText(language);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var language = getLanguage();
    swapText(language);
    var button = document.querySelector('[data-legacy-lang-toggle]');
    if (button) button.addEventListener('click', function () { applyLanguage(document.documentElement.lang === 'en' ? 'ru' : 'en'); });
  });
})();
