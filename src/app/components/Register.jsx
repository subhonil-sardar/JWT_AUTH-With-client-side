"use client"
import React from 'react'
import { useForm } from 'react-hook-form';
import { useRegisterMutation } from '../redux/api/authApi';
import { useRouter } from 'next/navigation';
const Register = () => {
    const { register, handleSubmit } = useForm();
    const [registerUser, { isLoading, error }] = useRegisterMutation();
    const router = useRouter();
    
    const onSubmit = async (data) => {
      try {
        const res = await registerUser(data).unwrap();
        if (res?.token) {
          localStorage.setItem('token', res.token);
          router.push('/login');
        } else {
          console.error("Token not found in response", res);
        }
      } catch (err) {
        console.error("Registration failed:", err?.data?.message || err.message || err);
      }
    };
  return (
    <div>
            <div className="max-w-md mx-auto mt-10 p-4 border">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input {...register('fullName')} placeholder="Full Name" className="border p-2" required />
        <input {...register('address')} placeholder="Address" className="border p-2" required />
        <input {...register('phone')} placeholder="Phone" className="border p-2" required />
        <input {...register('username')} placeholder="Username" className="border p-2" required />
        <input type="email" {...register('email')} placeholder="Email" className="border p-2" required />
        <input type="password" {...register('password')} placeholder="Password" className="border p-2" required />
        <button type="submit" className="bg-blue-500 text-white p-2">
          {isLoading ? 'Registering...' : 'Register'}
        </button>
      </form>
      {error && <p className="text-red-500 mt-2">{error.data.message}</p>}
    </div>
    </div>
  )
}

export default Register
