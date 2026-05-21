import { useContext } from 'react';

import Navbar from '../components/Navbar';

import { CartContext } from '../context/CartContext';

import API from '../services/api';

function Checkout() {

  const { cartItems } = useContext(CartContext);

  const token = localStorage.getItem('token');

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const placeOrderHandler = async () => {

    try {

      const response = await API.post(
        '/orders',
        {
          orderItems: cartItems,
          totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      alert('Order Placed Successfully');

    } catch (error) {

      console.log(error);

      alert('Order Failed');
    }
  };

  return (
    <div>

      <Navbar />

      <div className="p-10">

        <h1 className="text-4xl mb-8">
          Checkout
        </h1>

        <div className="text-2xl mb-5">
          Total: ${totalPrice}
        </div>

        <button
          onClick={placeOrderHandler}
          className="bg-black text-white px-6 py-3"
        >
          Place Order
        </button>

      </div>

    </div>
  );
}

export default Checkout;