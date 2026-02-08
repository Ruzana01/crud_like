import { useSelector } from "react-redux";
import "../styles/profile.css"

const Profile = () => {
    const { name, role, year } = useSelector(state => state.about);

    return (
    <div style={{border: "1px solid #ccc" }}>
        <h2>Мой профиль</h2>
        <p><b>Имя:</b> {name}</p>
        <p><b>Роль:</b> {role}</p>
        <p><b>Год:</b> {year}</p>
    </div>
    );
};

export default Profile;
