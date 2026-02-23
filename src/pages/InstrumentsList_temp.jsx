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
import { fetchInstruments, createInstrument, deleteInstrument } from "../features/instruments/instrumentsSlice";
import { useNavigate } from "react-router-dom";
import "../styles/books.css";

const InstrumentsList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error } = useSelector(state => state.instruments);
  
  // Состояние для формы добавления
  const [form, setForm] = useState({
    name: "",
    type: "",
    description: "",
    price: ""
  });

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
    
    // Проверка, что поля заполнены
    if (!form.name || !form.type) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    dispatch(createInstrument({
      name: form.name,
      type: form.type,
      description: form.description,
      price: Number(form.price)
    }));

    // Очистка формы
    setForm({
      name: "",
      type: "",
      description: "",
      price: ""
    });
  };

  const handleDelete = (id, e) => {
    e.stopPropagation(); // Чтобы не сработал переход на детали
    if (window.confirm("Вы уверены, что хотите удалить эту книгу?")) {
      dispatch(deleteInstrument(id));
    }
  };

  if (status === "idle" || status === "loading") return <p>Загружаю мои увлечения...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div className="container">
      <h2>Мои любимые книги</h2>
      
      {/* ФОРМА ДОБАВЛЕНИЯ НОВОЙ КНИГИ */}
      <div className="add-form">
        <h3>Добавить новую книгу</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Название книги"
            value={form.name}
            onChange={handleChange}
            className="form-input"
          />
          <input
            type="text"
            name="type"
            placeholder="Автор"
            value={form.type}
            onChange={handleChange}
            className="form-input"
          />
          <textarea
            name="description"
            placeholder="Описание"
            value={form.description}
            onChange={handleChange}
            className="form-input"
            rows="3"
          />
          <button type="submit" className="submit-btn">Добавить книгу</button>
        </form>
      </div>

      {/* СПИСОК КНИГ */}
      <div className="instruments-grid">
        {items.map(item => (
          <div key={item.id} className="instrument-card">
            <h3>{item.name}</h3>
            <span className="type">{item.type}</span>
            <p>{item.description}</p>
            <div className="footer">
              <button 
                onClick={() => navigate(`/instruments/${item.id}`)}
                className="details-btn"
              >
                Подробнее
              </button>
              <button 
                onClick={(e) => handleDelete(item.id, e)}
                className="delete-btn"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstrumentsList;