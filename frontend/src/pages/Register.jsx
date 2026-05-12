import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {Link, useNavigate,} from 'react-router-dom';

//function Register({ setIsLogin }) {
function Register() {

  //password toggle
  const [showPassword, setShowPassword] =
    useState(false);


  //confirm password toggle
  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  //navigation
  const navigate = useNavigate();

  //form data storage
  const [formData, setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    password:'',
    confirmPassword:'',
  });

  //error storage
  const [errors, setErrors] = useState({});

  //handle input changes
  const handleChange = (e)=>{
    setFormData({
      ...formData, [e.target.name]:e.target.value,
    });
  };

  //validation function
  const validateForm=()=>{
    let newErrors = {};

    //first name 
    if(!formData.firstName.trim()){
      newErrors.firstName = 'First name is required.';
    }

    else if(formData.firstName.trim().length<2){
      newErrors.firstName = 'First name must contain at least 2 characters.';
    }

    //last name
    if(!formData.lastName.trim()){
      newErrors.lastName = 'Last name is required';
    }

    else if(formData.lastName.trim().length<2){
      newErrors.lastName = 'Last name must contain at least 2 characters.';
    }

    //email
    if(!formData.email.trim()){
      newErrors.email = 'Email is required.';
    }

    else if(!/\S+@\S+\.\S+/.test(formData.email)){
      newErrors.email = 'Invalid email format.'
    }

    //password regex
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    //password
    if(!formData.password){
      newErrors.password = 'Password is required.';
    }

    else if(!passwordRegex.test(formData.password)){
      newErrors.password = 'Password must contain 8 characters, uppercase, lowercase, number and special character';
    }

    //confirm password
    if(formData.confirmPassword!==formData.password){
      newErrors.confirmPassword = 'Password do not match.'
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  //form submit
  const handleSubmit= async(e)=>{
    e.preventDefault();

    //stop if validation fails
    if(!validateForm()){
      return ;
    }

    try{
      const response = await fetch('http://localhost:5000/api/auth/register',{
        method:'POST',
        headers:{
          "Content-Type":'application/json'
        },
        body:JSON.stringify(formData),
      });

      const data = await response.json();

      //success
      if(response.ok){
        alert('Registration Successful');
        navigate('/login');
      }

      //backend error
      else{
        alert(`Registration Failed: ${data.message}`);
      }
    }

    catch(error){
      console.log(error);
      alert('Something went wrong.')
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="auth-title">
          Register
        </h1>

        <p className="auth-subtitle">
          Create your account to continue
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-row">

            <div className="input-group-custom">
              <input
                type="text"
                placeholder="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />

              {errors.firstName && (
                <small className="error-text">{errors.firstName}</small>
              )}
            </div>

            <div className="input-group-custom">
              <input
                type="text"
                placeholder="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />

              {errors.lastName && (
                <small className="error-text">{errors.lastName}</small>
              )}
            </div>

          </div>

          <div className="input-group-custom">
            <input
              type="email"
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />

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
              placeholder="Create Password"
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

          <div className="input-group-custom">

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            <span
              className="eye-icon"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </span>
            {errors.confirmPassword && (
              <small className="error-text">{errors.confirmPassword}</small>
            )}

          </div>

          <button className="auth-btn">
            Create Account
          </button>

        </form>

        {/*login link*/}    
        <div className="auth-link">

          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;