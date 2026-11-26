import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { History as HistoryIcon, ArrowRight, Trash2 } from 'lucide-react';

export const History: React.FC = () => {
  const { history } = useApp();
  const navigate = useNavigate();

  const historyItems = history.map(h => ({
    ...h,
    tool: TOOLS_REGISTRY.find(t => t.id === h.toolId)
  })).filter(h => h.tool);

  return (
    <div className="py-12 bg-[#F4EDE4] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 sm:p-10 mb-8 flex items-center justify-between gap-6 shadow-sm">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#2A9D8F] mb-3">
              <HistoryIcon className="w-3.5 h-3.5" />
              <span>Activity Log</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#171717] tracking-tight">
              Tool Usage History
            </h1>
            <p className="text-[#68615B] text-sm font-medium mt-1">
              Review your recently accessed and executed online tools.
            </p>
          </div>
        </div>

        {historyItems.length === 0 ? (
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-16 text-center shadow-sm">
            <h3 className="text-xl font-extrabold text-[#171717] mb-2">No History Yet</h3>
            <p className="text-[#68615B] text-sm mb-6">Start using tools from the directory to build your history log.</p>
            <Link to="/tools" className="px-6 py-3 text-xs font-bold text-white bg-[#E76F51] rounded-xl shadow-md inline-block">
              Explore Tools
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {historyItems.map((item, idx) => (
              <div 
                key={idx}
                onClick={() => navigate(item.tool!.route)}
                className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-2xl p-5 flex items-center justify-between hover:border-[#E76F51] transition-all cursor-pointer group shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#E76F51] uppercase tracking-wider">{item.tool!.categoryLabel}</span>
                    <h4 className="text-base font-extrabold text-[#171717] group-hover:text-[#E76F51]">{item.tool!.name}</h4>
                    <p className="text-xs text-[#68615B]">{new Date(item.timestamp).toLocaleString()}</p>
                  </div>
                </div>

                <div className="w-9 h-9 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#68615B] group-hover:bg-[#E76F51] group-hover:text-white transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
