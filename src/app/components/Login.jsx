"use client"
import React from "react";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../redux/api/authApi";
import { useRouter } from "next/navigation";
const Login = () => {
  const { register, handleSubmit } = useForm();
  const [loginUser, { isLoading, error }] = useLoginMutation();
  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      const res = await loginUser(data).unwrap();
      localStorage.setItem("token", res.token);
      router.push("/profile");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="max-w-md mx-auto mt-10 p-4 border">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <input
            {...register("email")}
            placeholder="Email"
            className="border p-2"
          />
          <input
            {...register("username")}
            placeholder="Username"
            className="border p-2"
          />
          <input
            type="password"
            {...register("password")}
            placeholder="Password"
            className="border p-2"
            required
          />
          <button type="submit" className="bg-green-500 text-white p-2">
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && <p className="text-red-500 mt-2">{error.data.message}</p>}
      </div>
    </div>
  );
};

export default Login;
