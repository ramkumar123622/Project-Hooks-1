import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <div className="flex w-full bg-blue-300 items-center justify-between ">
      <div className="flex p-3 gap-5 items-center  ">
        <a herf="https://facebook.com">
          <img
            className="h-5 w-5 hover:bg-gray-300 "
            src="https://creazilla-store.fra1.digitaloceanspaces.com/icons/3195671/facebook-icon-md.png"
            alt=""
          />
        </a>
        <a herf="https://facebook.com">
          <img
            className="h-6 w-6"
            src="https://freepngimg.com/thumb/logo/62368-computer-instagram-icons-free-photo-png.png"
            alt=""
          />
        </a>
        <a herf="https://facebook.com">
          <img
            className="h-[20px] w-[20px]"
            src="https://cdn.icon-icons.com/icons2/3874/PNG/512/snapchat_icon_244953.png"
            alt=""
          />
        </a>
        <a herf="https://facebook.com">
          <img
            className="h-4 w-4"
            src="https://cdn-icons-png.flaticon.com/512/39/39594.png"
            alt=""
          />
        </a>

        <a herf="https://facebook.com">
          <img
            className="h-5 w-5"
            src="https://www.freepnglogos.com/uploads/twitter-logo-png/black-and-white-twitter-logo-png-hq-download-25.png"
            alt=""
          />
        </a>
        <a herf="https://facebook.com">
          <img
            className="h-4 w-4"
            src="https://www.svgrepo.com/show/144550/linkedin.svg"
            alt=""
          />
        </a>
      </div>
      <div className="pr-5">
        <img
          className="h-3 w-5 "
          src="https://www.freeiconspng.com/uploads/search-icon-png-21.png"
          alt=""
        />
      </div>
    </div>
  );
}
