import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button/Button";
import { useAuth } from "@/hooks/useAuth";
import { NotificationDrawer } from "./NotificationDrawer";
import { cn } from "@/utils/cn";

export const Header = () => {
  const { isAuthenticated, handleLogout } = useAuth();

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b border-slate-800 bg-dark-main/80 backdrop-blur-md"
    )}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className={cn(
              "w-8 h-8 rounded-lg bg-linear-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-white shadow-[0_0_10px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all"
            )}>
              P
            </div>
            <span className={cn(
              "text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-slate-400 hidden sm:inline-block"
            )}>
              Predicx
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400" aria-label="Main Navigation">
            <Link to="/history" className="hover:text-white hover:text-shadow-glow transition-all">
              History
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <NotificationDrawer />

          {isAuthenticated ? (
            <Button 
              variant="primary" 
              size="sm" 
              className="px-5"
              onClick={handleLogout}
            >
              Log out
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="primary" size="sm" className="px-5">
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
