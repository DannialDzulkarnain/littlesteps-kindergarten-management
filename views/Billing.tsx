
import React from 'react';
import { mockInvoices, mockStudents } from '../services/mockData';
import { FileText, Download, TrendingUp } from 'lucide-react';

const Billing: React.FC = () => {
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-800">Fees & Billing</h2>
          <p className="text-sm text-gray-500">Track tuition and monthly invoices</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-white border border-gray-100 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors text-xs lg:text-sm">
            Report
          </button>
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-600 transition-colors text-xs lg:text-sm">
            New Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
          <p className="text-[10px] font-bold text-green-600 uppercase tracking-wider mb-2">Collected</p>
          <p className="text-2xl lg:text-3xl font-black text-green-700">$18,450</p>
          <div className="flex items-center gap-2 mt-4 text-green-600 text-[10px] font-bold">
            <TrendingUp size={14} />
            <span>+12% vs last month</span>
          </div>
        </div>
        <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
          <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider mb-2">Pending</p>
          <p className="text-2xl lg:text-3xl font-black text-orange-700">$3,200</p>
          <p className="mt-4 text-orange-600 text-[10px] font-medium uppercase tracking-wider">8 invoices remaining</p>
        </div>
        <div className="bg-red-50 p-6 rounded-3xl border border-red-100">
          <p className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-2">Overdue</p>
          <p className="text-2xl lg:text-3xl font-black text-red-700">$450</p>
          <p className="mt-4 text-red-600 text-[10px] font-medium uppercase tracking-wider">1 account flagged</p>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 bg-gray-50/30">
          <h3 className="font-bold text-gray-800 text-sm lg:text-base">Recent Invoices</h3>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left min-w-[700px]">
            <thead className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
              <tr>
                <th className="px-6 lg:px-8 py-4">Student</th>
                <th className="px-6 lg:px-8 py-4">Description</th>
                <th className="px-6 lg:px-8 py-4">Amount</th>
                <th className="px-6 lg:px-8 py-4">Status</th>
                <th className="px-6 lg:px-8 py-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockInvoices.map(invoice => {
                const student = mockStudents.find(s => s.id === invoice.studentId);
                return (
                  <tr key={invoice.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 lg:px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">
                          {student?.name.charAt(0)}
                        </div>
                        <span className="font-bold text-gray-700 text-sm">{student?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 lg:px-8 py-5">
                      <p className="text-xs text-gray-500">{invoice.description}</p>
                      <p className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">Due: {new Date(invoice.dueDate).toLocaleDateString()}</p>
                    </td>
                    <td className="px-6 lg:px-8 py-5">
                      <span className="font-black text-gray-800 text-sm">${invoice.amount.toFixed(2)}</span>
                    </td>
                    <td className="px-6 lg:px-8 py-5">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black tracking-widest ${
                        invoice.status === 'PAID' 
                          ? 'bg-green-100 text-green-700' 
                          : invoice.status === 'OVERDUE' 
                            ? 'bg-red-100 text-red-700' 
                            : 'bg-orange-100 text-orange-700'
                      }`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 lg:px-8 py-5 text-right">
                      <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all">
                        <Download size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Billing;
