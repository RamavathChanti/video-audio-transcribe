import { useUser } from "../api_context/UserContext";
import DisplayAudios from "./transcribe/DisplayAudios";
import DisplayVideos from "./transcribe/DisplayVideos";

function UserProfile() {
  const { user, isLoggedIn } = useUser();

  // console.log(user);
  

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-500">
        <h2 className="text-lg font-medium">Please log in to view your profile</h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-start w-full py-6 px-4">
      {/* Profile Card */}
      <div className="w-full max-w-3xl glass-panel rounded-2xl p-6 mb-10 border border-slate-800/80 shadow-2xl">
        
        <div className="flex items-center space-x-5">

          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-500/25">
            {user?.email?.[0]?.toUpperCase() || "U"}
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-100">{user.email}</h1>
            <p className="text-slate-400 text-sm mt-1">Member since {user?.createdAt?.split('T')?.[0] || new Date().toISOString().split('T')[0]}</p>
          </div>

         </div>
        
      </div>

      {/* Audio and Video Sections */}
      <div className="w-full max-w-5xl space-y-10">

        {/* Video Section */}
        <section className="glass-panel rounded-2xl p-6 border border-slate-800/80 shadow-2xl">
          <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
            <span>🎥</span> Your Videos
          </h2>
          <DisplayVideos />
        </section>

        {/* Audio Section */}
        <section className="glass-panel rounded-2xl p-6 border border-slate-800/80 shadow-2xl">
          <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
            <span>🎧</span> Your Audios
          </h2>
          <DisplayAudios />
        </section>

      </div>
    </div>
  );
}

export default UserProfile;
