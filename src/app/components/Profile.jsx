"use client"
import React from "react";
import { useGetProfileQuery } from "../redux/api/authApi";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
const Profile = () => {
  const { data, isLoading, error } = useGetProfileQuery();
  const router = useRouter();

  useEffect(() => {
    if (error) {
      router.push("/login");
    }
  }, [error]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/register");
  };

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 mt-10">{error.data?.message}</p>
    );
  return (
    <div>
      <div className="max-w-md mx-auto mt-10 p-4 border">
        <h2 className="text-xl font-bold mb-4">User Profile</h2>
        <p>
          <strong>Name:</strong> {data.fullName}
        </p>
        <p>
          <strong>Email:</strong> {data.email}
        </p>
        <p>
          <strong>Phone:</strong> {data.phone}
        </p>
        <p>
          <strong>Address:</strong> {data.address}
        </p>
        <button
          onClick={handleLogout}
          className="mt-4 bg-red-500 text-white p-2"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
