import React from "react";
import { Link } from "react-router-dom";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import deliveryIcon from "@auth/assets/deliveryIcon.jpg";
import { RouterPath } from "@routes/RouterPath";
import { useLogin } from "@features/auth/hooks/useLogin";

const Login: React.FC = () => {
  const { register, handleSubmit, errors, loading } = useLogin();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-white px-4 py-8">
      <div className="card w-full max-w-md bg-white shadow-2xl rounded-2xl p-6">
        <div className="card-body items-center">
          {/* Logo */}
          <img
            src={deliveryIcon}
            alt="Logo"
            className="w-32 h-32 object-contain"
          />
          <h2 className="card-title text-3xl font-bold text-gray-800 mb-2">
            Welcome Back Rider
          </h2>
          <p className="text-gray-500 mb-8">Please login to your account</p>

          <form onSubmit={handleSubmit} noValidate className="w-full space-y-6">
            <Input
              id="username"
              label="Username"
              placeholder="Enter your username"
              register={register}
              name="username"
              errors={errors}
              required
            />
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              register={register}
              name="password"
              errors={errors}
              required
            />

            <div className="card-actions mt-8">
              <Button className="w-full" type="submit" loading={loading}>
                Login
              </Button>
            </div>
          </form>

          <p className="text-sm text-gray-600 mt-6">
            Don’t have an account?{" "}
            <Link
              to={RouterPath.REGISTER}
              className="link link-primary font-medium"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
