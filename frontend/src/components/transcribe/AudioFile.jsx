import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useTranscribe } from '../../api_context/TranscribeContext';
import { useUser } from '../../api_context/UserContext'
import { toast } from 'react-toastify';

function AudioFile( { param1, param2 }  ) 
{
  const [file, setFile] = useState(null);
  const [downloadURL, setDownloadURL] = useState(null);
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

  const handleFileChange = (event) => 
  {
    const selected = event.target.files[0];

    if (selected && selected.type.startsWith("audio/")) 
    {
      setFile(selected);

      // Create downloadable URL
      const url = URL.createObjectURL(selected);
      setDownloadURL(url);

      console.log("Selected video:", selected);
    } 
    else 
    {
      toast.warn("Please upload a valid audio file.");
      setFile(null);
      setDownloadURL(null);
    }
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
      const formData = new FormData();
      formData.append("audio", file); 
      formData.append("id", user.id); 

      for (const pair of formData.entries()) 
      {
        console.log(pair[0] + ": ", pair[1]);
      }

      navigate('/transcribe/display')

      const res = await transcribe(param1,param2,token,formData);
      
      setFile(null);

      console.log("Response inside the video file:",res);
      
    } 
    catch (error) 
    {
      console.log("Error inside the videofile",error);
    }
  }

  return (
    <div className="w-full h-full flex flex-col items-center gap-6 p-2 sm:p-4">

      {/* Heading */}
      <h1 className="text-xl sm:text-2xl font-bold text-slate-100 text-center tracking-tight">
        Transcribe Your Audio into Text
      </h1>

      {/* Upload Box */}
      {
        !file && (
          <label
            className="
              flex flex-col items-center justify-center 
              w-full max-w-xl h-44 sm:h-48 
              border-2 border-dashed border-slate-700 hover:border-indigo-500
              rounded-2xl cursor-pointer bg-slate-900/30 hover:bg-indigo-500/5 
              transition-all duration-300 group
            "
          >
            <span className="text-indigo-400 group-hover:text-indigo-300 font-semibold text-center flex flex-col items-center gap-2">
              <span className="text-4xl mb-1 group-hover:scale-110 transition duration-300">📤</span>
              <span>Click to upload audio file</span>
            </span>

            <input
              type="file"
              className="hidden"
              accept="audio/*"
              onChange={handleFileChange}
            />
          </label>
        )
      }

      {/* File Name */}
      {file && (
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200">
          <span className="text-xl">🎵</span>
          <span className="font-semibold text-sm truncate max-w-[280px]">{file.name}</span>
        </div>
      )}

      {/* ✅ Download Audio Button */}
      {downloadURL && (
        <a
          href={downloadURL}
          download={file.name}
          className="
            px-6 py-2.5 
            bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-full 
            shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 active:scale-95 transition-all duration-200 
            w-full max-w-xs text-center
          "
        >
          Download Audio File
        </a>
      )}

      {/* Submit Button */}
      <button
          disabled={!file}
          className={`
            px-8 py-3 rounded-full w-full max-w-xs font-bold tracking-wide transition-all duration-300
            ${
              file
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95 cursor-pointer"
                : "bg-slate-800 text-slate-500 border border-slate-800/85 cursor-not-allowed"
            }
          `}
          onClick={handleSubmit}
      >
        Start Transcribing
      </button>

    </div>
  );
}

export default AudioFile;
