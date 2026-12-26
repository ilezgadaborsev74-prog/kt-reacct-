import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { logout } from '../../features/authSlice';

export default function Header() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  return (
    <header>
      <Link to="/" className="brand">Phone<b>Store.</b></Link>
      <nav>
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/add">Добавить товар</NavLink>
        {token ? (
          <>
            <span>{user?.firstName}</span>
            <button className="btn" onClick={() => dispatch(logout())}>Выйти</button>
          </>
        ) : (
          <>
            <NavLink to="/register">Регистрация</NavLink>
            <Link to="/login" className="btn">Войти</Link>
          </>
        )}
      </nav>
    </header>
  );
}
