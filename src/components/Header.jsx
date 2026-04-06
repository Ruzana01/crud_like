// components/Header.jsx
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/ui/uiSlice";
import { logout } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";
import "../styles/header.css";

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useSelector(state => state.auth || { isAuthenticated: false, user: null });
    const { theme } = useSelector(state => state.ui);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    return(
        <header className="header"> 
            <div className="header-inner container">
                <div className="logo">
                    ABOUT ME   {/* 👈 Убрали Link, оставили просто текст */}
                </div>

                <nav className="nav">
                    <Link to="/">Главная</Link>
                    <Link to="/instruments">Мои книги</Link>
                    <Link to="/profile">Профиль</Link>
                </nav>

                <div className="header-actions">
                    {!isAuthenticated ? (
                        <>
                            <Link to="/login" className="auth-link">Вход</Link>
                            <Link to="/register" className="auth-link register">Регистрация</Link>
                        </>
                    ) : (
                        <>
                            <span className="user-name">👋 {user?.username || user?.email || "Пользователь"}</span>
                            <button onClick={handleLogout} className="logout-btn">Выйти</button>
                        </>
                    )}
                    
                    {/* <button
                        className="theme-btn"
                        onClick={ () => dispatch(toggleTheme()) } 
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button> */}
                </div>
            </div>
        </header>
    )
}

export default Header;