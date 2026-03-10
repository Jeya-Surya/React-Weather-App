import logo from "../assets/images/logo.svg"
import unitsIcon from "../assets/images/icon-units.svg"

export default function Header({ unit, setUnit }) {
    return (
        <header className="header">
            <div className="header__content">
                <a className="header__homelink" href="./">
                    <img className="header__logo" src={logo} alt="Weather Now Home" width="197" height="40" />
                </a>
                <div className="header__dropdown-wrapper">
                    <img className="header__dropdown-icon" src={unitsIcon} alt="" />
                    <select
                        className="dropdown header__dropdown"
                        value={unit}
                        onChange={(e) => setUnit(e.target.value)}
                    >
                        <option value="C">°C</option>
                        <option value="F">°F</option>
                    </select>
                </div>
            </div>
        </header>
    )
}