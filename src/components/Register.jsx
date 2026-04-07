
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register, clearError } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import "../styles/books.css"; // Подключаем стили

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector(state => state.auth);
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  
  const [localError, setLocalError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    dispatch(clearError());
    setLocalError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Проверки
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setLocalError("Пожалуйста, заполните все поля");
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setLocalError("Пароли не совпадают");
      return;
    }
    
    if (formData.password.length < 4) {
      setLocalError("Пароль должен быть не менее 4 символов");
      return;
    }
    
    if (!formData.email.includes('@')) {
      setLocalError("Введите корректный email");
      return;
    }
    
    dispatch(register({
      username: formData.username,
      email: formData.email,
      password: formData.password
    })).then((result) => {
      if (result.meta.requestStatus === 'fulfilled') {
        navigate("/profile"); // После регистрации на профиль
      }
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Регистрация</h2>
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Имя пользователя"
            value={formData.username}
            onChange={handleChange}
            className="auth-input"
            required
          />
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="auth-input"
            required
          />
          
          <input
            type="password"
            name="password"
            placeholder="Пароль (минимум 4 символа)"
            value={formData.password}
            onChange={handleChange}
            className="auth-input"
            required
          />
          
          <input
            type="password"
            name="confirmPassword"
            placeholder="Подтвердите пароль"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="auth-input"
            required
          />
          
          {(error || localError) && (
            <div className="auth-error">{error || localError}</div>
          )}
          
          <button 
            type="submit" 
            className="auth-btn"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Регистрация..." : "Зарегистрироваться"}
          </button>
        </form>
        
        <p className="auth-footer">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;