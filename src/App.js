import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import Header from './Components/Header/Header';
import Home from './Components/Home/Home';
import Auth from './Components/Auth/Auth';
import Register from './Components/Register/Register';
import AddOneProduct from './Components/Products/AddProduct/AddProduct';
import { fetchProfile, clearError } from './features/authSlice';

function App() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { user, token } = useSelector((state) => state.auth);


  useEffect(() => {
    if (token && !user) dispatch(fetchProfile());
  }, [token, user, dispatch]);

  useEffect(() => {
    dispatch(clearError());
  }, [pathname, dispatch]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add" element={<AddOneProduct />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <footer>
        <div className="brand">Phone<b>Store.</b></div>
        <p>Смартфоны, которые радуют каждый день.</p>
      </footer>
    </>
  );
}

export default App;
