
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchTodoById, updateTodo, clearSelectedTodo } from "../features/todos/todosSlice";

const TodoDetail = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const { selectedTodo, status } = useSelector(state => state.todos);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ title: "", description: "" });

    useEffect(() => {
        dispatch(fetchTodoById(id)); /* Получаем задачу по ID из URL */
        return () => {
            dispatch(clearSelectedTodo());
        };
    }, [dispatch, id]);

    useEffect(() => {
        if (selectedTodo) {
            setEditForm({
                title: selectedTodo.title,
                description: selectedTodo.description || ""
            });
        }
    }, [selectedTodo]);

    const handleUpdate = () => {
        dispatch(updateTodo({
            id: Number(id),
            title: editForm.title,
            description: editForm.description
        }));
        setIsEditing(false);
    };

    const handleToggleComplete = () => {
        dispatch(updateTodo({
            ...selectedTodo,
            completed: !selectedTodo.completed
        }));
    };

    if (status === "loading") return <div className="loading-state">Загрузка...</div>;
    if (!selectedTodo) return <div className="loading-state">Задача не найдена</div>;

    return (
        <div className="todo-detail-container">
            <button onClick={() => navigate(-1)} className="back-btn-small">
                ← Назад
            </button>
            
            <div className="todo-detail-card">
                {!isEditing ? (
                    <>
                        <div className="todo-detail-header">
                            <h1>{selectedTodo.title}</h1>
                            <button onClick={handleToggleComplete} className={`status-btn ${selectedTodo.completed ? 'completed' : ''}`}>
                                {selectedTodo.completed ? '✅ Выполнено' : '⭕ Не выполнено'}
                            </button>
                        </div>
                        
                        <div className="todo-detail-info">
                            <p><strong>📅 Создано:</strong> {new Date(selectedTodo.createdAt).toLocaleString()}</p>
                            <p><strong>📝 Описание:</strong></p>
                            <p className="todo-description-full">{selectedTodo.description || "Нет описания"}</p>
                        </div>
                        
                        <button onClick={() => setIsEditing(true)} className="edit-btn">
                            ✏️ Редактировать
                        </button>
                    </>
                ) : (
                    <div className="todo-edit-form">
                        <h2>Редактировать задачу</h2>
                        <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            className="form-input"
                            placeholder="Название"
                        />
                        <textarea
                            value={editForm.description}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            className="form-input"
                            rows="5"
                            placeholder="Описание"
                        />
                        <div className="button-group">
                            <button onClick={handleUpdate} className="save-btn">Сохранить</button>
                            <button onClick={() => setIsEditing(false)} className="cancel-btn">Отмена</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TodoDetail;