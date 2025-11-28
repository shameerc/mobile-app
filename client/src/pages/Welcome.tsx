import { Link } from "wouter";
import { Layout } from "../components/Layout";
import { motion } from "framer-motion";
import bgImage from "@assets/generated_images/abstract_modern_mobile_app_background_with_soft_gradients.png";
import { Button } from "@/components/ui/button";

export default function Welcome() {
  return (
    <Layout className="bg-black text-white">
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col h-full p-8 pt-20">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-auto mb-8"
        >
          <h1 className="text-5xl font-bold tracking-tight mb-4 leading-tight">
            Design <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
              Future.
            </span>
          </h1>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            The hybrid platform for the next generation of creators. Fast, fluid, and native.
          </p>

          <div className="space-y-4">
            <Link href="/signup">
              <Button className="w-full h-14 rounded-2xl text-lg font-semibold bg-white text-black hover:bg-gray-100 border-none shadow-xl shadow-white/10">
                Get Started
              </Button>
            </Link>
            
            <Link href="/login">
              <Button variant="outline" className="w-full h-14 rounded-2xl text-lg font-semibold bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-md">
                I have an account
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
