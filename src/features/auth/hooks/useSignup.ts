import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { signup } from "@features/auth/api/api";
import type { RegisterResponse } from "@features/auth/types/types";
import { registrationSchema } from "@features/auth/validation";
import type { RegistrationFormData } from "@features/auth/validation";
import { RouterPath } from "@routes/RouterPath";

export const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onBlur",
    defaultValues: {
      isStaff: true,
      isCustomer: false,
      dateJoined: new Date().toISOString().split("T")[0], // YYYY-MM-DD format
    },
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setLoading(true);
    try {
      const safeData = { ...data, dateJoined: data.dateJoined ?? "" };
      const response: RegisterResponse = await signup(safeData);

      if (response.responseCode === "000") {
        toast.success(response.responseMessage || "Registration successful!");
        navigate(RouterPath.LOGIN);
      } else {
        toast.error(response.responseMessage || "Registration failed");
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
