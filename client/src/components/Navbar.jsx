import { Link, useNavigate } from 'react-router-dom';

import { useContext } from 'react';

import { CartContext } from '../context/CartContext';

function Navbar() {

  const navigate = useNavigate();

  const { cartItems } = useContext(CartContext);

  const token = localStorage.getItem('token');

  const logoutHandler = () => {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

    navigate('/login');
  };

  return (
    <div className="bg-black text-white p-4 flex gap-5 items-center">

      <Link to="/">Home</Link>

      {!token && (
        <>
          <Link to="/login">Login</Link>

          <Link to="/register">Register</Link>
        </>
      )}

      {token && (
        <>
          <Link to="/cart">
            Cart ({cartItems.length})
          </Link>

          <button onClick={logoutHandler}>
            Logout
          </button>
        </>
      )}

    </div>
  );
}

export default Navbar;