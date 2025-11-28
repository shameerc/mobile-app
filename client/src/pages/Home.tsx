import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "../components/Layout";
import { motion } from "framer-motion";
import { 
  Bell, 
  Search, 
  Home as HomeIcon, 
  Compass, 
  MessageSquare, 
  User,
  Plus,
  MoreHorizontal,
  CreditCard,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const NAV_ITEMS = [
  { icon: HomeIcon, label: "Home", active: true },
  { icon: Compass, label: "Explore", active: false },
  { icon: MessageSquare, label: "Chat", active: false },
  { icon: User, label: "Profile", active: false },
];

const TRANSACTIONS = [
  { id: 1, name: "Netflix Subscription", date: "Today", amount: "-$15.99", icon: "🎬", color: "bg-red-100 text-red-600" },
  { id: 2, name: "Freelance Project", date: "Yesterday", amount: "+$850.00", icon: "💻", color: "bg-green-100 text-green-600" },
  { id: 3, name: "Uber Ride", date: "Nov 24", amount: "-$24.50", icon: "🚗", color: "bg-gray-100 text-gray-600" },
  { id: 4, name: "Grocery Store", date: "Nov 23", amount: "-$124.30", icon: "🛒", color: "bg-orange-100 text-orange-600" },
];

export default function Home() {
  return (
    <Layout className="bg-gray-50">
      <div className="flex flex-col h-full pb-24">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 pt-14 pb-6 bg-white shadow-sm z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Good morning,</p>
              <h2 className="text-sm font-bold text-gray-900">John Doe</h2>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white"></span>
            </Button>
          </div>
        </div>

        <div className="px-6 py-6 space-y-8">
          
          {/* Balance Card */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-800 p-6 text-white shadow-xl shadow-indigo-500/30"
          >
            <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-4 -ml-4 h-32 w-32 rounded-full bg-indigo-400/20 blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-indigo-100 text-sm font-medium mb-1">Total Balance</p>
                  <h1 className="text-4xl font-bold tracking-tight">$12,450.00</h1>
                </div>
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl">
                  <CreditCard className="text-white h-6 w-6" />
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button size="sm" className="bg-white text-indigo-600 hover:bg-indigo-50 border-none rounded-xl px-6 font-semibold">
                  Add Money
                </Button>
                <Button size="sm" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl px-6">
                  Send
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-900">Quick Actions</h3>
              <button className="text-primary text-sm font-medium">Edit</button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { icon: Plus, label: "Top Up", color: "bg-blue-100 text-blue-600" },
                { icon: TrendingUp, label: "Invest", color: "bg-green-100 text-green-600" },
                { icon: CreditCard, label: "Cards", color: "bg-orange-100 text-orange-600" },
                { icon: MoreHorizontal, label: "More", color: "bg-gray-100 text-gray-600" },
              ].map((action, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className={`h-14 w-14 rounded-2xl ${action.color} flex items-center justify-center shadow-sm`}
                  >
                    <action.icon className="h-6 w-6" />
                  </motion.button>
                  <span className="text-xs font-medium text-gray-600">{action.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-900">Transactions</h3>
              <button className="text-primary text-sm font-medium">See All</button>
            </div>
            <div className="space-y-3">
              {TRANSACTIONS.map((tx) => (
                <motion.div 
                  key={tx.id}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-full ${tx.color} flex items-center justify-center text-lg`}>
                      {tx.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{tx.name}</p>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                  <span className={`font-bold ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-gray-900'}`}>
                    {tx.amount}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation - Fixed to viewport but constrained to max-w-md to match mobile frame */}
        <div className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[calc(100%-2rem)] sm:max-w-[calc(448px-2rem)] z-50">
           <div className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-lg shadow-black/5 rounded-3xl p-4 flex justify-between items-center px-6">
             {NAV_ITEMS.map((item, i) => (
               <button 
                 key={i}
                 className={`flex flex-col items-center gap-1 transition-colors ${item.active ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <item.icon className={`h-6 w-6 ${item.active ? 'fill-current' : ''}`} strokeWidth={item.active ? 2.5 : 2} />
               </button>
             ))}
           </div>
        </div>
      </div>
    </Layout>
  );
}
