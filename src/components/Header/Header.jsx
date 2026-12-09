import "./Header.css";

function Header({ handleAddClick }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <p className="header__logo">wtwr°</p>
      <p className="header__date-and-location">
        {currentDate}, Phoenix
      </p>
      <button
        type="button"
        className="header__add-clothes-btn"
        onClick={handleAddClick}
      >
        + Add clothes
      </button>
      <div className="header__user-container">
        <p className="header__username">Ayreen Johnson</p>
      </div>
    </header>
  );
}

export default Header;