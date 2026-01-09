// Обратный отсчет до свадьбы
function updateCountdown() {
    const weddingDate = new Date('June 6, 2026 09:30:00').getTime();
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;
    
    if (timeLeft < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        document.querySelector('.countdown-bar').innerHTML = '<div class="countdown-container"><div style="font-size: 1.2rem;">🎉 Свадьба состоялась! 🎉</div></div>';
        return;
    }
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Запуск таймера каждую секунду
updateCountdown(); // Сразу запускаем
setInterval(updateCountdown, 1000); // Обновляем каждую секунду

// Анимации при прокрутке
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Наблюдаем за всеми секциями
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Обработка формы RSVP
document.getElementById('rsvp-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Простая валидация
    const name = document.getElementById('name').value;
    const contacts = document.getElementById('contacts').value;
    const attendance = document.querySelector('input[name="attendance"]:checked');
    
    if (!name || !contacts || !attendance) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    // Здесь будет отправка на сервер
    // Для демо показываем модальное окно
    document.getElementById('successModal').style.display = 'flex';
    
    // Сбрасываем форму
    this.reset();
});

// Закрытие модального окна
document.querySelector('.close-modal').addEventListener('click', function() {
    document.getElementById('successModal').style.display = 'none';
});

document.getElementById('closeModalBtn').addEventListener('click', function() {
    document.getElementById('successModal').style.display = 'none';
});

// Закрытие модального окна при клике вне его
window.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const countdownHeight = document.querySelector('.countdown-bar').offsetHeight;
            const targetPosition = targetElement.offsetTop - countdownHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Добавляем классы для анимации при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем класс для анимации герой-секции
    document.querySelector('.hero').classList.add('animated');
    
    // Инициализация анимаций для всех секций
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // Функция для анимации при скролле
    function checkScroll() {
        document.querySelectorAll('.section').forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Проверяем при загрузке и при скролле
    checkScroll();
    window.addEventListener('scroll', checkScroll);
});