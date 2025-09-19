document.addEventListener('DOMContentLoaded', function () {
  // Данные для слайдов
  const slidesData = [
    {
      bylo: {
        text: "РУЧНАЯ ОБРАБОТКА ЗАЯВОК И ЛИДОВ ИЗ РАЗНЫХ КАНАЛОВ",
        image: "assets/slides/bylo-1.jpg"
      },
      stalo: {
        text: "ИНТЕГРАЦИЯ С CRM И АВТОМАТИЧЕСКАЯ ПРОДАЖА + ВЫДАЧА ДОСТУПА",
        image: "assets/slides/stalo-1.jpg"
      }
    },
    {
      bylo: {
        text: "ЧЕЛОВЕК РАССЫЛАЕТ НАПОМИНАНИЯ И ССЫЛКИ НА ОПЛАТУ",
        image: "assets/slides/bylo-2.jpg"
      },
      stalo: {
        text: "ИНТЕГРАЦИЯ С ПЛАТЕЖНЫМИ СИСТЕМАМИ И КАССАМИ - ПОЛНАЯ АВТОМАТИЗАЦИЯ",
        image: "assets/slides/stalo-2.jpg"
      }
    },
    {
      bylo: {
        text: "ЧЕЛОВЕК ВРУЧНУЮ ДАЁТ И ОТКЛЮЧАЕТ ДОСТУПЫ",
        image: "assets/slides/bylo-3.jpg"
      },
      stalo: {
        text: "СИСТЕМА ДОСТУПА ПОЛНОСТЬЮ АВТОМАТИЗИРОВАНА",
        image: "assets/slides/stalo-3.jpg"
      }
    },
    {
      bylo: {
        text: "ЧЕЛОВЕК ВРУЧНУЮ МОДЕРИРУЕТ СООБЩЕСТВО",
        image: "assets/slides/bylo-4.jpg"
      },
      stalo: {
        text: "БОТ УБИРАЕТ СПАМЕРОВ И НЕАКТИВНЫЕ АККАУНТЫ",
        image: "assets/slides/stalo-4.jpg"
      }
    },
    {
      bylo: {
        text: "ЭКСКЛЮЗИВНЫЕ ВИДЕОМАТЕРИАЛЫ СКАЧИВАЮТ И СЛИВАЮТ",
        image: "assets/slides/bylo-5.jpg"
      },
      stalo: {
        text: "СОБСТВЕННАЯ ЗАЩИЩЕННАЯ ПЛАТФОРМА ДЛЯ ВИДЕОКОНТЕНТА",
        image: "assets/slides/stalo-5.jpg"
      }
    },
    {
      bylo: {
        text: "ЧЕЛОВЕК ВРУЧНУЮ ПОДДЕРЖИВАЕТ АКТИВНОСТЬ В СООБЩЕСТВЕ",
        image: "assets/slides/bylo-6.jpg"
      },
      stalo: {
        text: "РАБОТАЮЩИЕ «ИЗ КОРОБКИ» ИГРЫ, АКТИВНОСТИ И РОЗЫГРЫШИ",
        image: "assets/slides/stalo-6.jpg"
      }
    },
    {
      bylo: {
        text: "РУЧНАЯ СОРТИРОВКА БАЗЫ ПОДПИСЧИКОВ",
        image: "assets/slides/bylo-7.jpg"
      },
      stalo: {
        text: "АВТОМАТИЧЕСКАЯ СЕГМЕНТАЦИЯ БАЗЫ",
        image: "assets/slides/stalo-7.jpg"
      }
    },
    {
      bylo: {
        text: "ЧЕЛОВЕК ВЕДЕТ АНАЛИТИКУ В EXCEL",
        image: "assets/slides/bylo-8.jpg"
      },
      stalo: {
        text: "ВСЯ ИНФОРМАЦИЯ В РЕАЛЬНОМ ВРЕМЕНИ В ДАШБОРДЕ",
        image: "assets/slides/stalo-8.jpg"
      }
    },
    {
      bylo: {
        text: "ЗАРПЛАТЫ КОМАНДЫ СЖИРАЮТ ВСЮ МАРЖУ",
        image: "assets/slides/bylo-9.jpg"
      },
      stalo: {
        text: "ОДНА ПОДПИСКА ПОЗВОЛИТ УРЕЗАТЬ ФОТ НА 50%",
        image: "assets/slides/stalo-9.jpg"
      }
    },
    {
      bylo: {
        text: "ЕСЛИ ВСЕ ДЕЛАЮТ РОБОТЫ, ЧТО ОСТАЕТСЯ ЧЕЛОВЕКУ?",
        image: "assets/slides/bylo-10.jpg"
      },
      stalo: {
        text: "ГЕНЕРИРОВАТЬ НОВЫЕ ИДЕИ И ДОБИВАТЬСЯ БОЛЬШЕГО!",
        image: "assets/slides/stalo-10.jpg"
      }
    }
  ];

  // Элементы DOM
  const loader = document.querySelector('.loader');
  const screens = document.querySelectorAll('.screen');
  const menuScreen = document.getElementById('menu-screen');
  const textScreen = document.getElementById('text-screen');
  const gameScreen = document.getElementById('game-screen');
  const finalScreen = document.getElementById('final-screen');
  const joinBtn = document.getElementById('join-btn');
  const startBtn = document.getElementById('start-btn');
  const progressFill = document.getElementById('progress-fill');
  const slideContainer = document.querySelector('.slide-container');
  const qrCode = document.getElementById('qr-code');
  const appContainer = document.getElementById('app');

  // Переменные состояния
  let currentSlideIndex = 0;
  let currentState = 'bylo'; // 'bylo' или 'stalo'

  // Функция показа экрана
  function showScreen(screen) {
    screens.forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
  }

  // Создание слайдов
  function createSlides() {
    slideContainer.innerHTML = '';
    slidesData.forEach((slide, index) => {
      // Создаем контейнер для пары слайдов (БЫЛО / СТАЛО)
      const slidePair = document.createElement('div');
      slidePair.className = 'slide-pair';
      slidePair.style.display = index === 0 ? 'block' : 'none';

      // Слайд "БЫЛО"
      const byloSlide = document.createElement('div');
      byloSlide.className = 'slide slide-bylo';
      byloSlide.innerHTML = `
                <img src="${slide.bylo.image}" alt="Было" class="slide-image" onerror="this.style.display='none'">
                <div class="slide-text">${slide.bylo.text}</div>
                <button class="nav-btn nav-btn-bylo next-btn">
                    <svg viewBox="0 0 24 24">
                        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                </button>
            `;

      // Слайд "СТАЛО"
      const staloSlide = document.createElement('div');
      staloSlide.className = 'slide slide-stalo';
      staloSlide.style.display = 'none';

      // Для последнего слайда особая кнопка
      if (index === slidesData.length - 1) {
        staloSlide.innerHTML = `
                    <img src="${slide.stalo.image}" alt="Стало" class="slide-image" onerror="this.style.display='none'">
                    <div class="slide-text">${slide.stalo.text}</div>
                    <button class="btn btn-want final-btn">ХОЧУ ТАК ЖЕ</button>
                `;
      } else {
        staloSlide.innerHTML = `
                    <img src="${slide.stalo.image}" alt="Стало" class="slide-image" onerror="this.style.display='none'">
                    <div class="slide-text">${slide.stalo.text}</div>
                    <button class="nav-btn nav-btn-stalo next-btn">
                        <svg viewBox="0 0 24 24">
                            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                        </svg>
                    </button>
                `;
      }

      slidePair.appendChild(byloSlide);
      slidePair.appendChild(staloSlide);
      slideContainer.appendChild(slidePair);
    });

    // Добавляем кнопку "Заново" на финальный экран
    const restartBtn = document.createElement('button');
    restartBtn.className = 'btn btn-primary';
    restartBtn.textContent = 'ЗАНОВО';
    restartBtn.style.marginTop = '20px';
    restartBtn.addEventListener('click', restartGame);
    document.querySelector('.final-content').appendChild(restartBtn);

    // Назначаем обработчики событий
    initEventHandlers();
  }

  // Инициализация обработчиков событий
  function initEventHandlers() {
    // Обработчики для кнопок "Далее"
    document.querySelectorAll('.next-btn').forEach(btn => {
      btn.addEventListener('click', nextStep);
    });

    // Обработчик для кнопки "ХОЧУ ТАК ЖЕ"
    document.querySelector('.final-btn')?.addEventListener('click', showFinalScreen);

    // Обработчики для основных кнопок
    joinBtn.addEventListener('click', () => showScreen(textScreen));
    startBtn.addEventListener('click', startGame);
    qrCode.addEventListener('click', () => {
      window.location.href = 'http://activeusers.ru/?utm_source=game1';
    });
  }

  // Начать игру
  function startGame() {
    showScreen(gameScreen);
    currentSlideIndex = 0;
    currentState = 'bylo';
    updateProgress();
    showCurrentSlide();
  }

  // Следующий шаг
  function nextStep() {
    if (currentState === 'bylo') {
      // Переходим от БЫЛО к СТАЛО в текущем слайде
      currentState = 'stalo';
      updateProgress(); // Обновляем прогресс здесь, чтобы он менялся при переходе к "Стало"
      showCurrentSlide();
    } else {
      // Переходим к следующему слайду
      currentState = 'bylo';
      currentSlideIndex++;
      if (currentSlideIndex < slidesData.length) {
        updateProgress();
        showCurrentSlide();
      } else {
        // Если это был последний слайд, показываем финальный экран
        showFinalScreen();
      }
    }
  }

  // Показать текущий слайд
  function showCurrentSlide() {
    // Скрываем все пары слайдов
    document.querySelectorAll('.slide-pair').forEach(pair => {
      pair.style.display = 'none';
    });

    // Показываем текущую пару
    const currentPair = document.querySelectorAll('.slide-pair')[currentSlideIndex];
    currentPair.style.display = 'block';

    // Показываем правильное состояние (БЫЛО или СТАЛО)
    const byloSlide = currentPair.querySelector('.slide-bylo');
    const staloSlide = currentPair.querySelector('.slide-stalo');

    if (currentState === 'bylo') {
      byloSlide.style.display = 'flex';
      staloSlide.style.display = 'none';
    } else {
      byloSlide.style.display = 'none';
      staloSlide.style.display = 'flex';
    }
  }

  // Обновление прогресс-бара
  function updateProgress() {
    // Всего шагов: 9 слайдов * 2 состояния (Было/Стало) = 18 шагов.
    // Текущий прогресс: (индекс слайда * 2) + (1 если "Стало", иначе 0)
    let totalSteps = slidesData.length * 2;
    let currentStep = (currentSlideIndex * 2) + (currentState === 'stalo' ? 1 : 0);
    // На последнем "Стало" (currentStep = 18) прогресс должен быть 100%.
    let progress = Math.min((currentStep / totalSteps) * 100, 100);
    progressFill.style.width = `${progress}%`;
  }

  // Показать финальный экран
  function showFinalScreen() {
    showScreen(finalScreen);
  }

  // Перезапустить игру
  function restartGame() {
    showScreen(menuScreen);
  }

  // --- УСТАНОВКА ВИДЕОФОНА ---
  function setupVideoBackground() {
    // Создаем элемент видео
    const videoBg = document.createElement('video');
    videoBg.id = 'hellfire-bg';
    videoBg.className = 'hellfire-bg';

    // Настраиваем атрибуты
    videoBg.setAttribute('autoplay', '');
    videoBg.setAttribute('muted', '');
    videoBg.setAttribute('loop', '');
    videoBg.setAttribute('playsinline', ''); // Важно для iOS

    // Добавляем источник видео
    const source = document.createElement('source');
    source.src = 'assets/menu/hellfire-bg.webm';
    source.type = 'video/webm';
    videoBg.appendChild(source);

 // Создаем источник для WebM
    const sourceWebM = document.createElement('source');
    sourceWebM.src = 'assets/menu/hellfire-bg.webm';
    sourceWebM.type = 'video/webm';

    // СОЗДАЕМ НОВЫЙ ИСТОЧНИК ДЛЯ MP4
    const sourceMP4 = document.createElement('source');
    sourceMP4.src = 'assets/menu/hellfire-bg.mp4';
    sourceMP4.type = 'video/mp4';

    // Добавляем оба источника в видео
    videoBg.appendChild(sourceWebM);
    videoBg.appendChild(sourceMP4); // Добавляем MP4

    // ДОБАВЛЯЕМ ОБРАБОТЧИК ОШИБОК
    videoBg.addEventListener('error', function(e) {
        console.error('Ошибка загрузки видеофона:', e.target.error);
        // Можно, например, показать статичный фон вместо видео
        // document.body.style.backgroundImage = 'url("assets/menu/fallback-bg.jpg")';
    });

    // Добавляем fallback-текст
    videoBg.textContent = 'Ваш браузер не поддерживает видео.';

    // Добавляем видео на страницу
    appContainer.prepend(videoBg);
  }
  // --- КОНЕЦ ЗАМЕНЫ ФОНА ---

  // Инициализация приложения
  function initApp() {
    // Устанавливаем видеофон
    setupVideoBackground();

    // Создание слайдов
    createSlides();

    // Скрыть loader через 2 секунды
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
        showScreen(menuScreen);
      }, 500);
    }, 2000);
  }

  // Запуск приложения
  initApp();
});