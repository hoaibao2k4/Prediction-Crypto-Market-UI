import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { useAuth } from "@/hooks/useAuth";
import { registerSchema, type RegisterFormData } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  const { handleRegister, isRegisterLoading } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => {
    handleRegister(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-main text-slate-200 p-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto rounded-xl bg-linear-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center font-bold text-white text-2xl mb-4 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            P
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-slate-400">Start predicting the market today</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <Input 
            label="Username" 
            placeholder="e.g. cryptomaster" 
            {...register("username")}
            error={errors.username?.message}
          />
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="name@example.com" 
            {...register("email")}
            error={errors.email?.message}
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••" 
            {...register("password")}
            error={errors.password?.message}
          />

          <Button 
            type="submit" 
            className="w-full h-12 text-lg mt-6"
            disabled={isRegisterLoading}
          >
            Create Account
          </Button>
        </form>

        <div className="mt-8 text-center text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
