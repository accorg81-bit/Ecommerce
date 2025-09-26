import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { login } from "@features/auth/api/api";
import type { LoginResponse } from "@features/auth/types/types";
import { loginSchema, type LoginFormData } from "@features/auth/validation";
import { RouterPath } from "@routes/RouterPath";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      const response: LoginResponse = await login(data);

      if (response.responseCode === "000" && response.token && response.user) {
        sessionStorage.setItem("token", response.token);
        sessionStorage.setItem("username", response.user.username);
        sessionStorage.setItem("storeId", response.user.store.id);
        toast.success(response.responseMessage || "Login successful 🎉");
        navigate(RouterPath.DASHBOARD);
      } else {
        toast.error(response.responseMessage || "Invalid credentials");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    loading,
  };
};
