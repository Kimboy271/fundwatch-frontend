import React from "react";


import {
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";

const Transactions =()=>{


    const transaction = [
    {
      date: "Dec 12, 2025",
      payee: "Kimmy no nawa",
      fund: "TF-300",
      amount: 9500.0,
      status: "Pending",
      days: 4,
    },
    {
      date: "Dec 12, 2025",
      payee: "Bins-Mraz",
      fund: "NCA-003",
      amount: 4000.0,
      status: "Pending",
      days: 4,
    },
    {
      date: "Dec 10, 2025",
      payee: "Meralco",
      fund: "GF-101",
      amount: 7200.0,
      status: "Approved",
      days: 3,
    },
    {
      date: "Dec 09, 2025",
      payee: "Larkin-Yundt",
      fund: "TF-300",
      amount: 7550.0,
      status: "Overdue",
      days: 8,
    },
    {
      date: "Dec 09, 2025",
      payee: "Meralco",
      fund: "GF-101",
      amount: 50000.0,
      status: "Pending",
      days: 7,
    },
  ];


    return(

 <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-800">
                Recent Transactions
              </h3>
              <button className="text-sm text-emerald-600 font-medium hover:text-emerald-700">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3 font-medium">Date</th>
                    <th className="px-6 py-3 font-medium">Reference</th>
                    <th className="px-6 py-3 font-medium">Payee</th>
                    <th className="px-6 py-3 font-medium">Fund</th>
                    <th className="px-6 py-3 font-medium text-right">
                      Net Amount
                    </th>
                    <th className="px-6 py-3 font-medium text-center">
                      Status
                    </th>
                    <th className="px-6 py-3 font-medium text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transaction.map((tr, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-600">{tr.date}</td>
                      <td className="px-6 py-4 text-slate-400">---</td>
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {tr.payee}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-semibold border border-slate-200">
                          {tr.fund}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-800">
                        ₱
                        {tr.amount.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {tr.status === "Approved" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" /> Approved
                            </span>
                          ) : tr.status === "Overdue" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                              <AlertCircle className="w-3 h-3" /> {tr.days} Days
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 border border-orange-200">
                              <Clock className="w-3 h-3" /> {tr.days} Days
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="text-slate-400 hover:text-emerald-600 font-medium text-xs border border-slate-200 hover:border-emerald-500 px-3 py-1 rounded transition-all">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>  

    );


};
export default Transactions;