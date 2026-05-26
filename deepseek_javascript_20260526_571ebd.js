/**
 * Currency Recognizer - Основной модуль приложения
 * @module app
 * @description Управляет поиском и отображением валют
 * 
 * @author Your Name
 * @version 1.0.0
 * @license MIT
 */

'use strict';

// ==================== Класс приложения ====================
class CurrencyRecognizer {
    constructor() {
        // DOM элементы
        this.searchInput = document.getElementById('searchInput');
        this.resultsContainer = document.getElementById('resultsContainer');
        this.clearButton = document.getElementById('clearButton');
        this.resultsCount = document.getElementById('resultsCount');
        this.statsElement = document.getElementById('stats');
        
        // Состояние приложения
        this.currentResults = [];
        this.debounceTimer = null;
        this.DEBOUNCE_DELAY = 300; // мс
        
        // Инициализация
        this.init();
    }
    
    /**
     * Инициализация приложения
     */
    init() {
        this.bindEvents();
        this.showInitialState();
        this.searchInput.focus();
    }
    
    /**
     * Привязка обработчиков событий
     */
    bindEvents() {
        this.searchInput.addEventListener('input', (e) => this.handleInput(e));
        this.searchInput.addEventListener('keydown', (e) => this.handleKeydown(e));
        this.clearButton.addEventListener('click', () => this.clearSearch());
        
        // Закрытие результатов при клике вне области поиска
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-box') && !e.target.closest('.results-container')) {
                // Опционально: скрывать результаты
            }
        });
    }
    
    /**
     * Обработка ввода текста
     * @param {Event} event - Событие ввода
     */
    handleInput(event) {
        const query = event.target.value;
        
        // Показываем/скрываем кнопку очистки
        this.toggleClearButton(query);
        
        // Дебаунсинг для оптимизации производительности
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.search(query);
        }, this.DEBOUNCE_DELAY);
    }
    
    /**
     * Обработка нажатий клавиш
     * @param {KeyboardEvent} event - Событие клавиатуры
     */
    handleKeydown(event) {
        // Очистка по Escape
        if (event.key === 'Escape') {
            this.clearSearch();
            this.searchInput.blur();
        }
    }
    
    /**
     * Поиск валют по запросу
     * @param {string} query - Поисковый запрос
     */
    search(query) {
        if (!query.trim()) {
            this.showInitialState();
            return;
        }
        
        const results = this.filterCurrencies(query);
        this.currentResults = results;
        this.renderResults(results);
        this.updateStats(results.length);
    }
    
    /**
     * Фильтрация валют по запросу
     * @param {string} query - Поисковый запрос
     * @returns {Array} Отфильтрованный массив валют
     */
    filterCurrencies(query) {
        const searchTerm = query.toLowerCase().trim();
        const searchTerms = searchTerm.split(/\s+/); // Разбиваем на слова
        
        return currencyDatabase.filter(currency => {
            // Создаем массив всех полей для поиска
            const searchableFields = [
                currency.code.toLowerCase(),
                currency.name_ru.toLowerCase(),
                currency.name_en.toLowerCase(),
                currency.country.toLowerCase(),
                ...(currency.keywords || []).map(k => k.toLowerCase())
            ];
            
            // Проверяем, что все слова из запроса найдены хотя бы в одном поле
            return searchTerms.every(term =>
                searchableFields.some(field => field.includes(term))
            );
        }).sort((a, b) => {
            // Сортировка по релевантности
            const aStartsWith = a.name_ru.toLowerCase().startsWith(searchTerm);
            const bStartsWith = b.name_ru.toLowerCase().startsWith(searchTerm);
            
            if (aStartsWith && !bStartsWith) return -1;
            if (!aStartsWith && bStartsWith) return 1;
            
            return a.name_ru.localeCompare(b.name_ru);
        });
    }
    
    /**
     * Отображение результатов поиска
     * @param {Array} currencies - Массив валют для отображения
     */
    renderResults(currencies) {
        // Очищаем контейнер
        this.resultsContainer.innerHTML = '';
        
        if (currencies.length === 0) {
            this.showEmptyState();
            return;
        }
        
        // Создаем и добавляем карточки
        currencies.forEach((currency, index) => {
            const card = this.createCurrencyCard(currency, index);
            this.resultsContainer.appendChild(card);
        });
    }
    
    /**
     * Создание карточки валюты
     * @param {Object} currency - Объект валюты
     * @param {number} index - Индекс для анимации
     * @returns {HTMLElement} DOM элемент карточки
     */
    createCurrencyCard(currency, index) {
        const card = document.createElement('div');
        card.className = 'currency-card';
        card.style.animationDelay = `${index * 50}ms`;
        card.setAttribute('role', 'listitem');
        
        // Добавляем индикатор криптовалюты
        const cryptoBadge = currency.isCrypto 
            ? '<span class="crypto-badge" title="Криптовалюта">🔗</span>' 
            : '';
        
        card.innerHTML = `
            <div class="currency-info">
                <div class="currency-name">
                    ${cryptoBadge}${this.highlightMatch(currency.name_ru)}
                </div>
                <div class="currency-country">${currency.country}</div>
            </div>
            <div class="currency-meta">
                <span class="currency-symbol">${currency.symbol}</span>
                <span class="currency-code">${currency.code}</span>
            </div>
        `;
        
        // Добавляем обработчик клика для копирования кода
        card.addEventListener('click', () => this.copyToClipboard(currency.code));
        card.title = 'Нажмите, чтобы скопировать код валюты';
        
        return card;
    }
    
    /**
     * Подсветка совпадающего текста
     * @param {string} text - Исходный текст
     * @returns {string} HTML с подсвеченными совпадениями
     */
    highlightMatch(text) {
        const query = this.searchInput.value.trim();
        if (!query) return text;
        
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark class="highlight">$1</mark>');
    }
    
    /**
     * Копирование текста в буфер обмена
     * @param {string} text - Текст для копирования
     */
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast(`Код ${text} скопирован!`);
        } catch (err) {
            // Fallback для старых браузеров
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast(`Код ${text} скопирован!`);
        }
    }
    
    /**
     * Отображение всплывающего уведомления
     * @param {string} message - Текст уведомления
     */
    showToast(message) {
        // Удаляем предыдущее уведомление
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        // Анимация появления
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Автоматическое скрытие
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
    
    /**
     * Очистка поиска
     */
    clearSearch() {
        this.searchInput.value = '';
        this.searchInput.focus();
        this.toggleClearButton('');
        this.showInitialState();
    }
    
    /**
     * Переключение видимости кнопки очистки
     * @param {string} query - Текущий поисковый запрос
     */
    toggleClearButton(query) {
        this.clearButton.style.display = query ? 'flex' : 'none';
    }
    
    /**
     * Обновление статистики
     * @param {number} count - Количество найденных результатов
     */
    updateStats(count) {
        if (this.searchInput.value.trim()) {
            this.statsElement.style.display = 'block';
            this.resultsCount.textContent = count;
        } else {
            this.statsElement.style.display = 'none';
        }
    }
    
    /**
     * Показ начального состояния
     */
    showInitialState() {
        this.statsElement.style.display = 'none';
        
        // Показываем популярные валюты
        const popularCurrencies = currencyDatabase
            .filter(c => ['USD', 'EUR', 'RUB', 'GBP', 'CNY', 'JPY'].includes(c.code))
            .sort((a, b) => {
                const order = ['RUB', 'USD', 'EUR', 'CNY', 'GBP', 'JPY'];
                return order.indexOf(a.code) - order.indexOf(b.code);
            });
        
        this.resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 10px; color: #64748b; font-size: 0.9rem;">
                Популярные валюты:
            </div>
        `;
        
        popularCurrencies.forEach(currency => {
            const card = this.createCurrencyCard(currency, 0);
            this.resultsContainer.appendChild(card);
        });
        
        this.resultsContainer.innerHTML += `
            <div style="text-align: center; padding: 10px; color: #94a3b8; font-size: 0.85rem;">
                Начните ввод для поиска...
            </div>
        `;
    }
    
    /**
     * Показ состояния "ничего не найдено"
     */
    showEmptyState() {
        this.resultsContainer.innerHTML = `
            <div class="empty-state">
                <span class="icon">🔍</span>
                <p>Ничего не найдено</p>
                <small>Попробуйте изменить запрос или проверьте раскладку клавиатуры</small>
                <div style="margin-top: 12px; color: #94a3b8; font-size: 0.8rem;">
                    Примеры: доллар, евро, рубль, jpy, биткоин
                </div>
            </div>
        `;
    }
}

// ==================== Toast Styles (динамически) ====================
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: #1e293b;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 0.9rem;
        z-index: 1000;
        transition: transform 0.3s ease;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }
    
    .toast.show {
        transform: translateX(-50%) translateY(0);
    }
    
    .crypto-badge {
        font-size: 0.8rem;
        margin-right: 4px;
        vertical-align: middle;
    }
    
    .highlight {
        background: #fef08a;
        padding: 2px 4px;
        border-radius: 2px;
        font-weight: inherit;
    }
`;
document.head.appendChild(toastStyles);

// ==================== Инициализация при загрузке ====================
document.addEventListener('DOMContentLoaded', () => {
    new CurrencyRecognizer();
});

// ==================== Service Worker (PWA) ====================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Раскомментируйте для PWA поддержки
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => {
        //         console.log('ServiceWorker registered:', registration.scope);
        //     })
        //     .catch(error => {
        //         console.log('ServiceWorker registration failed:', error);
        //     });
    });
}