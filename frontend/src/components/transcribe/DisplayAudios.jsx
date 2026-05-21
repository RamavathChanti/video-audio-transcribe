import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useTranscribe } from '../../api_context/TranscribeContext';
import { useUser } from '../../api_context/UserContext';

function DisplayAudios() {
  const navigate = useNavigate();

  const { getAll_Audio_video, allAudios } = useTranscribe();
  const { token, user } = useUser();

  // Track which cards are expanded
  const [expandedCards, setExpandedCards] = useState({});

  useEffect(() => {
    const fetchAudios = async () => {
      try {
        await getAll_Audio_video(token, { id: user.id }, 'audio');
      } catch (err) {
        console.error('Error fetching audios:', err);
      }
    };
    fetchAudios();
  }, [token, user]);

  // Toggle Read More / Read Less
  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full bg-slate-950/40 rounded-xl p-4 sm:p-6 border border-slate-900/50">
      {allAudios && allAudios.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allAudios.map((item) => {
            const isExpanded = expandedCards[item._id];

            return (
              <div
                key={item._id}
                onClick={() => navigate(`/transcribe/display/audio/${item._id}`)}
                className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 hover:border-slate-700/80 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col items-center p-5 cursor-pointer hover:-translate-y-1"
              >
                {/* 🎧 Audio Player Name */}
                {item.audio?.originalname && (
                  <p className="text-sm font-semibold text-indigo-400 break-all text-center mb-3 hover:text-indigo-300 transition hover:underline">
                    🎵 {item.audio.originalname}
                  </p>
                )}

                {/* 🔗 Audio URL */}
                {item.url && (
                  <a
                    href={
                      item.url.startsWith('http')
                        ? item.url
                        : `https://${item.url}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-sm font-semibold text-indigo-400 break-all text-center mb-3 hover:text-indigo-300 transition hover:underline"
                  >
                    🔗 {item.url}
                  </a>
                )}

                {/* 📝 Truncated text preview */}
                <div
                  className={`text-slate-300 text-sm text-center leading-relaxed transition-all duration-300 ease-in-out ${
                    isExpanded ? 'max-h-[500px]' : 'max-h-24'
                  } overflow-hidden`}
                >
                  {item.text}
                </div>

                {/* 👇 Read More / Read Less button */}
                {item.text && item.text.length > 200 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(item._id);
                    }}
                    className="mt-3 text-xs font-bold uppercase tracking-wider text-indigo-400 hover:text-indigo-300 focus:outline-none"
                  >
                    {isExpanded ? 'Read less' : 'Read more'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-slate-400 text-sm py-8">
          No audio files found.
        </p>
      )}
    </div>
  );
}

export default DisplayAudios;
