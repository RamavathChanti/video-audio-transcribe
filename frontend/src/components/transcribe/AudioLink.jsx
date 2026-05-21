import  { useState } from "react";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

import { isValidYouTubeUrl } from '../../utils/util'
import { useTranscribe } from '../../api_context/TranscribeContext';
import { useUser } from '../../api_context/UserContext'


function AudioLink( { param1, param2 } ) {
  const [url, setUrl] = useState("");

  const navigate = useNavigate();


  const { 
    transcribe,
    // loading,
   } = useTranscribe();

  const { 
    user,
    token,
    isLoggedIn 
  } = useUser();
  
    const handleChange = (e) => {
      setUrl(e.target.value);
    };

    const handleSubmit = async ()=>
  {
    if( !isLoggedIn )
    {
      navigate('/login')
      toast.warn('Please Login First')
      return;
    }
    
    try 
    {
      if (!isValidYouTubeUrl(url)) 
      {
        toast.error("Invalid YouTube URL");
        return;
      }

      const payload = {
        id:user.id,
        url:url
      }

      navigate('/transcribe/display')

      const res = await transcribe(param1,param2,
        token,
        payload,
        'json');

        setUrl('')
      
      console.log("Response inside the Audio Link:",res);
      
    } 
    catch (error) 
    {
      console.log("Error inside the Audio Link",error);
    }
  }
  
    return (
      <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-2 sm:p-4">
  
        <h1 className="text-xl sm:text-2xl font-bold text-slate-100 text-center tracking-tight">
          Transcribe YouTube Audio to Text
        </h1>
  
        <div className="w-full max-w-md p-6 rounded-2xl shadow-xl border border-slate-800/80 bg-slate-900/50 backdrop-blur-md">
          
          <h2 className="text-lg font-semibold mb-3 text-slate-200 text-center">
            Enter YouTube Video/Audio Link
          </h2>
  
          <input
            type="text"
            placeholder="https://youtube.com/watch?v=..."
            value={url}
            onChange={handleChange}
            className="
              w-full p-3 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-200 placeholder-slate-500 transition
            "
          />
  
          <button
            disabled={!url}
            className={`
              w-full mt-5 py-3 rounded-full font-bold tracking-wide transition-all duration-300
              ${url
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95 cursor-pointer"
                : "bg-slate-800 text-slate-500 border border-slate-800/85 cursor-not-allowed"}
            `}
            onClick={handleSubmit}
          >
            Start Transcribing
          </button>
        </div>
      </div>
    );
}

export default AudioLink
