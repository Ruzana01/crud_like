import { useSelector } from "react-redux";
import "../styles/profile.css";

const Profile = () => {
    const { user, isAuthenticated } = useSelector(state => state.auth || { user: null, isAuthenticated: false });
    const { theme } = useSelector(state => state.ui);

    return (
        <div className={`profile-container ${theme === 'dark' ? 'dark' : 'light'}`}>
            <div className="profile-card">
                <div className="profile-avatar">
                    {isAuthenticated ? (
                        <div className="avatar-circle">
                            {user?.username?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                    ) : (
                        <div className="avatar-circle">👤</div>
                    )}
                </div>
                
                <h2>Мой профиль</h2>
                
                {isAuthenticated ? (
                    <div className="profile-info">
                        <div className="info-row">
                            <span className="info-label">👤 Имя:</span>
                            <span className="info-value">{user?.username || "Не указано"}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">📧 Email:</span>
                            <span className="info-value">{user?.email || "Не указан"}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">📅 Дата регистрации:</span>
                            <span className="info-value">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Не указана"}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">🎯 Роль:</span>
                            <span className="info-value">Книголюб 📚</span>
                        </div>
                    </div>
                ) : (
                    <div className="profile-login-message">
                        <p>🔐 Войдите в аккаунт, чтобы увидеть свои данные</p>
                    </div>
                )}
                
                <div className="profile-stats">
                    <h3>📊 Моя статистика</h3>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">4+</div>
                            <div className="stat-label">Прочитано книг</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">2</div>
                            <div className="stat-label">Года опыта</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">10+</div>
                            <div className="stat-label">Любимых авторов</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;