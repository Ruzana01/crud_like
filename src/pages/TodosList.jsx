
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, createTodo, deleteTodo, updateTodo } from "../features/todos/todosSlice";
import { Link } from "react-router-dom";

const TodosList = () => {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector(state => state.todos);
    const [newTitle, setNewTitle] = useState("");
    const [newDescription, setNewDescription] = useState("");

    useEffect(() => {
        dispatch(fetchTodos());
    }, [dispatch]);

    const handleCreate = (e) => {
        e.preventDefault();
        if (newTitle.trim()) {
            dispatch(createTodo({ title: newTitle, description: newDescription }));
            setNewTitle("");
            setNewDescription("");
        }
    };

    const handleToggleComplete = (todo) => {
        dispatch(updateTodo({ ...todo, completed: !todo.completed }));
    };

    const handleDelete = (id) => {
        if (window.confirm("Удалить задачу?")) {
            dispatch(deleteTodo(id));
        }
    };

    if (status === "loading") return <div className="loading-state">Загрузка задач...</div>;
    if (error) return <div className="auth-error">Ошибка: {error}</div>;

    return (
        <div className="todos-container">
            <h2>Мои задачи</h2>
            
            {/* ФОРМА СОЗДАНИЯ */}
            <form onSubmit={handleCreate} className="todo-form">
                <input
                    type="text"
                    placeholder="Название задачи..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="todo-input"
                    required
                />
                <input
                    type="text"
                    placeholder="Описание (необязательно)"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="todo-input"
                />
                <button type="submit" className="todo-btn">+ Добавить</button>
            </form>
            
            {/* СПИСОК ЗАДАЧ */}
            <div className="todos-list">
                {items.length === 0 && <p className="empty-list">Нет задач. Добавьте первую!</p>}
                
                {items.map(todo => (
                    <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => handleToggleComplete(todo)}
                            className="todo-checkbox"
                        />
                        <div className="todo-content">
                            <Link to={`/todos/${todo.id}`} className="todo-title">
                                {todo.title}
                            </Link>
                            {todo.description && <p className="todo-description">{todo.description}</p>}
                            <span className="todo-date">
                                {new Date(todo.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <button onClick={() => handleDelete(todo.id)} className="todo-delete">
                            🗑️
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodosList;