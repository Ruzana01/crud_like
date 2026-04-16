
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { fetchInstrumentById, clearSelectedInstrument } from "../features/instruments/instrumentsSlice";

// const InstrumentDetail = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { selectedInstrument: hobby, status } = useSelector(state => state.instruments);

//   useEffect(() => {
//     dispatch(fetchInstrumentById(id));
    
//     return () => {
//       dispatch(clearSelectedInstrument());
//     };
//   }, [dispatch, id]);

//   if (status === "loading") return <p>Загружаю детали...</p>;
//   if (!hobby) return <p>Увлечение не найдено</p>;

//   return (
//     <div className="container">
//       <button onClick={() => navigate(-1)} className="back-btn">
//         ← Назад
//       </button>
      
//       <div className="hobby-detail">
//         <h1>{hobby.name}</h1>
//         <div className="meta">
//           <span className="type">{hobby.type}</span>
//         </div>
        
//         <div className="content">
//           <h3>Описание:</h3>
//           <p>{hobby.description}</p>
          
//           <h3>Отзыв:</h3>
//           <p>{hobby.details || hobby.description}</p>
        
        
//           </div>
//         </div>
//       </div>
//   );
// };

// export default InstrumentDetail;

// pages/InstrumentDetail_temp.jsx
// pages/InstrumentDetail_temp.jsx




import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
    fetchInstrumentById, 
    clearSelectedInstrument, 
    updateInstrument,
    toggleLike,
    addRating 
} from "../features/instruments/instrumentsSlice";

const InstrumentDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { selectedInstrument: hobby, status } = useSelector(state => state.instruments);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ 
    name: "", 
    type: "", 
    description: "", 
    price: "" 
  });
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  // Загрузка данных
  useEffect(() => {
    dispatch(fetchInstrumentById(id));
    return () => {
      dispatch(clearSelectedInstrument());
    };
  }, [dispatch, id]);

  // Заполнение формы при получении данных
  useEffect(() => {
    if (hobby) {
      setEditForm({
        name: hobby.name || "",
        type: hobby.type || "",
        description: hobby.description || "",
        price: hobby.price || ""
      });
    }
  }, [hobby]);

  // Обработчики
  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // 👇 ЭТА ФУНКЦИЯ БЫЛА ОТСУТСТВИЕМ!
  const handleUpdate = () => {
    dispatch(updateInstrument({
      id: Number(id),
      name: editForm.name,
      type: editForm.type,
      description: editForm.description,
      price: Number(editForm.price)
    }));
    setIsEditing(false);
  };

  const handleLike = () => {
    dispatch(toggleLike(Number(id)));
  };

  const handleRating = () => {
    if (selectedRating > 0) {
      dispatch(addRating({ id: Number(id), rating: selectedRating }));
      setShowRatingModal(false);
      setSelectedRating(0);
    }
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating || 0);
    const emptyStars = 5 - fullStars;
    return "★".repeat(fullStars) + "☆".repeat(emptyStars);
  };

  if (status === "loading") return <div className="loading-state">Загружаю детали...</div>;
  if (!hobby) return <div className="loading-state">Книга не найдена</div>;

  return (
    <div className="books-container">
      <div className="hobby-detail">
        <button onClick={() => navigate(-1)} className="back-btn-small">
          ← Назад
        </button>
        
        {!isEditing ? (
          <>
            <h1>{hobby.name}</h1>
            <div className="meta">
              <span className="type">{hobby.type}</span>
              {/* <span className="price">{hobby.price} ₽</span> */}
            </div>
            
            <div className="content">
              <h3>Описание:</h3>
              <p>{hobby.description}</p>
              <h3>Отзыв:</h3>
              <p>{hobby.details || hobby.description}</p>
            </div>
            
            {/* 👍 ЛАЙКИ И ОЦЕНКИ */}
            <div className="detail-actions">
              <button onClick={handleLike} className="like-btn-detail">
                👍 {hobby.likes || 0} лайков
              </button>
              
              <div className="rating-detail">
                <span className="stars-large">{renderStars(hobby.averageRating)}</span>
                <span className="rating-value">({hobby.averageRating?.toFixed(1) || 0})</span>
                <button onClick={() => setShowRatingModal(true)} className="rate-btn-detail">
                  Оценить
                </button>
              </div>
            </div>
            
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              Редактировать
            </button>
          </>
        ) : (
          <div className="edit-form">
            <h2>Редактировать книгу</h2>
            <input
              type="text"
              name="name"
              placeholder="Название"
              value={editForm.name}
              onChange={handleChange}
              className="form-input"
            />
            <input
              type="text"
              name="type"
              placeholder="Автор"
              value={editForm.type}
              onChange={handleChange}
              className="form-input"
            />
            <textarea
              name="description"
              placeholder="Описание"
              value={editForm.description}
              onChange={handleChange}
              className="form-input"
              rows="5"
            />
            {/* <input
              type="number"
              name="price"
              // placeholder="Цена"
              value={editForm.price}
              onChange={handleChange}
              className="form-input"
            /> */}
            <div className="button-group">
              <button onClick={handleUpdate} className="save-btn">Сохранить</button>
              <button onClick={() => setIsEditing(false)} className="cancel-btn">Отмена</button>
            </div>
          </div>
        )}
      </div>
      
      {/* МОДАЛЬНОЕ ОКНО ДЛЯ ОЦЕНКИ */}
      {showRatingModal && (
        <div className="modal-overlay" onClick={() => setShowRatingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>⭐ Оцените книгу</h3>
            <div className="rating-select">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setSelectedRating(star)}
                  className={`star-btn ${selectedRating >= star ? 'active' : ''}`}
                >
                  ★
                </button>
              ))}
            </div>
            <div className="modal-buttons">
              <button onClick={handleRating} className="save-btn">Сохранить</button>
              <button onClick={() => setShowRatingModal(false)} className="cancel-btn">Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstrumentDetail;