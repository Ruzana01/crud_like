// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchInstruments } from "../features/instruments/instrumentsSlice";
// import { useNavigate } from "react-router-dom";

// const InstrumentsList = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const { items, status, error } = useSelector(state => state.instruments);

//     useEffect(() => {
//     dispatch(fetchInstruments());
//     }, [dispatch]);

//     if (status === "idle" || status === "loading") return <p>Загрузка...</p>;
//     if (error) return <p>Ошибка: {error}</p>;

//     return (
//     <div className="container">
//         <h2>Музыкальные инструменты</h2>
//         <ul>
//         {items.map(inst => (
//             <li key={inst.id}>
//             <button onClick={() => navigate(`/instruments/${inst.id}`)}>
//                 {inst.name}
//             </button>
//             </li>
//         ))}
//         </ul>
//     </div>
//     );
// };

// export default InstrumentsList;



// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchInstruments } from "../features/instruments/instrumentsSlice";
// import { useNavigate } from "react-router-dom";

// const InstrumentsList = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { items, status, error } = useSelector(state => state.instruments);

//   useEffect(() => {
//     dispatch(fetchInstruments());
//   }, [dispatch]);

//   if (status === "idle" || status === "loading") return <p>Загружаю мои увлечения...</p>;
//   if (error) return <p>Ошибка: {error}</p>;

//   return (
//     <div className="container">
//       <h2>Мои любимые книги</h2>
      
//       <div className="instruments-grid">
//         {items.map(item => (
//           <div key={item.id} className="instrument-card">
//             <h3>{item.name}</h3>
//             <span className="type">{item.type}</span>
//             <p>{item.description}</p>
//             <div className="footer">
//               <button 
//                 onClick={() => navigate(`/instruments/${item.id}`)}
//                 className="details-btn"
//               >
//                 Подробнее
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default InstrumentsList;


import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInstruments, createInstrument, deleteInstrument, toggleLike, toggleFavorite, addRating } from "../features/instruments/instrumentsSlice";
import { useNavigate } from "react-router-dom";

const InstrumentsList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error, favorites } = useSelector(state => state.instruments);
  
  const [form, setForm] = useState({
    name: "",
    type: "",
    description: "",
    // price: ""
  });
  
  const [ratingModal, setRatingModal] = useState({ show: false, id: null });
  const [selectedRating, setSelectedRating] = useState(0);

  useEffect(() => {
    dispatch(fetchInstruments());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.type || !form.description || !form.price) {
      alert("Пожалуйста, заполните все поля");
      return;
    }
    dispatch(createInstrument({
      name: form.name,
      type: form.type,
      description: form.description,
      // price: Number(form.price)
    }));
    setForm({ name: "", type: "", description: ""});
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm("Вы уверены?")) {
      dispatch(deleteInstrument(id));
    }
  };

  const handleLike = (id, e) => {
    e.stopPropagation();
    dispatch(toggleLike(id));
  };

  const handleFavorite = (id, e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(id));
  };

  const handleRating = (id, e) => {
    e.stopPropagation();
    setRatingModal({ show: true, id });
  };

  const submitRating = () => {
    if (selectedRating > 0) {
      dispatch(addRating({ id: ratingModal.id, rating: selectedRating }));
      setRatingModal({ show: false, id: null });
      setSelectedRating(0);
    }
  };

  // Рендер звёзд для средней оценки
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return "★".repeat(fullStars) + "☆".repeat(emptyStars);
  };

  if (status === "idle" || status === "loading") return <p>Загружаю мои увлечения...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div className="books-container">
      <h2>Мои любимые книги</h2>
      
      {/* ФОРМА ДОБАВЛЕНИЯ */}
      <div className="add-form">
        <h3>Добавить новую книгу</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Название книги" value={form.name} onChange={handleChange} className="form-input" required />
          <input type="text" name="type" placeholder="Автор" value={form.type} onChange={handleChange} className="form-input" required />
          <textarea name="description" placeholder="Описание" value={form.description} onChange={handleChange} className="form-input" rows="3" required />
          <button type="submit" className="submit-btn">Добавить книгу</button>
        </form>
      </div>

      {/* СПИСОК КНИГ */}
      <div className="instruments-grid">
        {items.map(item => (
          <div key={item.id} className={`instrument-card ${favorites.includes(item.id) ? 'favorite' : ''}`}>
            <h3>{item.name}</h3>
            <span className="type">{item.type}</span>
            <p>{item.description}</p>
            
            {/* 👍 ЛАЙКИ */}
            <div className="likes-section">
              <button onClick={(e) => handleLike(item.id, e)} className="like-btn">
                👍 {item.likes || 0}
              </button>
            </div>
            
            {/* ⭐ СРЕДНЯЯ ОЦЕНКА */}
            <div className="rating-section">
              <span className="stars">{renderStars(item.averageRating || 0)}</span>
              <span className="rating-value">({item.averageRating?.toFixed(1) || 0})</span>
              <button onClick={(e) => handleRating(item.id, e)} className="rate-btn">Оценить</button>
            </div>
            
            <div className="footer">
              <button onClick={() => navigate(`/instruments/${item.id}`)} className="details-btn">Подробнее</button>
              <button onClick={(e) => handleDelete(item.id, e)} className="delete-btn">Удалить</button>
              <button onClick={(e) => handleFavorite(item.id, e)} className={`favorite-btn ${favorites.includes(item.id) ? 'active' : ''}`}>
                {favorites.includes(item.id) ? '❤️' : '🤍'}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* МОДАЛЬНОЕ ОКНО ДЛЯ ОЦЕНКИ */}
      {ratingModal.show && (
        <div className="modal-overlay" onClick={() => setRatingModal({ show: false, id: null })}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Оцените книгу</h3>
            <div className="rating-select">
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} onClick={() => setSelectedRating(star)} className={`star-btn ${selectedRating >= star ? 'active' : ''}`}>
                  ★
                </button>
              ))}
            </div>
            <div className="modal-buttons">
              <button onClick={submitRating} className="save-btn">Сохранить</button>
              <button onClick={() => setRatingModal({ show: false, id: null })} className="cancel-btn">Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstrumentsList;