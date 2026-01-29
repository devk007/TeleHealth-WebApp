import React from 'react';
import { CreditCard, Download } from 'lucide-react';
import { payments } from '../../../data/patientData'; // Assuming you have a payments data file

const Payments = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white/80 border border-slate-100 shadow-sm p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Payments & Billing</h1>
            <p className="text-sm text-slate-500 mt-1">Track invoices and manage cards.</p>
          </div>
          <button className="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            <CreditCard size={16} className="mr-2" />
            Manage Payment Methods
          </button>
        </div>
      </div>

      {payments.length === 0 ? (
        "Hellow"
      ) : (
        <div className="space-y-6">
          <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-slate-100">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">Payment History</h2>
            </div>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        #{payment.invoiceNumber}
                      </div>
                      <div className="text-sm text-gray-500">{payment.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {payment.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${payment.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        payment.status === 'Paid' 
                          ? 'bg-green-100 text-green-800' 
                          : payment.status === 'Pending' 
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 flex items-center justify-end">
                        <Download size={16} className="mr-1" />
                        Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-slate-100">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">Payment Summary</h2>
            </div>
            <div className="p-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                  <div className="text-sm font-medium text-emerald-800">Total Paid</div>
                  <div className="mt-1 text-2xl font-semibold text-emerald-900">
                    ${payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
                  </div>
                </div>
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
                  <div className="text-sm font-medium text-amber-800">Pending</div>
                  <div className="mt-1 text-2xl font-semibold text-amber-900">
                    ${payments.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
                  </div>
                </div>
                <div className="bg-sky-50 rounded-2xl p-4 border border-sky-100">
                  <div className="text-sm font-medium text-sky-800">Insurance Coverage</div>
                  <div className="mt-1 text-2xl font-semibold text-sky-900">
                    $350.00
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
