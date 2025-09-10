import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex flex-col items-center gap-4">
      <nav className="flex gap-4 p-4 bg-gray-200 w-full justify-center border-1">
        <NavLink to="/" className="hover:bg-emerald-500 p-3 rounded-2xl border">
          ToggleText
        </NavLink>
        <NavLink
          to="/inputsaver"
          className="hover:bg-emerald-500 p-3 rounded-2xl border"
        >
          InputSaver
        </NavLink>
        <NavLink
          to="/randomnumber"
          className="hover:bg-emerald-500 p-3 rounded-2xl border"
        >
          RandomNumber
        </NavLink>
      </nav>
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}
