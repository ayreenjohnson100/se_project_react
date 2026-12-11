import "../ModalWithForm/ModalWithForm.css";

function ItemModal({ isOpen, card, onClose }) {
  return (
    <div
      className={`modal ${isOpen ? "modal_is-opened" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal__content modal__content_type_image">
        <button
          type="button"
          className="modal__close"
          aria-label="Close"
          onClick={onClose}
        />
        <img src={card.link} alt={card.name} className="modal__image" />
        <div className="modal__footer">
          <h2 className="modal__caption">{card.name}</h2>
          <p className="modal__weather">Weather: {card.weather}</p>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
