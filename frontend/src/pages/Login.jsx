import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';


//function Login({ setIsLogin }) {
function Login() {
  //for showing/hiding password
  const [showPassword, setShowPassword] =
    useState(false);

  //for navigation
  const navigate = useNavigate();

  //storing form data
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  //creating error state
  const [errors, setErrors] = useState({}); //this will store error message

  //validation function
  const validateForm = () => {
    let newErrors = {};

    //email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required!';
    }

    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format.'
    }

    //password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!formData.password) {
      newErrors.password = 'Password is required!'
    }

    else if (!passwordRegex.test(formData.password)) {
      newErrors.password = 'Password must contain 8 characters, uppercas, lowercase, number and special character.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  //handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //handle login submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Response:', data);

      //login successful
      if (response.ok) {
        localStorage.setItem("token", data.token); //storing token in local storage
       // localStorage.setItem("userName",data.userName); //storing username

        alert('Login Successful');
        navigate('/dashboard'); // render to dashboard after login 
      }

      //login failed
      else {
        alert(`Login Failed: ${data.message}`);
      }

    }
    catch (error) {
      alert(`Something went wrong.`);
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="auth-title">
          Login
        </h1>

        <p className="auth-subtitle">
          Welcome back! Please login
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group-custom">
            <input type="email" placeholder="Email Address" name="email" value={formData.email} onChange={handleChange} />

            {errors.email && (
              <small className="error-text">{errors.email}</small>
            )}
          </div>

          <div className="input-group-custom">
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Registered Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />

            <span
              className="eye-icon"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </span>

            {errors.password && (
              <small className="error-text">{errors.password}</small>
            )}

          </div>

          <button className="auth-btn">
            Login
          </button>

        </form>

        <div className="auth-link">

          Don't have an account?{" "}

          <Link to="/register">
            Register
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;