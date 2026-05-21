import  { useState, useEffect } from "react";
import { Link , useNavigate } from "react-router-dom";
import { toast } from 'react-toastify'
import  {validateEmail , validatePassword } from '../../utils/util'
import { useUser } from '../../api_context/UserContext'

function Registration() 
{
  const navigate = useNavigate();

  const { 
    registration , 
    error,
    setError
  } = useUser();

  useEffect(() => {
    setError('');
  }, [setError]);
    

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => 
  {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validate = () => {
    const newErrors = {};

    const mail = validateEmail(user.email)
    const pass = validatePassword(user.password)
    
    if( mail  )
    {
      newErrors.email = mail
    }

    if( pass )
    {
      newErrors.password = pass
    } 

    // console.log(newErrors);

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => 
    {
        e.preventDefault();

        if (validate()) 
        {
          const response = await registration(user);

          console.log(response);
          // console.log(error);

          if( response)
          {
            toast.success("Registration successful!")
            setUser({ email: "", password: "" });
            navigate('/')
            return
          }
          else
          {
            toast.error("Registration failed!")
          }
          
        }
        else
        {
          toast.error("Registration failed!")
        }
  };

  return (
    <div className="w-full max-w-md glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800/85">

      <h2 className="text-3xl font-extrabold text-center animate-gradient-text mb-6 mt-2">
        Create Account 🚶
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email Field */}
        <div>
          <label className="block text-slate-300 font-semibold text-sm mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 bg-slate-950 border rounded-xl shadow-sm focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-500 focus:ring-red-500/20 text-red-200"
                : "border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20 text-slate-200 placeholder-slate-500"
            }`}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-slate-300 font-semibold text-sm mb-1.5">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={user.password}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 bg-slate-950 border rounded-xl shadow-sm focus:outline-none focus:ring-2 ${
              errors.password
                ? "border-red-500 focus:ring-red-500/20 text-red-200"
                : "border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20 text-slate-200 placeholder-slate-500"
            }`}
          />
          {errors.password && (
            <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.password}</p>
          )}
        </div>

        {/* error from backend */}
        
        {
          error && <p className="text-red-400 text-xs mt-1.5 font-medium">{error}</p>
        }

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-full transition-all duration-300 shadow-lg shadow-indigo-600/20 active:scale-95 text-center mt-4"
        >
          Register
        </button>
      </form>

      {/* Already have account */}
      <p className="text-center text-slate-400 text-sm mt-6">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-indigo-400 font-semibold hover:text-indigo-300 hover:underline transition duration-150"
        >
          Login here
        </Link>
      </p>
    </div>
  );
}

export default Registration;