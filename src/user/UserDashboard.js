import React, { useState } from "react";
import { Link } from "react-router-dom";
import { isAuthenticated, signout } from "../auth/helper";
import Profile from "./Profile";
import Orders from "./Orders";
import Cart from "src/core/Cart";
import Base from "../core/Base";
const currentMenu = (history, path) => {
  if (history.location.pathname === path) {
    return { color: "#FFFFFF", textDecoration: "none" };
  } else {
    return { color: "#D1D1D1", textDecoration: "none" };
  }
};
const UserDashboard = ({ history }) => {
  const {
    user: { fname, lname, email },
  } = isAuthenticated();

  const [activeTab, setActiveTab] = useState("profile"); // default right section

  const userLeftSide = () => {
    return (
      <div>
        <ul className="list-group">
          <li
            className="list-group-item"
            style={{ cursor: "pointer" }}
            onClick={() => setActiveTab("profile")}
          >
            Profile / Account Settings
          </li>
          <li
            className="list-group-item"
            style={{ cursor: "pointer" }}
            onClick={() => setActiveTab("orders")}
          >
            Your Orders
          </li>
          <li
            className="list-group-item"
            style={{ cursor: "pointer" }}
            onClick={() => setActiveTab("wishlist")}
          >
            Wishlist
          </li>
          <li
            className="list-group-item"
            style={{ cursor: "pointer" }}
            onClick={() => setActiveTab("cart")}
          >
            Cart
          </li>
          <li className="list-group-item" style={{ cursor: "pointer" }}>
            <span
              onClick={() => {
                signout(() => {
                  history.push("/");
                });
              }}
            >
              Logout
            </span>
          </li>
        </ul>
      </div>
    );
  };

  const userRightSide = () => {
    return (
      <>
        <div>
          {activeTab === "profile" && <Profile />}
          {activeTab === "orders" && <Orders />}
          {/* {activeTab === "wishlist" && <Wishlist />} */}
          {activeTab === "cart" && <Cart />}
        </div>
        {/* <div className="card shadow-sm border-0 mb-4">
          <div className="card-header bg-primary text-white fw-bold">
            Profile Details
          </div>
          <ul className="list-group list-group-flush">
            <li className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <span className="fw-semibold">👤 Name</span>
                <br />
                <span>{fname + " " + lname}</span>
              </div>
              <button className="btn btn-sm btn-outline-primary">Edit</button>
            </li>
            <li className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <span className="fw-semibold">📧 Email</span>
                <br />
                <small className="text-muted">{email}</small>
              </div>
              <button className="btn btn-sm btn-outline-primary">Edit</button>
            </li>
          </ul>
        </div> */}
      </>
    );
  };

  return (
    <div>
      <Base />
      <div className="text-center my-4">
        {" "}
        {isAuthenticated() && isAuthenticated().user.role === 1 && (
          <h2 className="fw-bold text-uppercase text-primary animate__animated animate__fadeInDown">
            {" "}
            Admin Dashboard{" "}
          </h2>
        )}{" "}
        {isAuthenticated() && isAuthenticated().user.role === 0 && (
          <h2 className="fw-bold text-uppercase text-success animate__animated animate__fadeInDown">
            {" "}
            User Dashboard{" "}
          </h2>
        )}{" "}
        <hr className="w-25 mx-auto border-3 border-primary" />{" "}
      </div>

      <div className="row">
        <div className="col-3 ">{userLeftSide()}</div>
        <div className="col-9">{userRightSide()}</div>
      </div>
    </div>
  );
};
export default UserDashboard;
