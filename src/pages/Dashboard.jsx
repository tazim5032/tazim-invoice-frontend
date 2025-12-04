import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  // Dummy user data (replace with API data)
  const [user, setUser] = useState({ fullName: "Fakhrul Islam", email: "fakhrul@gmail.com" });
  
  // Dummy invoices data
  const [invoices, setInvoices] = useState([
    { id: 'INV001', client: 'ABC Ltd', amount: 500, status: 'Paid', date: '2025-12-01' },
    { id: 'INV002', client: 'XYZ Corp', amount: 1200, status: 'Unpaid', date: '2025-12-03' },
    { id: 'INV003', client: 'Global Inc', amount: 800, status: 'Pending', date: '2025-12-04' },
  ]);

  // Summary counts
  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter(i => i.status === 'Paid').length;
  const unpaidInvoices = invoices.filter(i => i.status === 'Unpaid').length;
  const pendingInvoices = invoices.filter(i => i.status === 'Pending').length;

  return (
    <div className="min-h-screen flex bg-gray-900 text-gray-200">
      
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6 text-indigo-400">InvoicePro</h2>
        <nav className="flex flex-col gap-4">
          <a href="#" className="hover:text-indigo-300 transition">Dashboard</a>
          <a href="#" className="hover:text-indigo-300 transition">Invoices</a>
          <a href="#" className="hover:text-indigo-300 transition">Clients</a>
          <a href="#" className="hover:text-indigo-300 transition">Settings</a>
          <a href="#" className="hover:text-red-500 transition mt-auto">Logout</a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 bg-gray-900">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div>
            <span className="text-gray-400 mr-4">Welcome, {user.fullName}</span>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 shadow hover:shadow-indigo-500/50 transition">
            <h3 className="text-gray-400 text-sm">Total Invoices</h3>
            <p className="text-2xl font-bold">{totalInvoices}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow hover:shadow-green-500/50 transition">
            <h3 className="text-gray-400 text-sm">Paid</h3>
            <p className="text-2xl font-bold">{paidInvoices}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow hover:shadow-red-500/50 transition">
            <h3 className="text-gray-400 text-sm">Unpaid</h3>
            <p className="text-2xl font-bold">{unpaidInvoices}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow hover:shadow-yellow-500/50 transition">
            <h3 className="text-gray-400 text-sm">Pending</h3>
            <p className="text-2xl font-bold">{pendingInvoices}</p>
          </div>
        </div>

        {/* Recent Invoices Table */}
        <div className="bg-gray-800 rounded-xl p-6 shadow overflow-x-auto">
          <h2 className="text-xl font-bold mb-4">Recent Invoices</h2>
          <table className="w-full text-left table-auto">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-2 px-4 text-gray-400">ID</th>
                <th className="py-2 px-4 text-gray-400">Client</th>
                <th className="py-2 px-4 text-gray-400">Amount</th>
                <th className="py-2 px-4 text-gray-400">Status</th>
                <th className="py-2 px-4 text-gray-400">Date</th>
                <th className="py-2 px-4 text-gray-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id} className="border-b border-gray-700 hover:bg-gray-700 transition">
                  <td className="py-2 px-4">{inv.id}</td>
                  <td className="py-2 px-4">{inv.client}</td>
                  <td className="py-2 px-4">${inv.amount}</td>
                  <td className={`py-2 px-4 font-semibold ${
                    inv.status === 'Paid' ? 'text-green-400' :
                    inv.status === 'Unpaid' ? 'text-red-400' : 'text-yellow-400'
                  }`}>{inv.status}</td>
                  <td className="py-2 px-4">{inv.date}</td>
                  <td className="py-2 px-4">
                    <button className="bg-indigo-600 px-3 py-1 rounded hover:bg-indigo-500 transition mr-2">View</button>
                    <button className="bg-gray-600 px-3 py-1 rounded hover:bg-gray-500 transition">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
