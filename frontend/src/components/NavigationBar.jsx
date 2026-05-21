import { Link , useNavigate } from "react-router-dom";
import { useUser } from '../api_context/UserContext'
import { toast } from "react-toastify";

function NavigationBar() {

  const {
    user,
    logout,
    isLoggedIn
  } = useUser()

  const navigate = useNavigate()
  
  return (

    <nav className="sticky top-0 z-50 flex flex-col sm:flex-row justify-between items-center px-6 py-4 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      
      <Link
        to="/"
        className="font-extrabold text-3xl tracking-tight bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-400 bg-clip-text text-transparent hover:opacity-90 transition-opacity duration-200 mb-4 sm:mb-0 sm:ml-4"
      >
        Transcribe.ai
      </Link>

      <div className="flex flex-row items-center justify-end gap-3 p-2 bg-slate-900/50 border border-slate-800/80 rounded-full shadow-inner">
        
        {/* Display user */}
        {isLoggedIn && (
          <div 
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-full hover:bg-slate-800/40 transition duration-200 cursor-pointer"
            onClick={()=>navigate(`/user-profile`)}
            >
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white font-bold text-sm shadow-md shadow-indigo-500/20">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-sm font-medium text-slate-200 max-w-[150px] sm:max-w-[200px] truncate hidden xs:block">
              {user.email}
            </h1>
          </div>
        )}
      
        {/* Login / Logout button */}
        {
            isLoggedIn ? 
            (
              <div className="flex flex-row gap-2">

                <button
                  onClick={()=>{
                    navigate('/transcribe/display')
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-2 px-4 rounded-full transition-all duration-200 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-95"
                >
                  Last transcribe 
                </button>

                <button
                  onClick={()=>{
                    navigate('/')
                    logout()
                    toast.success('Logged out successfully')
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm py-2 px-4 rounded-full transition-all duration-200 active:scale-95 border border-slate-700"
                >
                  Logout
                </button>

              </div>
            ) : 
            (
              <Link
                to="/login"
                className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm py-2 px-6 rounded-full transition-all duration-200 shadow-md shadow-indigo-600/10 active:scale-95"
              >
                Login
              </Link>
            )
        }
        
      </div>

    </nav>
    
  );
}

export default NavigationBar;