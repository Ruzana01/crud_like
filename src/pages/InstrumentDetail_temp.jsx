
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
import { fetchInstrumentById, clearSelectedInstrument, updateInstrument } from "../features/instruments/instrumentsSlice";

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

  useEffect(() => {
    dispatch(fetchInstrumentById(id));
    
    return () => {
      dispatch(clearSelectedInstrument());
    };
  }, [dispatch, id]);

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

  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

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

  if (status === "loading") return <p className="loading-state">Загружаю детали...</p>;
  if (!hobby) return <p className="loading-state">Книга не найдена</p>;

  return (
    <div className="books-container">
      <div className="hobby-detail">
        {/* КНОПКА НАЗАД ВНУТРИ ФОРМЫ */}
        <button onClick={() => navigate(-1)} className="back-btn-small">
          ← Назад
        </button>
        
        {!isEditing ? (
          // РЕЖИМ ПРОСМОТРА
          <>
            <h1>{hobby.name}</h1>
            <div className="meta">
              <span className="type">{hobby.type}</span>
            </div>
            
            <div className="content">
              <h3>Описание:</h3>
              <p>{hobby.description}</p>
            </div>

            <button onClick={() => setIsEditing(true)} className="edit-btn">
              Редактировать
            </button>
          </>
        ) : (
          // РЕЖИМ РЕДАКТИРОВАНИЯ
          <>
            <h2>Редактировать книгу</h2>
            <div className="edit-form">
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
              <div className="button-group">
                <button onClick={handleUpdate} className="save-btn">
                  Сохранить
                </button>
                <button onClick={() => setIsEditing(false)} className="cancel-btn">
                  Отмена
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InstrumentDetail;