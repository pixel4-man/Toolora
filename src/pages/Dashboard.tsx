import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { 
  Sparkles, Heart, History, ArrowRight, ShieldCheck, LogOut, User as UserIcon 
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { currentUser, userProfile, signOut } = useAuth();
  const { favorites, history } = useApp();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error("Sign out failed", error);
    }
  };

  if (!currentUser) {
    return null;
  }

  const favoriteTools = TOOLS_REGISTRY.filter(t => favorites.includes(t.id));
  const recentHistoryTools = history.slice(0, 5).map(h => ({
    ...h,
    tool: TOOLS_REGISTRY.find(t => t.id === h.toolId)
  })).filter(h => h.tool);

  return (
    <div className="py-12 bg-[#F4EDE4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Banner */}
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 sm:p-10 mb-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-5 text-center sm:text-left flex-col sm:flex-row">
            {currentUser.photoURL ? (
              <img 
                src={currentUser.photoURL} 
                alt={currentUser.displayName || 'User'} 
                className="w-20 h-20 rounded-2xl object-cover border-2 border-[#E76F51] shadow-md"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-[#E76F51]/10 text-[#E76F51] flex items-center justify-center text-3xl font-extrabold shadow-sm">
                {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E76F51]/10 text-[#E76F51] uppercase">
                  {userProfile?.plan || 'Free'} Plan
                </span>
                <span className="text-xs font-semibold text-[#2A9D8F] bg-[#2A9D8F]/10 px-2.5 py-0.5 rounded-full">
                  Google Verified
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#171717]">
                Welcome back, {currentUser.displayName || 'Toolora User'}!
              </h1>
              <p className="text-[#68615B] text-sm font-medium">{currentUser.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/pricing"
              className="px-5 py-3 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-md flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Upgrade Plan
            </Link>
            <button 
              onClick={handleSignOut}
              className="p-3 text-[#68615B] hover:text-red-600 bg-[#F4EDE4] border border-[#E8DCCF] rounded-xl transition-colors flex items-center gap-2 text-xs font-bold"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#68615B] uppercase">Saved Favorites</span>
              <div className="p-2 rounded-xl bg-[#E76F51]/10 text-[#E76F51]">
                <Heart className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-[#171717]">{favorites.length}</div>
            <p className="text-xs text-[#68615B] mt-1">Tools pinned for quick access</p>
          </div>

          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#68615B] uppercase">Usage History</span>
              <div className="p-2 rounded-xl bg-[#2A9D8F]/10 text-[#2A9D8F]">
                <History className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-[#171717]">{history.length}</div>
            <p className="text-xs text-[#68615B] mt-1">Total tools executed</p>
          </div>

          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#68615B] uppercase">Firestore Sync</span>
              <div className="p-2 rounded-xl bg-[#2A9D8F]/10 text-[#2A9D8F]">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-[#171717]">Active</div>
            <p className="text-xs text-[#68615B] mt-1">Cloud document secured</p>
          </div>
        </div>

        {/* Recent & Favorites Quick View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Favorites */}
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-extrabold text-[#171717]">Favorite Tools</h3>
              <Link to="/favorites" className="text-xs font-bold text-[#E76F51] hover:underline">View All</Link>
            </div>

            {favoriteTools.length === 0 ? (
              <div className="text-center py-8 text-[#68615B] text-sm">
                No favorite tools yet. Click the heart icon on any tool card to pin it here.
              </div>
            ) : (
              <div className="space-y-3">
                {favoriteTools.slice(0, 4).map(tool => (
                  <div 
                    key={tool.id}
                    onClick={() => navigate(tool.route)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] hover:border-[#E76F51] cursor-pointer group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-[#E76F51] uppercase">{tool.categoryLabel}</span>
                      <h4 className="text-sm font-extrabold text-[#171717] group-hover:text-[#E76F51]">{tool.name}</h4>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#68615B] group-hover:translate-x-1 transition-transform" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent History */}
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-extrabold text-[#171717]">Recent Activity</h3>
              <Link to="/history" className="text-xs font-bold text-[#E76F51] hover:underline">View All</Link>
            </div>

            {recentHistoryTools.length === 0 ? (
              <div className="text-center py-8 text-[#68615B] text-sm">
                No recent tool history. Start using tools to see your activity log here.
              </div>
            ) : (
              <div className="space-y-3">
                {recentHistoryTools.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => navigate(item.tool!.route)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] hover:border-[#E76F51] cursor-pointer group"
                  >
                    <div>
                      <h4 className="text-sm font-extrabold text-[#171717] group-hover:text-[#E76F51]">{item.tool!.name}</h4>
                      <p className="text-[10px] text-[#68615B]">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#68615B] group-hover:translate-x-1 transition-transform" />
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
