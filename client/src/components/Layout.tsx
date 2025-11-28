import React from "react";
import { motion } from "framer-motion";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  showNav?: boolean;
}

export function Layout({ children, className = "" }: LayoutProps) {
  return (
    <div className="bg-black/5 min-h-screen flex items-center justify-center p-0 sm:p-4">
      <div className={`mobile-container w-full h-[100dvh] sm:h-[844px] sm:rounded-[3rem] sm:border-[8px] sm:border-gray-900 bg-background ${className}`}>
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="flex-1 flex flex-col h-full overflow-y-auto overflow-x-hidden"
        >
          {children}
        </motion.div>
        {/* iPhone Home Indicator simulator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black/20 rounded-full pointer-events-none z-50" />
      </div>
    </div>
  );
}
