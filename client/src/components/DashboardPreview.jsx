import React from 'react';
import { Activity, GitCommit, Users, TrendingUp, Briefcase, Eye, Bookmark, Lock, ChevronLeft, ChevronRight, RotateCw, Share, Plus, Grid3x3, Search, Bell, Settings, Home, FolderKanban, BarChart3, User, ArrowUpRight } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section className="relative px-6 pt-10 pb-28 z-20 -mt-8 max-w-6xl mx-auto">
      
      {/* MacBook outer shell */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a] shadow-2xl shadow-black/60 overflow-hidden">
        
        {/* macOS Title Bar */}
        <div className="flex items-center px-4 py-2.5 bg-[#1a1a1a] border-b border-white/[0.06]">
          {/* Traffic lights */}
          <div className="flex gap-2 mr-6">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-110 transition-all cursor-pointer"></div>
            <div className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-110 transition-all cursor-pointer"></div>
            <div className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-110 transition-all cursor-pointer"></div>
          </div>
          
          {/* Navigation buttons */}
          <div className="flex items-center gap-1 mr-3 text-gray-600">
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
          </div>
          
          {/* URL Bar */}
          <div className="flex-1 max-w-xl mx-auto">
            <div className="flex items-center gap-2 bg-[#0e0e0e] rounded-lg px-3 py-1.5 border border-white/[0.06]">
              <Lock size={11} className="text-gray-600 shrink-0" />
              <span className="text-[12px] font-mono text-gray-500 truncate">phazeit.app/dashboard</span>
            </div>
          </div>
          
          {/* Right toolbar */}
          <div className="flex items-center gap-2 ml-3 text-gray-600">
            <Share size={14} />
            <Plus size={14} />
            <Grid3x3 size={14} />
          </div>
        </div>

        {/* App Layout */}
        <div className="flex min-h-[480px]">
          
          {/* Sidebar */}
          <div className="hidden md:flex w-56 bg-[#0e0e0e] border-r border-white/[0.05] flex-col py-5 px-3 shrink-0">
            
            {/* User section */}
            <div className="flex items-center gap-3 px-3 mb-7">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center text-white text-[10px] font-mono font-bold shadow-lg shadow-purple-900/40">AM</div>
              <div>
                <div className="text-white text-[13px] font-medium">Aakash M.</div>
                <div className="text-[10px] text-gray-600 font-mono">Final Year, CSE</div>
              </div>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05] mb-5 cursor-pointer hover:bg-white/[0.05] transition-colors">
              <Search size={13} className="text-gray-600" />
              <span className="text-[11px] text-gray-600 font-sans">Search...</span>
              <span className="ml-auto text-[9px] text-gray-700 font-mono bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.06]">Ctrl K</span>
            </div>

            {/* Nav items */}
            <nav className="space-y-0.5 flex-1">
              <SidebarItem icon={<Home size={15} />} label="Dashboard" active />
              <SidebarItem icon={<FolderKanban size={15} />} label="Projects" count={6} />
              <SidebarItem icon={<GitCommit size={15} />} label="Contributions" count={287} />
              <SidebarItem icon={<BarChart3 size={15} />} label="Analytics" />
              <SidebarItem icon={<User size={15} />} label="Profile" />
              
              <div className="pt-4 mt-4 border-t border-white/[0.04]">
                <SidebarItem icon={<Bell size={15} />} label="Notifications" count={3} />
                <SidebarItem icon={<Settings size={15} />} label="Settings" />
              </div>
            </nav>

            {/* Status */}
            <div className="px-3 pt-4 border-t border-white/[0.04]">
              <div className="text-[9px] text-gray-700 font-mono uppercase tracking-widest mb-2">Current Phase</div>
              <div className="text-[11px] text-gray-400 font-sans">Capstone - Phase 3/5</div>
              <div className="mt-2 h-1 bg-white/[0.04] rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-gradient-to-r from-purple-600 to-fuchsia-500 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-5 md:p-6 bg-[#0a0a0a] overflow-hidden">
            
            {/* Top bar */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white text-base font-medium font-sans">Dashboard</h2>
                <p className="text-[11px] text-gray-600 font-mono mt-0.5">Last updated 2 minutes ago</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-gray-500 text-[11px] font-sans hover:bg-white/[0.07] transition-colors cursor-pointer">
                  <RotateCw size={11} /> Refresh
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 text-white text-[11px] font-sans hover:bg-purple-500 transition-colors shadow-lg shadow-purple-900/30 cursor-pointer">
                  <Plus size={11} /> New Phase
                </button>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <MetricCard label="Active Phases" value="14" trend="+3" positive />
              <MetricCard label="Contributions" value="287" trend="+42" positive />
              <MetricCard label="Recruiter Views" value="1.2k" trend="+18%" positive />
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              
              {/* Recent Contributions - 3 cols */}
              <div className="md:col-span-3 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white text-[13px] font-medium font-sans">Recent Contributions</h3>
                  <span className="text-[10px] font-mono text-gray-600 bg-white/[0.03] px-2 py-0.5 rounded border border-white/[0.05]">Last 30 days</span>
                </div>

                {/* Table header */}
                <div className="grid grid-cols-12 gap-2 pb-2 border-b border-white/[0.04] mb-2">
                  <div className="col-span-5 text-[9px] font-mono text-gray-700 uppercase tracking-widest">Project</div>
                  <div className="col-span-3 text-[9px] font-mono text-gray-700 uppercase tracking-widest">Task</div>
                  <div className="col-span-2 text-[9px] font-mono text-gray-700 uppercase tracking-widest text-right">Points</div>
                  <div className="col-span-2 text-[9px] font-mono text-gray-700 uppercase tracking-widest text-right">When</div>
                </div>

                <div className="space-y-0.5">
                  <ContributionRow project="Final-year capstone" task="Backend API" points="+24" time="2h ago" />
                  <ContributionRow project="Hackathon" task="ML Model" points="+18" time="1d ago" />
                  <ContributionRow project="DBMS group project" task="Schema design" points="+11" time="3d ago" />
                  <ContributionRow project="Web dev lab" task="Auth module" points="+8" time="5d ago" />
                </div>
              </div>

              {/* Right Panel - 2 cols */}
              <div className="md:col-span-2 space-y-3">
                
                {/* Recruiter Interest */}
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
                  <h3 className="text-white text-[13px] font-medium font-sans mb-4">Recruiter Interest</h3>
                  <div className="space-y-3">
                    <InterestRow company="Acme Tech" status="Shortlisted" icon={<Briefcase size={12} />} color="bg-purple-500/20 text-purple-400" />
                    <InterestRow company="ByteForge" status="Viewed profile" icon={<Eye size={12} />} color="bg-white/[0.04] text-gray-500" />
                    <InterestRow company="Lumen Labs" status="Saved" icon={<Bookmark size={12} />} color="bg-white/[0.04] text-gray-500" />
                  </div>
                </div>

                {/* Velocity Chart */}
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white text-[13px] font-medium font-sans">Velocity</h3>
                    <span className="text-purple-400 text-[11px] font-mono flex items-center gap-0.5"><ArrowUpRight size={11} /> 24%</span>
                  </div>
                  <div className="h-20 flex items-end gap-[3px]">
                    {[3, 5, 4, 6, 8, 7, 10, 9, 6, 11, 14, 12, 16, 15, 20, 18, 22, 25, 28, 24].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm transition-all duration-300"
                        style={{
                          height: `${(h / 28) * 100}%`,
                          background: i >= 16
                            ? 'linear-gradient(to top, rgb(147, 51, 234), rgb(192, 132, 252))'
                            : `rgba(255,255,255,${0.03 + (i / 60)})`,
                        }}
                      ></div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[9px] font-mono text-gray-700">4 weeks ago</span>
                    <span className="text-[9px] font-mono text-gray-700">Today</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SidebarItem = ({ icon, label, active = false, count }) => (
  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${active ? 'bg-white/[0.06] text-white' : 'text-gray-600 hover:text-gray-400 hover:bg-white/[0.03]'}`}>
    {icon}
    <span className="text-[12px] font-sans flex-1">{label}</span>
    {count !== undefined && (
      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${active ? 'text-purple-400 bg-purple-500/10' : 'text-gray-700 bg-white/[0.03]'}`}>{count}</span>
    )}
  </div>
);

