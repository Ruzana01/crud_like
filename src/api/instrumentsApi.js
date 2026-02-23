// "База данных"
// const instruments = [
//     {
//         id: 1,
//         name: "Гитара",
//         type: "Струнный",
//         description: "Популярный инструмент с 6 струнами",
//         price: 300
//     },
//     {
//         id: 2,
//         name: "Пианино",
//         type: "Клавишный",
//         description: "Классический клавишный инструмент",
//         price: 1200
//     },
//     {
//         id: 3,
//         name: "Скрипка",
//         type: "Струнный",
//         description: "Смычковый инструмент с нежным звучанием",
//         price: 800
//     },
//     {
//         id: 4,
//         name: "Барабаны",
//         type: "Ударный",
//         description: "Основа ритма в музыке",
//         price: 600
//     }
// ];

// // имитация задержки сервера
// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// // 📃 Получить все инструменты
// export const fetchInstrumentsApi = async () => {
//     await delay(500);
//     return instruments;
// };

// // 🔍 Получить один инструмент по id
// export const fetchInstrumentByIdApi = async (id) => {
//     await delay(300);
//     return instruments.find(inst => inst.id === Number(id));
// };





// const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// // Имитация задержки сервера
// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// // 📃 Получить все мои хобби/книги 
// export const fetchInstrumentsApi = async () => {
//     await delay(500);
    
//     const response = await fetch(`${API_URL}?_limit=4`);
//     if (!response.ok) throw new Error('Ошибка загрузки данных');
    
//     const posts = await response.json();
    
    
//     // Преобразуем посты в "мои увлечения"
//     return posts.map((post, index) => ({
//         id: post.id,
//         name: ["Подсознание книг", "Ты вся светишься!", "Любовь к себе", "Али и Нино"][index],
//         type: [" Джон Кехо", "Лаура Малина Сейлер", " Анастасия Залога", "Курбан Саид"][index],
//         description: post.body.substring(0, 100) + "...",
//     }));
// };

// // 🔍 Получить одно хобби по id
// export const fetchInstrumentByIdApi = async (id) => {
//     await delay(300);
    
//     const response = await fetch(`${API_URL}/${id}`);
//     if (!response.ok) throw new Error('Ошибка загрузки данных');
    
//     const post = await response.json();
//     const index = id - 1;
    
//     return {
//         id: post.id,
//         name: ["Подсознание может всё!", "Ты вся светишься!", "Любовь к себе", "Али и Нино"][index] || post.title,
//         type: [" Джон Кехо", "Лаура Малина Сейлер", " Анастасия Залога", "Курбан Саид"][index],
//         description: post.body,
//         price: (index + 1) * 100,
//     };
// };


const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Имитация задержки сервера
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Локальное хранилище для созданных книг (чтобы они не исчезали)
let localInstruments = [];

// Получить все мои хобби/книги (READ)
export const fetchInstrumentsApi = async () => {
    await delay(500);
    
    const response = await fetch(`${API_URL}?_limit=4`);
    if (!response.ok) throw new Error('Ошибка загрузки данных');
    
    const posts = await response.json();
    
    // Преобразовываем посты в "мои увлечения"
    const apiInstruments = posts.map((post, index) => ({
        id: post.id,
        name: ["Подсознание может всё!", "Ты вся светишься!", "Любовь к себе", "Али и Нино"][index],
        type: ["Джон Кехо", "Лаура Малина Сейлер", "Анастасия Залога", "Курбан Саид"][index],
        description: post.body.substring(0, 100) + "...",
        price: (index + 1) * 100
    }));
    
    // Объединяем API данные с локальными (созданными через форму)
    return [...apiInstruments, ...localInstruments];
};

// Получить одну книгу по id (READ)
export const fetchInstrumentByIdApi = async (id) => {
    await delay(300);
    
    // Сначала ищем в локальных
    const localItem = localInstruments.find(item => item.id === Number(id));
    if (localItem) return localItem;
    
    // Если нет, ищем в API
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Ошибка загрузки данных');
    
    const post = await response.json();
    const index = (id - 1) % 4;
    
    return {
        id: post.id,
        name: ["Подсознание может всё!", "Ты вся светишься!", "Любовь к себе", "Али и Нино"][index] || post.title,
        type: ["Джон Кехо", "Лаура Малина Сейлер", "Анастасия Залога", "Курбан Саид"][index],
        description: post.body,
        price: (index + 1) * 100
    };
};

// Создать новую книгу (CREATE)
export const createInstrumentApi = async (instrument) => {
    await delay(400);
    const newInstrument = {
        ...instrument,
        id: Date.now(), // уникальный id на основе времени
    };
    localInstruments.push(newInstrument);
    return newInstrument;
};

//Обновить книгу (UPDATE)
export const updateInstrumentApi = async (instrument) => {
    await delay(400);
    const index = localInstruments.findIndex(i => i.id === instrument.id);
    if (index !== -1) {
        localInstruments[index] = instrument;
        return instrument;
    }
    // Если это не локальная книга (из API), просто возвращаем (API мы не меняем)
    return instrument;
};

//Удалить книгу (DELETE)
export const deleteInstrumentApi = async (id) => {
    await delay(400);
    localInstruments = localInstruments.filter(i => i.id !== id);
    return id;
};