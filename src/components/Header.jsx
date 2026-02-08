import { useDispatch } from "react-redux";
import { toggleTheme } from "../features/ui/uiSlice";
import "../styles/header.css";

const Header = () => {
    const dispatch = useDispatch();

    return(
        <header className="header"> 
            <div className="header-inner container">
                <div className="logo">ABOUT ME</div>

                <nav className="nav">
                    <a href="#">Главная</a>
                    <a href="#">Навыки</a>
                    <a href="#">Проекты</a>
                </nav>

                <button
                className="theme-btn"
                onClick={ () => dispatch(toggleTheme()) } 
                >
                    Сменить тему
                </button>

            </div>
        </header>
    )
}

export default Header