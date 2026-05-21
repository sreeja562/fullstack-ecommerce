import { useState } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

function Login() {

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post(
        '/auth/login',
        formData
      );

      // SAVE TOKEN

      localStorage.setItem(
        'token',
        response.data.token
      );

      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      );

      alert('Login Successful');

      console.log(response.data);

    } catch (error) {

      console.log(error);

      alert('Login Failed');
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex justify-center mt-20">
        <form
          onSubmit={handleSubmit}
          className="border p-8 rounded w-96"
        >

          <h1 className="text-3xl mb-5">
            Login
          </h1>

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="border w-full p-2 mb-4"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="border w-full p-2 mb-4"
          />

          <button className="bg-black text-white w-full py-2">
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;