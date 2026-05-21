import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { 
  ToastContainer,
  // toast 
} from 'react-toastify'

import NavigationBar from './components/NavigationBar';

import Registration from './components/user/Registration'
import Login from './components/user/Login'
import UserProfile from './components/UserProfile'
import Home from './components/Home'
import DisplayTranscribe from './components/transcribe/DisplayTranscribe'
import DisplayAudioId from './components/transcribe/DisplayAudioId'
import DisplayVideoId from './components/transcribe/DisplayVideoId'

import { useUser } from './api_context/UserContext'

function App() {

    const {
    isLoggedIn
  } = useUser()

  return (
    <>
       <ToastContainer
        position="bottom-right"  
        autoClose={3000}          // how long toast stays visible (ms)
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"           // or 'light' | 'dark'
      />

{/* <button onClick={()=>{toast.success('Successful!')} 
      }>btn</button> */}

          <Router>
            <div className="min-h-screen flex flex-col bg-[#080c14] text-slate-100 antialiased relative overflow-hidden">
              {/* Premium Ambient Background Glows */}
              <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-indigo-500/10 blur-[80px] sm:blur-[120px] pointer-events-none z-0 animate-float" style={{ animationDuration: '8s' }}></div>
              <div className="absolute bottom-[-10%] right-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-violet-600/5 blur-[100px] sm:blur-[150px] pointer-events-none z-0 animate-float" style={{ animationDuration: '12s' }}></div>
              <div className="absolute top-[40%] right-[20%] w-[250px] h-[250px] rounded-full bg-blue-500/5 blur-[90px] pointer-events-none z-0"></div>

              <div className="relative z-10 flex flex-col min-h-screen w-full">
                <NavigationBar />  

                {/* Route definitions */}
                <div className='flex-grow w-full flex justify-center items-start p-4 sm:p-6 md:p-8'>
                  <Routes>
                    {/* Home page */}
                    <Route path="/" element={<Home />} />
            
                      {/* All user routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Registration />} />
                    {/* isLoggedIn */}
                    <Route path="/user-profile" element={<UserProfile />} />
            
                      {/* Transcribe links */}
                    <Route path="/transcribe/audio/link" element={<h1>Transcribe audio link</h1>} />
                    <Route path="/transcribe/video/link" element={<h1>Transcribe video link</h1>} />
            
                      {/* Transcribe files */}
                    <Route path="/transcribe/audio/file" element={<h1>Transcribe audio file</h1>} />
                    <Route path="/transcribe/video/file" element={<h1>Transcribe video file</h1>} />
  
                     {/* Display the transcribed data */}
                     <Route path='/transcribe/display' element={<DisplayTranscribe />} />
                     <Route path='/transcribe/display/audio/:id' element={<DisplayAudioId />} />
                     <Route path='/transcribe/display/video/:id' element={<DisplayVideoId />} />
            
                      {/* Catch-all route */}
                    <Route path="*" element={<h1 className="text-center text-xl text-slate-400 mt-10">Page not found</h1>} />
      
                  </Routes>
                </div>
              </div>
            </div>
          </Router>

    </>
  );
}

export default App;
