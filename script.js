
/* =================================
   ТАЙМЕР ДО НОВОГО ГОДА
================================= */

function updateCountdown() {
    const now = new Date();

    const newYear = new Date(
        now.getFullYear() + 1,
        0, 1, 0, 0, 0
    );

    const difference = newYear - now;

    const values = {
        days: Math.floor(difference / 86400000),
        hours: Math.floor(difference / 3600000) % 24,
        minutes: Math.floor(difference / 60000) % 60,
        seconds: Math.floor(difference / 1000) % 60
    };

    for (const key in values) {
        document.getElementById(key).textContent =
            String(values[key]).padStart(2, "0");
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =================================
   СНЕГОПАД
================================= */

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let snowOpacity = 1;
let snowTarget = 1;
let flakes = [];

function resizeSnow() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    createFlakes();
}

function createFlakes() {
    flakes = [];

    const amount = Math.floor(
        window.innerWidth * window.innerHeight / 4000
    );

    for (let i = 0; i < amount; i++) {
        flakes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 2.8 + 0.5,
            speed: Math.random() * 0.8 + 0.3,
            drift: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.5 + 0.4,
            phase: Math.random() * Math.PI * 2
        });
    }
}

function drawSnow() {
    ctx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    snowOpacity += (snowTarget - snowOpacity) * 0.025;

    if (snowOpacity < 0.002) snowOpacity = 0;
    if (snowOpacity > 0.998) snowOpacity = 1;

    if (snowOpacity > 0) {
        flakes.forEach(flake => {
            flake.phase += 0.015;

            const movement = Math.sin(flake.phase) * 0.3;

            ctx.beginPath();

            ctx.arc(
                flake.x,
                flake.y,
                flake.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(255,255,255,${
                flake.opacity * snowOpacity
            })`;

            ctx.fill();

            flake.y += flake.speed;
            flake.x += flake.drift + movement;

            if (flake.y > window.innerHeight + 5) {
                flake.y = -5;
                flake.x = Math.random() * window.innerWidth;
            }

            if (flake.x > window.innerWidth) {
                flake.x = 0;
            }

            if (flake.x < 0) {
                flake.x = window.innerWidth;
            }
        });
    }

    requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", resizeSnow);

resizeSnow();
drawSnow();


/* Переключатель снега */

const snowButton = document.getElementById("snowButton");

snowButton.addEventListener("click", () => {
    snowTarget = snowTarget === 1 ? 0 : 1;

    snowButton.innerHTML = snowTarget === 1
        ? '<span>03</span> Выключить снег <span class="arrow">✳</span>'
        : '<span>03</span> Включить снег <span class="arrow">✳</span>';
});


/* =================================
   МОДАЛЬНЫЕ ОКНА
================================= */

function openModal(id) {
    document.getElementById(id).classList.add("active");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("active");
}


/* Открытие окон */

document.getElementById("letterButton").addEventListener(
    "click",
    () => openModal("letterModal")
);

document.getElementById("wishButton").addEventListener(
    "click",
    () => openModal("wishModal")
);


/* Закрытие кнопками */

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        closeModal(button.dataset.close);
    });
});


/* Закрытие при нажатии на затемнение */

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });
});


/* Закрытие клавишей Escape */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal").forEach(modal => {
            modal.classList.remove("active");
        });
    }
});


/* =================================
   ЗАГАДАТЬ ЖЕЛАНИЕ
================================= */

const wishForm = document.getElementById("wishForm");
const wishInput = document.getElementById("wishInput");
const wishResult = document.getElementById("wishResult");

wishForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!wishInput.value.trim()) return;

    wishResult.textContent =
        "Твоё желание отправилось к звёздам. " +
        "Пусть оно обязательно сбудется! ✳";

    wishResult.classList.add("show");

    wishInput.value = "";
});



/* =================================
   ИНТЕРАКТИВНАЯ ЗВЕЗДА
================================= */

const starButton = document.getElementById("starButton");
const starMessage = document.getElementById("starMessage");

const wishes = [
    "Пусть впереди будет много счастливых дней!",
    "Желаю исполнения самой заветной мечты!",
    "Пусть рядом всегда будут близкие люди.",
    "Пусть этот год принесёт что-то удивительное!",
    "Желаю побольше радости и поменьше забот!",
    "Пусть всё задуманное обязательно получится!",
    "Не переставай верить в чудеса!"
];

let previousWish = -1;
let moving = false;


/* Выбор нового пожелания */

function getRandomWish() {
    let index;

    do {
        index = Math.floor(Math.random() * wishes.length);
    } while (index === previousWish);

    previousWish = index;

    return wishes[index];
}


/* Вычисление новой позиции */

function getStarPosition() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const starSize = starButton.offsetWidth || 58;

    // Звезда появляется только справа
    const minX = width * 0.72;
    const maxX = width - starSize - 25;

    const x = maxX > minX
        ? minX + Math.random() * (maxX - minX)
        : Math.max(10, width - starSize - 15);

    const minY = 130;
    const maxY = Math.max(minY, height - starSize - 100);

    const y = minY + Math.random() * (maxY - minY);

    return {
        x: x + window.scrollX,
        y: y + window.scrollY
    };
}


/* Размещение пожелания рядом со звездой */

function positionMessage(starX, starY) {
    const messageWidth = starMessage.offsetWidth || 230;
    const messageHeight = starMessage.offsetHeight || 70;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    let x = starX - window.scrollX;
    let y = starY - window.scrollY;

    // Сначала пробуем поставить пожелание слева
    let messageX = x - messageWidth - 18;

    // Если слева недостаточно места — ставим справа
    if (messageX < 10) {
        messageX = x + starButton.offsetWidth + 18;
    }

    // Если справа тоже недостаточно места — ставим сверху
    if (messageX + messageWidth > screenWidth - 10) {
        messageX = x - messageWidth / 2 + starButton.offsetWidth / 2;
        y -= messageHeight + 20;
    }

    messageX = Math.max(
        10,
        Math.min(messageX, screenWidth - messageWidth - 10)
    );

    y = Math.max(
        10,
        Math.min(y, screenHeight - messageHeight - 10)
    );

    starMessage.style.left = (messageX + window.scrollX) + "px";
    starMessage.style.top = (y + window.scrollY) + "px";
}


/* Первоначальное расположение */


function placeStar() {
    if (window.innerWidth <= 700) return;

    const position = getStarPosition();

    starButton.style.left = position.x + "px";
    starButton.style.top = position.y + "px";
}

placeStar();

window.addEventListener("resize", () => {
    if (window.innerWidth <= 700) {
        starMessage.classList.remove("show");
        return;
    }

    placeStar();
});


/* Нажатие на звезду */

starButton.addEventListener("click", () => {
    if (window.innerWidth <= 700) return;
    if (moving) return;

    moving = true;

    // Плавно скрываем предыдущее пожелание
    starMessage.classList.remove("show");

    setTimeout(() => {
        // Выбираем новое пожелание
        starMessage.textContent = getRandomWish();

        // Вычисляем новую позицию звезды
        const position = getStarPosition();

        starButton.style.left = position.x + "px";
        starButton.style.top = position.y + "px";

        // Ставим пожелание рядом с новой позицией
        positionMessage(position.x, position.y);

        // Показываем пожелание
        requestAnimationFrame(() => {
            starMessage.classList.add("show");
        });

        moving = false;

    }, 300);
});


/* При изменении размера окна */

window.addEventListener("resize", () => {
    const position = getStarPosition();

    starButton.style.left = position.x + "px";
    starButton.style.top = position.y + "px";

    starMessage.classList.remove("show");
});
