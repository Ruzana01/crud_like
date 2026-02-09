// 

// pages/InstrumentDetail_temp.jsx
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchInstrumentById, clearSelectedInstrument } from "../features/instruments/instrumentsSlice";

const InstrumentDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { selectedInstrument: hobby, status } = useSelector(state => state.instruments);

  useEffect(() => {
    dispatch(fetchInstrumentById(id));
    
    return () => {
      dispatch(clearSelectedInstrument());
    };
  }, [dispatch, id]);

  if (status === "loading") return <p>Загружаю детали...</p>;
  if (!hobby) return <p>Увлечение не найдено</p>;

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Назад
      </button>
      
      <div className="hobby-detail">
        <h1>{hobby.name}</h1>
        <div className="meta">
          <span className="type">{hobby.type}</span>
        </div>
        
        <div className="content">
          <h3>📖 Описание:</h3>
          <p>{hobby.description}</p>
          
          <h3>✨ Отзыв:</h3>
          <p>{hobby.details || hobby.description}</p>
        
        
          </div>
        </div>
      </div>
  );
};

export default InstrumentDetail;