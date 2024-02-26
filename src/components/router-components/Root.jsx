import React from "react";
import { Outlet, NavLink } from "react-router-dom";

const Root = ({}) => {
  return (
    <div id="root-container">
      <nav>
        <NavLink
          to="contact"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          Bewerbungsgespraech
        </NavLink>
        |
        <NavLink
          to="dashboard"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          Zertifikatserneuerung
        </NavLink>
        |
        <NavLink
          to="Z10e9A9f3"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          ZertifikatserneuerungerinnerungsAnwendungsfall
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default Root;
