import React from "react";


import {
  LayoutDashboard,
  PlusCircle,
  Wallet,
  Users,
  Settings,
  Search,
  Bell,
  Menu,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";

const Sidebar =()=>{

return(

 <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <ArrowUpRight className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">FundWatch</span>
        </div>

 <nav className="flex-1 px-4 space-y-2 mt-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
            Management
          </div>
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            active
          />
          <NavItem icon={<PlusCircle size={20} />} label="New Disbursement" />

          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-8 px-2">
            Administration
          </div>
          <NavItem icon={<Wallet size={20} />} label="Fund Sources" />
          <NavItem icon={<Users size={20} />} label="Payees" />
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </nav>

      

        
{/*Profile Section Start*/}
     <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold">
              JD
            </div>
            <div>
              <p className="text-sm font-medium">Kim Adrian </p>
              <p className="text-xs text-slate-400">Finance Officer</p>
            </div>
          </div>
        </div>
      {/*Profile Section End*/}
      </aside>

);

}
export default Sidebar;