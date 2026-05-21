import React , { useState } from 'react'
import { Link , useNavigate } from 'react-router-dom'

import VideoFile from './transcribe/VideoFile'
import VideoLink from './transcribe/VideoLink'
import AudioFile from './transcribe/AudioFile'
import AudioLink from './transcribe/AudioLink'

function Home() 
{


  const [ param1 , setParam1 ] = useState( 'video' )
  const [ param2 , setParam2 ] = useState( 'file' )
  
  // const navigate = useNavigate();
  const handleNavigation = ()=>
  {
    // navigate(`/transcribe/${param1}/${param2}`)
    console.log(param1);
    console.log(param2);
    
  }

  return (
    <div className="w-full max-w-4xl p-4 md:p-8 flex flex-col items-center gap-8">

      {/*  Button Panel */}
      <div className="w-full max-w-sm flex flex-col gap-3">

        {/* Row 1 */}
        <div className="flex gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          <button 
          className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300
              ${param1 === 'video'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200'
              }`}
          onClick={()=>{
            setParam1('video')
          }}
          >
            🎥 Video
          </button>

          <button 
          className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300
              ${param1 === 'audio'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200'
              }`}
          onClick={()=>{setParam1('audio')
          }}
          >
            🎧 Audio
          </button>
        </div>

        {/* Row 2 */}
        <div className="flex gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          <button 
          className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300
              ${param2 === 'file'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200'
              }`}
          onClick={()=>{setParam2('file')
          }}
          >
            📂 Upload File
          </button>

          <button 
          className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300
              ${param2 === 'link'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200'
              }`}
          onClick={()=>{setParam2('link')
          }}
          >
            🔗 Paste Link
          </button>
        </div>

      </div>

      {/*  Main Content Box */}
      <div className="w-full glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-slate-800">
      
          {
            param1 === 'video' && param2 === 'file' && (
              <VideoFile param1 = {param1} param2={param2}/>
          )}
    
          {
            param1 === 'video' && param2 === 'link' && (
              <VideoLink param1 = {param1} param2={param2} />
          )}
    
          {
            param1 === 'audio' && param2 === 'file' && (
                <AudioFile param1 = {param1} param2={param2} />
          )}
        
          {
              param1 === 'audio' && param2 === 'link' && (
                  <AudioLink param1 = {param1} param2={param2} />
          )}
          
      </div>

    </div>
  )
}

export default Home
