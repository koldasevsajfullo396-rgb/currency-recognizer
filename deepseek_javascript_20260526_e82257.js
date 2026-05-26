/**
 * База данных валют
 * @module data
 * @description Содержит информацию о мировых валютах
 * 
 * Структура объекта валюты:
 * @typedef {Object} Currency
 * @property {string} code - Международный код валюты (ISO 4217)
 * @property {string} name_ru - Название на русском языке
 * @property {string} name_en - Название на английском языке
 * @property {string} symbol - Символ валюты
 * @property {string} country - Страна / регион использования
 * @property {string[]} [keywords] - Дополнительные ключевые слова для поиска
 * @property {boolean} [isCrypto] - Является ли криптовалютой
 */

const currencyDatabase = [
    // Основные мировые валюты
    {
        code: "USD",
        name_ru: "Доллар США",
        name_en: "US Dollar",
        symbol: "$",
        country: "США",
        keywords: ["бакс", "грин", "американский доллар", "доллар", "dollar"]
    },
    {
        code: "EUR",
        name_ru: "Евро",
        name_en: "Euro",
        symbol: "€",
        country: "Еврозона",
        keywords: ["евро", "европейская валюта", "euro"]
    },
    {
        code: "GBP",
        name_ru: "Фунт стерлингов",
        name_en: "Pound Sterling",
        symbol: "£",
        country: "Великобритания",
        keywords: ["фунт", "стерлинг", "британский фунт", "pound", "sterling"]
    },
    {
        code: "JPY",
        name_ru: "Японская иена",
        name_en: "Japanese Yen",
        symbol: "¥",
        country: "Япония",
        keywords: ["иена", "йена", "японская", "yen"]
    },
    {
        code: "CHF",
        name_ru: "Швейцарский франк",
        name_en: "Swiss Franc",
        symbol: "Fr",
        country: "Швейцария",
        keywords: ["франк", "швейцария", "franc", "swiss"]
    },
    
    // Валюты стран СНГ и ближнего зарубежья
    {
        code: "RUB",
        name_ru: "Российский рубль",
        name_en: "Russian Ruble",
        symbol: "₽",
        country: "Россия",
        keywords: ["рубль", "российский", "ruble", "rub"]
    },
    {
        code: "BYN",
        name_ru: "Белорусский рубль",
        name_en: "Belarusian Ruble",
        symbol: "Br",
        country: "Беларусь",
        keywords: ["беларусь", "белорусский", "belarus"]
    },
    {
        code: "KZT",
        name_ru: "Казахстанский тенге",
        name_en: "Kazakhstani Tenge",
        symbol: "₸",
        country: "Казахстан",
        keywords: ["тенге", "казахстан", "tenge"]
    },
    {
        code: "UAH",
        name_ru: "Украинская гривна",
        name_en: "Ukrainian Hryvnia",
        symbol: "₴",
        country: "Украина",
        keywords: ["гривна", "украина", "hryvnia"]
    },
    {
        code: "AMD",
        name_ru: "Армянский драм",
        name_en: "Armenian Dram",
        symbol: "֏",
        country: "Армения",
        keywords: ["драм", "армения", "dram"]
    },
    {
        code: "AZN",
        name_ru: "Азербайджанский манат",
        name_en: "Azerbaijani Manat",
        symbol: "₼",
        country: "Азербайджан",
        keywords: ["манат", "азербайджан", "manat"]
    },
    
    // Азиатские валюты
    {
        code: "CNY",
        name_ru: "Китайский юань",
        name_en: "Chinese Yuan",
        symbol: "¥",
        country: "Китай",
        keywords: ["юань", "китай", "женьминьби", "rmb", "yuan"]
    },
    {
        code: "INR",
        name_ru: "Индийская рупия",
        name_en: "Indian Rupee",
        symbol: "₹",
        country: "Индия",
        keywords: ["рупия", "индия", "rupee"]
    },
    {
        code: "KRW",
        name_ru: "Южнокорейская вона",
        name_en: "South Korean Won",
        symbol: "₩",
        country: "Южная Корея",
        keywords: ["вона", "корея", "won"]
    },
    
    // Другие популярные валюты
    {
        code: "CAD",
        name_ru: "Канадский доллар",
        name_en: "Canadian Dollar",
        symbol: "C$",
        country: "Канада",
        keywords: ["канада", "canada"]
    },
    {
        code: "AUD",
        name_ru: "Австралийский доллар",
        name_en: "Australian Dollar",
        symbol: "A$",
        country: "Австралия",
        keywords: ["австралия", "australia"]
    },
    {
        code: "TRY",
        name_ru: "Турецкая лира",
        name_en: "Turkish Lira",
        symbol: "₺",
        country: "Турция",
        keywords: ["лира", "турция", "lira"]
    },
    {
        code: "BRL",
        name_ru: "Бразильский реал",
        name_en: "Brazilian Real",
        symbol: "R$",
        country: "Бразилия",
        keywords: ["реал", "бразилия", "real"]
    },
    {
        code: "ZAR",
        name_ru: "Южноафриканский рэнд",
        name_en: "South African Rand",
        symbol: "R",
        country: "ЮАР",
        keywords: ["рэнд", "юар", "rand"]
    },
    
    // Криптовалюты (опционально)
    {
        code: "BTC",
        name_ru: "Биткоин",
        name_en: "Bitcoin",
        symbol: "₿",
        country: "Децентрализованная",
        keywords: ["биткоин", "криптовалюта", "bitcoin", "btc"],
        isCrypto: true
    },
    {
        code: "ETH",
        name_ru: "Эфириум",
        name_en: "Ethereum",
        symbol: "Ξ",
        country: "Децентрализованная",
        keywords: ["эфир", "эфириум", "ethereum", "eth"],
        isCrypto: true
    }
];

// Экспорт для использования в других модулях (ES6+)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = currencyDatabase;
}