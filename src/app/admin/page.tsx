"use client";

import { useState } from "react";
import { DollarSign, Users, ShoppingBag, TrendingUp, Package, Tag, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useUserStore } from "@/store/useUserStore";
import { PRODUCTS } from "@/lib/data";

export default function AdminDashboardPage() {
  const { orders } = useUserStore();
  const [activeTab, setActiveTab] = useState("overview");

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalItemsSold = orders.reduce((sum, order) => sum + order.items.reduce((s, i) => s + i.quantity, 0), 0);
  
  // Fake chart data (height percentage)
  const salesData = [40, 70, 45, 90, 65, 80, 50, 60, 100, 75, 40, 60];

  return (
    <div className="flex min-h-screen bg-neutral-50 mt-16 md:mt-20 -my-16 md:-my-20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-neutral-200 fixed h-full left-0 top-16 md:top-20 hidden lg:block z-10 px-4 py-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-6 px-2">Dashboard Control</h2>
        
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${activeTab === 'overview' ? 'bg-black text-white' : 'hover:bg-neutral-100'}`}
          >
            <TrendingUp className="w-5 h-5" /> Overview
          </button>
          <button 
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${activeTab === 'orders' ? 'bg-black text-white' : 'hover:bg-neutral-100'}`}
          >
            <ShoppingBag className="w-5 h-5" /> Orders
            {orders.length > 0 && <span className="ml-auto bg-neutral-200 text-black px-2 py-0.5 rounded-full text-[10px]">{orders.length}</span>}
          </button>
          <button 
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${activeTab === 'products' ? 'bg-black text-white' : 'hover:bg-neutral-100'}`}
          >
            <Tag className="w-5 h-5" /> Products
          </button>
          <button 
            onClick={() => setActiveTab("customers")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${activeTab === 'customers' ? 'bg-black text-white' : 'hover:bg-neutral-100'}`}
          >
            <Users className="w-5 h-5" /> Customers
          </button>
        </nav>

        <div className="absolute bottom-28 left-4 right-4 p-4 bg-neutral-100 rounded-xl">
           <h4 className="font-semibold text-sm mb-1">Local Mode</h4>
           <p className="text-xs text-neutral-500 mb-2">No backend connected. Data is stored in localStorage.</p>
           <Button variant="outline" size="sm" className="w-full text-xs">Clear Local Data</Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 p-4 md:p-8 w-full max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
           <h1 className="text-3xl font-black tracking-tighter capitalize">{activeTab}</h1>
           <div className="flex items-center gap-2">
             <Button variant="outline" className="bg-white">Export Report</Button>
             <Button>Add Product</Button>
           </div>
        </div>

        {/* Overview Tab Content */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl"><DollarSign className="w-6 h-6" /></div>
                  <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    +12.5% <ArrowUpRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
                <h3 className="text-neutral-500 text-sm font-semibold mb-1">Total Revenue</h3>
                <h4 className="text-3xl font-black">${totalRevenue > 0 ? totalRevenue.toFixed(2) : "12,450.00"}</h4>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-100 text-blue-700 rounded-xl"><ShoppingBag className="w-6 h-6" /></div>
                  <span className="flex items-center text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    +4.2% <ArrowUpRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
                <h3 className="text-neutral-500 text-sm font-semibold mb-1">Total Orders</h3>
                <h4 className="text-3xl font-black">{orders.length > 0 ? orders.length : "142"}</h4>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-100 text-purple-700 rounded-xl"><Package className="w-6 h-6" /></div>
                  <span className="flex items-center text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">
                    +18.1% <ArrowUpRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
                <h3 className="text-neutral-500 text-sm font-semibold mb-1">Items Sold</h3>
                <h4 className="text-3xl font-black">{totalItemsSold > 0 ? totalItemsSold : "485"}</h4>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-orange-100 text-orange-700 rounded-xl"><Users className="w-6 h-6" /></div>
                  <span className="flex items-center text-xs font-bold text-neutral-600 bg-neutral-100 px-2 py-1 rounded">
                    0.0%
                  </span>
                </div>
                <h3 className="text-neutral-500 text-sm font-semibold mb-1">Active Customers</h3>
                <h4 className="text-3xl font-black">89</h4>
              </div>
            </div>

            {/* Charts & Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Sales Chart Mock */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-lg">Sales Analytics</h3>
                  <select className="text-sm bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-1 font-medium text-neutral-600">
                    <option>Last 12 Months</option>
                    <option>Last 30 Days</option>
                    <option>Last 7 Days</option>
                  </select>
                </div>
                
                <div className="h-64 flex items-end gap-2 md:gap-4 relative px-2">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8 text-[10px] text-neutral-400 font-medium">
                    <span className="w-full border-b border-dashed border-neutral-200 flex-1 flex items-start -mt-2">$15k</span>
                    <span className="w-full border-b border-dashed border-neutral-200 flex-1 flex items-start -mt-2">$10k</span>
                    <span className="w-full border-b border-dashed border-neutral-200 flex-1 flex items-start -mt-2">$5k</span>
                    <span className="w-full flex items-end">$0</span>
                  </div>
                  
                  {salesData.map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col justify-end h-full z-10 pb-8 relative group">
                      <div 
                        className="w-full bg-black rounded-t-sm transition-all duration-300 group-hover:bg-neutral-600"
                        style={{ height: `${val}%` }}
                      ></div>
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-neutral-500 mt-2 shrink-0">
                        {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Local Orders */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">Recent Orders</h3>
                  <Link href="#" onClick={(e) => { e.preventDefault(); setActiveTab("orders"); }} className="text-sm text-blue-600 font-semibold hover:underline">View All</Link>
                </div>

                <div className="space-y-4 flex-1 overflow-y-auto">
                  {orders.length > 0 ? orders.slice(0, 5).map(order => (
                    <div key={order.id} className="flex items-center gap-3 p-3 hover:bg-neutral-50 rounded-xl transition-colors">
                      <div className="w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center text-xs font-bold text-neutral-500 shrink-0">
                        {order.address.fullName.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <h4 className="text-sm font-semibold truncate text-black">{order.address.fullName}</h4>
                        <p className="text-xs text-neutral-500 truncate">{order.items.length} items • ${order.total.toFixed(2)}</p>
                      </div>
                      <div className="text-[10px] font-bold uppercase py-1 px-2 bg-neutral-100 text-neutral-600 rounded">
                        {order.status}
                      </div>
                    </div>
                  )) : (
                    <div className="flex flex-col items-center justify-center h-full text-neutral-400">
                      <Package className="w-8 h-8 mb-2 opacity-50" />
                      <p className="text-sm text-center">No orders have been placed locally yet.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products List Mock */}
        {activeTab === "products" && (
           <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">
             <div className="p-4 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
               <Input placeholder="Search products..." className="max-w-xs bg-white" />
               <div className="text-sm font-medium text-neutral-500">{PRODUCTS.length} Products</div>
             </div>
             <table className="w-full text-left text-sm">
               <thead className="bg-neutral-50/50 text-neutral-500 font-semibold border-b border-neutral-100">
                 <tr>
                   <th className="px-6 py-4">Product Name</th>
                   <th className="px-6 py-4">Category</th>
                   <th className="px-6 py-4">Price</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-neutral-100">
                 {PRODUCTS.map(product => (
                   <tr key={product.id} className="hover:bg-neutral-50 transition-colors">
                     <td className="px-6 py-4 flex items-center gap-3">
                       <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded object-cover" />
                       <span className="font-semibold">{product.name}</span>
                     </td>
                     <td className="px-6 py-4 text-neutral-600">{product.category} {product.type}</td>
                     <td className="px-6 py-4 font-medium">${product.price.toFixed(2)}</td>
                     <td className="px-6 py-4">
                       <span className="text-[10px] uppercase tracking-widest font-bold bg-emerald-100 text-emerald-800 px-2 py-1 rounded">
                         Active
                       </span>
                     </td>
                     <td className="px-6 py-4 text-right">
                       <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">Edit</Button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}
      </main>
    </div>
  );
}
