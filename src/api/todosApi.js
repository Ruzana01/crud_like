
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));


let localTodos = JSON.parse(localStorage.getItem('todos')) || [];

// Начальные данные
if (localTodos.length === 0) {
    localTodos = [
        { id: 1, title: "Изучить React", description: "Понять хуки и компоненты", completed: false, createdAt: new Date().toISOString() },
        { id: 2, title: "Сделать проект", description: "Завершить Todo список", completed: false, createdAt: new Date().toISOString() },
        { id: 3, title: "Сдать работу", description: "Показать преподавателю", completed: false, createdAt: new Date().toISOString() }
    ];
    localStorage.setItem('todos', JSON.stringify(localTodos));
}

// READ ALL - получить все задачи
export const fetchTodosApi = async () => {
    await delay(500);
    return [...localTodos];
};

// READ ONE - получить задачу по ID
export const fetchTodoByIdApi = async (id) => {
    await delay(300);
    const todo = localTodos.find(t => t.id === Number(id));
    if (!todo) throw new Error('Задача не найдена');
    return todo;
};

// CREATE - создать новую задачу
export const createTodoApi = async (todoData) => {
    await delay(400);
    const newTodo = {
        id: Date.now(),
        title: todoData.title,
        description: todoData.description || "",
        completed: false,
        createdAt: new Date().toISOString()
    };
    localTodos.push(newTodo);
    localStorage.setItem('todos', JSON.stringify(localTodos));
    return newTodo;
};

// UPDATE - обновить задачу
export const updateTodoApi = async (todo) => {
    await delay(400);
    const index = localTodos.findIndex(t => t.id === todo.id);
    if (index !== -1) {
        localTodos[index] = { ...localTodos[index], ...todo };
        localStorage.setItem('todos', JSON.stringify(localTodos));
        return localTodos[index];
    }
    throw new Error('Задача не найдена');
};

// DELETE - удалить задачу
export const deleteTodoApi = async (id) => {
    await delay(400);
    localTodos = localTodos.filter(t => t.id !== id);
    localStorage.setItem('todos', JSON.stringify(localTodos));
    return id;
};