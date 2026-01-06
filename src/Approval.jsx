import React from "react";
import {
  
  FileText,

  CheckCircle2,
  Clock,
} from "lucide-react";

const Approval =()=>{
return(
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">
                  Pending Approval
                </p>
                <h3 className="text-3xl font-bold text-slate-800">4 Records</h3>
                <p className="text-xs text-orange-500 mt-2 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Requires immediate action
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center border border-orange-100">
                <FileText className="w-6 h-6 text-orange-500" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">
                  Total Approved
                </p>
                <h3 className="text-3xl font-bold text-slate-800">1 Record</h3>
                <p className="text-xs text-emerald-500 mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Processed this month
                </p>
              </div>
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </div>
            </div>
          </section>
);

};
export default Approval;