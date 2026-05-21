import React, { useState, useEffect } from "react";
import { useTranscribe } from "../../api_context/TranscribeContext";
import { handleDownloadDocument } from '../../utils/util'

function DisplayTranscribe() {
  const { loading, data } = useTranscribe();
  const [transcribeData, setTranscribeData] = useState(data?.data);

  useEffect(() => {
    setTranscribeData(data?.data);
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!transcribeData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 dark:text-gray-300">
        <p>No transcription data available.</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center py-6 px-4">
      <div className="w-full max-w-3xl glass-panel rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-800/80">
        <h2 className="text-2xl sm:text-3xl font-bold animate-gradient-text text-center mb-6">
            Transcription Results
        </h2>

        <div className="space-y-6">
          {transcribeData?.url && (
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-xs text-slate-400 mb-1.5 font-semibold uppercase tracking-wider">
                    Source URL:
              </p>
              <a
                href={transcribeData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline break-all text-sm font-medium transition"
              >
                {transcribeData.url}
              </a>
            </div>
          )}

          {transcribeData?.text && (
            <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
              <p className="text-xs text-slate-400 mb-3 font-semibold uppercase tracking-wider">
                Transcribed Text:
              </p>
              <p className="text-slate-100 whitespace-pre-wrap leading-relaxed text-base font-normal">
                {transcribeData.text}
              </p>
            </div>
          )}

          {
            transcribeData?.text && 

            <div className="flex justify-end mt-6">
              <button
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-full shadow-lg shadow-indigo-600/20 transition-all duration-200 active:scale-95 text-sm"
                onClick={() => handleDownloadDocument(transcribeData.text, "transcribe")}
              >
                Download Document
              </button>
          </div>
          }
        </div>
      </div>
    </div>
  );
}

export default DisplayTranscribe;
