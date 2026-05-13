import { Button } from "@/components/ui/button/Button";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B0E14] text-white p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 text-center">
        <h1 className="text-9xl font-black bg-clip-text text-transparent bg-linear-to-b from-white to-slate-800 animate-pulse">
          404
        </h1>
        
        <div className="mt-4 space-y-2">
          <h2 className="text-3xl font-bold">Lost in Space?</h2>
          <p className="text-slate-400 max-w-md mx-auto">
            The page you're looking for has drifted away into the void. 
            Let's get you back to the trading floor.
          </p>
        </div>

        <div className="mt-10">
          <Link to="/">
            <Button size="lg" className="px-8 h-14 text-lg shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>

      {/* Small floating particles effect could go here */}
    </div>
  );
};

export default NotFoundPage;
