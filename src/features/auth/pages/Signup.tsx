// src/pages/auth/Signup.tsx
import React from "react";
import { Link } from "react-router-dom";
import Input from "@shared/components/ui/Input";
import DatePicker from "@shared/components/ui/DatePicker";
import Button from "@shared/components/ui/Button";
import deliveryIcon from "@auth/assets/deliveryIcon.jpg";
import { RouterPath } from "@routes/RouterPath";
import { useSignup } from "@features/auth/hooks/useSignup";

const Signup: React.FC = () => {
  const { register, handleSubmit, errors, loading } = useSignup();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-white px-4 py-8">
      <div className="card w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-6">
        <div className="card-body items-center">
          {/* Logo */}
          <img
            src={deliveryIcon}
            alt="Logo"
            className="w-32 h-32 object-contain"
          />
          <h2 className="card-title text-3xl font-bold text-gray-800 mb-2">
            Create Your Account
          </h2>
          <p className="text-gray-500 mb-8">Sign up to get started</p>

          <form onSubmit={handleSubmit} noValidate className="w-full space-y-6">
            {/* 1st Row: First Name, Last Name, Username */}
            <div className="flex flex-wrap -mx-2">
              <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
                <Input
                  id="firstName"
                  label="First Name"
                  placeholder="Enter your first name"
                  register={register}
                  name="firstName"
                  errors={errors}
                  required
                />
              </div>
              <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
                <Input
                  id="lastName"
                  label="Last Name"
                  placeholder="Enter your last name"
                  register={register}
                  name="lastName"
                  errors={errors}
                  required
                />
              </div>
            </div>
            <div className="flex flex-wrap -mx-2">
              <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
                <Input
                  id="username"
                  label="Username"
                  placeholder="Enter your username"
                  register={register}
                  name="username"
                  errors={errors}
                  required
                />
              </div>
              <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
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
              </div>
            </div>
            {/* 2nd Row: Phone Number, DOB, Email */}
            <div className="flex flex-wrap -mx-2">
              <div className="w-full md:w-1/3 px-2 mb-4 md:mb-0">
                <Input
                  id="phoneNumber"
                  label="Phone Number"
                  placeholder="Enter your phone number"
                  register={register}
                  name="phoneNumber"
                  errors={errors}
                  required
                />
              </div>
              <div className="w-full md:w-1/3 px-2 mb-4 md:mb-0">
                <DatePicker
                  id="dateOfBirth"
                  label="Date of Birth"
                  register={register}
                  name="dateOfBirth"
                  errors={errors}
                  required
                />
              </div>
              <div className="w-full md:w-1/3 px-2">
                <Input
                  id="email"
                  label="Email"
                  type="email"
                  placeholder="Enter your email"
                  register={register}
                  name="email"
                  errors={errors}
                  required
                />
              </div>
            </div>

            {/* 3rd Row: Store Name, Domain Name */}
            <div className="flex flex-wrap -mx-2">
              <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
                <Input
                  id="storeName"
                  label="Store Name"
                  placeholder="Enter your store name"
                  register={register}
                  name="storeName"
                  errors={errors}
                  required
                />
              </div>
              <div className="w-full md:w-1/2 px-2">
                <Input
                  id="domainName"
                  label="Domain Name"
                  placeholder="Enter your domain name"
                  register={register}
                  name="domainName"
                  errors={errors}
                  required
                />
              </div>
            </div>

            <div className="card-actions mt-8">
              <Button className="w-full" type="submit" loading={loading}>
                Sign Up
              </Button>
            </div>
          </form>

          <p className="text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link
              to={RouterPath.LOGIN}
              className="link link-primary font-medium"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
