"use client"; 

import React from "react";
import { logoutAction } from "../actions/auth";

const LogoutButton = () => {
  const handleLogout = async () => {
    await logoutAction();
  };
  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