const MetricCard = ({ label, value, trend, positive }) => (
  <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4 group hover:bg-white/[0.025] transition-colors">
    <div className="flex items-center justify-between mb-3">
      <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">{label}</span>
      <span className={`text-[10px] font-mono flex items-center gap-0.5 ${positive ? 'text-purple-400' : 'text-gray-500'}`}>
        <TrendingUp size={10} /> {trend}
      </span>
    </div>
    <div className="text-2xl font-serif font-medium text-white tracking-tight">{value}</div>
  </div>
);

const ContributionRow = ({ project, task, points, time }) => (
  <div className="grid grid-cols-12 gap-2 items-center py-2.5 px-2 rounded-lg hover:bg-white/[0.025] transition-colors cursor-pointer group">
    <div className="col-span-5 flex items-center gap-2.5">
      <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0 group-hover:shadow-[0_0_6px_rgba(168,85,247,0.8)] transition-shadow"></div>
      <span className="text-white text-[12px] font-sans truncate">{project}</span>
    </div>
    <div className="col-span-3">
      <span className="text-gray-600 text-[11px] font-sans">{task}</span>
    </div>
    <div className="col-span-2 text-right">
      <span className="text-purple-400 text-[11px] font-mono">{points}</span>
    </div>
    <div className="col-span-2 text-right">
      <span className="text-gray-700 text-[11px] font-mono">{time}</span>
    </div>
  </div>
);

const InterestRow = ({ company, status, icon, color }) => (
  <div className="flex items-center gap-3 group">
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold border border-white/[0.06] ${color}`}>
      {company.charAt(0)}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-white text-[12px] font-sans font-medium truncate">{company}</div>
      <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-0.5">
        {icon}
        <span>{status}</span>
      </div>
    </div>
  </div>
);

export default DashboardPreview;
