import searchIcon from "../assets/images/icon-search.svg"

export default function Hero({ inputValue, setInputValue, onSearch }) {
    function handleChange(event) {
        setInputValue(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        onSearch();
    }

    return (
        <section className="hero">
            <div className="hero__content">
                <h1 className="hero__title">How's the sky looking today?</h1>
                <form className="hero__search" onSubmit={handleSubmit}>
                    <div className="hero__input-wrapper">
                        <img className="hero__search-icon" src={searchIcon} alt="" />
                        <input
                            value={inputValue}
                            onChange={handleChange}
                            className="hero__textbox"
                            type="text"
                            placeholder="Search for a place..."
                        />
                    </div>
                    <button className="hero__button" type="submit">Search</button>
                </form>
            </div>
        </section>
    )
}