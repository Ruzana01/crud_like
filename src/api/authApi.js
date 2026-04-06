// api/authApi.js
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// База данных пользователей
let users = JSON.parse(localStorage.getItem('users')) || [];

// Регистрация
export const registerApi = async (userData) => {
    await delay(500);
    
    const { username, email, password } = userData;
    
    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
        throw new Error('Пользователь уже существует');
    }
    
    const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    const { password: _, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword, token: 'token-' + Date.now() };
};

// Вход
export const loginApi = async (credentials) => {
    await delay(500);
    
    const { username, password } = credentials;
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
        throw new Error('Неверное имя пользователя или пароль');
    }
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token: 'token-' + Date.now() };
};

// Выход
export const logoutApi = async () => {
    await delay(300);
    localStorage.removeItem('currentUser');
    return { success: true };
};

// Проверка авторизации
export const checkAuthApi = async () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
        return { user, isAuthenticated: true };
    }
    return { user: null, isAuthenticated: false };
};