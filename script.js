// Ждем полной загрузки страницы
document.addEventListener('DOMContentLoaded', function() {

    // --- Получаем элементы со страницы ---
    const gifImage = document.getElementById('mainGif');
    const messageBox = document.getElementById('messageBox');
    const showMessageBtn = document.getElementById('showMessageBtn');
    const flowersContainer = document.getElementById('flowersContainer');
    const bouquetFlowers = document.getElementById('bouquetFlowers');
    const bouquetPlaceholder = document.getElementById('bouquetPlaceholder');
    const resetGameBtn = document.getElementById('resetGameBtn');

    // --- Массив с цветами (символы эмодзи) ---
    const flowers = ['🌷', '🌹', '🌸', '🌼', '🌻', '🌺', '💐', '🌿', '🌱', '🌸'];

    // --- Состояние игры (какие цветы уже в букете) ---
    let collectedFlowers = [];

    // --- 1. Интерактив с гифкой (показываем сообщение при клике) ---
    function showWishMessage() {
        // Убираем класс hidden, чтобы показать сообщение
        messageBox.classList.remove('hidden');

        // Добавляем эффект "встряски" гифке для веселья
        gifImage.style.transform = 'scale(1.1)';
        setTimeout(() => {
            gifImage.style.transform = 'scale(1)';
        }, 300);

        // Маленькое конфетти (имитация)
        confettiEffect();
    }

    // Функция для имитации конфетти (простая версия)
    function confettiEffect() {
        for(let i = 0; i < 5; i++) {
            setTimeout(() => {
                // Создаем временное сообщение
                const flash = document.createElement('div');
                flash.textContent = '✨💖✨';
                flash.style.position = 'fixed';
                flash.style.top = Math.random() * 100 + '%';
                flash.style.left = Math.random() * 100 + '%';
                flash.style.fontSize = '3rem';
                flash.style.pointerEvents = 'none';
                flash.style.zIndex = '1000';
                flash.style.transition = 'opacity 1s';
                document.body.appendChild(flash);
                setTimeout(() => {
                    flash.style.opacity = '0';
                    setTimeout(() => flash.remove(), 1000);
                }, 300);
            }, i * 200);
        }
    }

    // Навешиваем обработчик на гифку
    gifImage.addEventListener('click', showWishMessage);

    // Дублируем на кнопку (на случай если гифку не заметят)
    showMessageBtn.addEventListener('click', showWishMessage);

    // --- 2. Функции для игры "Собери букет" ---

    // Отрисовка доступных цветов
    function renderFlowers() {
        flowersContainer.innerHTML = ''; // Очищаем контейнер

        flowers.forEach((flower, index) => {
            const flowerButton = document.createElement('button');
            flowerButton.classList.add('flower-item');
            flowerButton.textContent = flower;
            flowerButton.dataset.index = index; // запоминаем индекс
            flowerButton.dataset.flower = flower;

            // Если цветок уже собран, делаем кнопку неактивной
            if (collectedFlowers.includes(flower)) {
                flowerButton.disabled = true;
            }

            // Обработчик клика на цветок
            flowerButton.addEventListener('click', function() {
                const selectedFlower = this.dataset.flower;

                // Добавляем цветок в букет, если его там еще нет
                if (!collectedFlowers.includes(selectedFlower)) {
                    collectedFlowers.push(selectedFlower);
                }

                // Обновляем отображение букета и кнопок
                updateBouquet();
                renderFlowers(); // перерисовываем цветы, чтобы деактивировать нажатую кнопку
            });

            flowersContainer.appendChild(flowerButton);
        });
    }

    // Обновление отображения букета
    function updateBouquet() {
        // Очищаем контейнер букета
        bouquetFlowers.innerHTML = '';

        if (collectedFlowers.length === 0) {
            // Если букет пуст, показываем плейсхолдер
            bouquetPlaceholder.classList.remove('hidden');
        } else {
            // Если есть цветы, скрываем плейсхолдер и выводим цветы
            bouquetPlaceholder.classList.add('hidden');

            collectedFlowers.forEach(flower => {
                const flowerSpan = document.createElement('span');
                flowerSpan.textContent = flower;
                flowerSpan.style.fontSize = '3.5rem';
                flowerSpan.style.filter = 'drop-shadow(0 4px 4px #faa)';
                bouquetFlowers.appendChild(flowerSpan);
            });
        }
    }

    // Сброс игры (начать новый букет)
    function resetGame() {
        collectedFlowers = []; // очищаем массив собранных цветов
        updateBouquet();       // обновляем отображение букета
        renderFlowers();       // перерисовываем активные кнопки цветов

        // Небольшая анимация сброса
        bouquetFlowers.style.transform = 'scale(0.9)';
        setTimeout(() => {
            bouquetFlowers.style.transform = 'scale(1)';
        }, 200);
    }

    // --- 3. Инициализация игры ---
    renderFlowers();
    updateBouquet();

    // --- 4. Обработчик на кнопку сброса ---
    resetGameBtn.addEventListener('click', resetGame);

    // --- 5. Добавим немного весеннего настроения (случайные цветы фона) ---
    function createFloatingFlowers() {
        for (let i = 0; i < 6; i++) {
            const flower = document.createElement('div');
            flower.textContent = ['🌸', '🌼', '🌷', '🌺'][Math.floor(Math.random() * 4)];
            flower.style.position = 'fixed';
            flower.style.left = Math.random() * 100 + '%';
            flower.style.bottom = '-50px';
            flower.style.fontSize = (Math.random() * 30 + 20) + 'px';
            flower.style.opacity = '0.3';
            flower.style.pointerEvents = 'none';
            flower.style.zIndex = '-1';
            flower.style.transition = 'bottom 15s linear, transform 10s linear';
            flower.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(flower);

            // Анимация подъема
            setTimeout(() => {
                flower.style.bottom = '110%';
                flower.style.transform = `rotate(${Math.random() * 720}deg)`;
            }, 100);

            // Удаляем цветок после завершения анимации
            setTimeout(() => {
                flower.remove();
            }, 16000);
        }
    }

    // Запускаем появление плавающих цветов каждые 3 секунды
    setInterval(createFloatingFlowers, 3000);
    // Сразу запустим пару цветов
    setTimeout(createFloatingFlowers, 100);
    setTimeout(createFloatingFlowers, 1500);

}); // Конец DOMContentLoaded