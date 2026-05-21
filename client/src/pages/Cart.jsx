import { useContext } from 'react';

import Navbar from '../components/Navbar';

import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';
function Cart() {

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  // TOTAL PRICE

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
  

  return (
    <div>

      <Navbar />

      <div className="p-10">

        <h1 className="text-4xl mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          <h2>No Items In Cart</h2>

        ) : (

          <div className="space-y-5">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="border p-4 rounded"
              >

                <h2 className="text-2xl">
                  {item.name}
                </h2>

                <p className="text-xl">
                  ${item.price}
                </p>

                <div className="flex gap-3 items-center mt-3">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                    className="bg-gray-300 px-3 py-1"
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                    className="bg-gray-300 px-3 py-1"
                  >
                    +
                  </button>

                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                  className="bg-red-500 text-white px-4 py-2 mt-4"
                >
                  Remove
                </button>

              </div>
            ))}

            <div className="text-3xl font-bold mt-10">

              Total: ${totalPrice}
                <Link to="/checkout">

  <button className="bg-black text-white px-6 py-3 mt-5">

    Proceed To Checkout

  </button>

</Link>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default Cart;