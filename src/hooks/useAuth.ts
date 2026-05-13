import { useAppDispatch, useAppSelector } from "@/hooks/store";
import {
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
} from "@/stores/api/authApiSlice";
import { logout, setCredentials } from "@/stores/slices/authSlice";
import type { RootState } from "@/stores/store";
import type { LoginRequest, RegisterRequest } from "@/types";
import { getErrorMessage } from "@/utils/errorHelper";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
  const { user, isAuthenticated } = useAppSelector((state: RootState) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loginMutation, { isLoading: isLoginLoading }] = useLoginMutation();
  const [registerMutation, { isLoading: isRegisterLoading }] = useRegisterMutation();
  const [logoutMutation, { isLoading: isLogoutLoading }] = useLogoutMutation();

  const handleLogin = async (data: LoginRequest) => {
    try {
      const res = await loginMutation(data).unwrap();
      dispatch(setCredentials(res));
      toast.success(`Welcome back, ${res.username}!`);
      navigate("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleRegister = async (data: RegisterRequest) => {
    try {
      await registerMutation(data).unwrap();
      toast.success("Registration successful!");
      navigate("/login");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
      dispatch(logout());
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };
  return {
    user,
    isAuthenticated,
    handleLogin,
    handleRegister,
    handleLogout,
    isLoginLoading,
    isRegisterLoading,
    isLogoutLoading,
  };
};
