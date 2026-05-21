import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranscribe } from '../../api_context/TranscribeContext';
import { useUser } from '../../api_context/UserContext';
import { handleDownloadDocument } from '../../utils/util';

function DisplayAudioId() {
  const { id } = useParams();

  const { loading, get_Audio_video_id, audiodata } = useTranscribe();
  const { token } = useUser();

  const fetchData = async () => {
    try {
      await get_Audio_video_id(token, id, "audio");
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center py-6 px-4">
      {audiodata && audiodata.map((item) => (
        <div
          key={item._id}
          className="w-full max-w-3xl glass-panel rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-800/80 mb-6"
        >
          {item.audio && (
            <h2 className="text-xl sm:text-2xl font-bold animate-gradient-text text-center mb-6">
              {item.audio.originalname}
            </h2>
          )}

          {item.url && (
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 my-4 flex flex-col items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Audio Player</span>
              <audio
                controls
                src={item.url}
                className="w-full"
              />
            </div>
          )}

          <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 my-4">
            <p className="text-xs text-slate-400 mb-3 font-semibold uppercase tracking-wider">
              Transcribed Text:
            </p>
            <p className="text-slate-100 whitespace-pre-wrap leading-relaxed text-base font-normal">
              {item.text}
            </p>
          </div>

          <div className="flex justify-end mt-6">
            <button
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-full shadow-lg shadow-indigo-600/20 transition-all duration-200 active:scale-95 text-sm"
              onClick={() => handleDownloadDocument(item.text, "audio_transcribe")}
            >
              Download Document
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DisplayAudioId;