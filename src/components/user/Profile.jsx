import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./profile.css";
import Navbar from "../Navbar";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const [userDetails, setUserDetails] = useState({
    username: "username",
  });

  const navigate = useNavigate();
  const { setCurrentUser } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("token");

    setCurrentUser(null);

    navigate("/login", { replace: true });
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `http://localhost:3000/userProfile/${userId}`,
          );

          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details:", err);
        }
      }
    };

    fetchUserDetails();
  }, []);

  return (
    <>
      <Navbar />

      {/* Profile Navigation */}
      <div className="profile-nav px-3">
        <ul className="nav d-flex w-100 gap-3 align-items-center">
          <li className="nav-item">
            <Link to="/profile" className="nav-link active">
              Overview
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/repo/star" className="nav-link">
              Starred Repositories
            </Link>
          </li>

          <li className="nav-item ms-auto">
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Profile Section */}
      <div className="container-fluid profile-page-wrapper">
        <div className="row py-4 px-md-4">
          <aside className="col-12 col-md-4 col-lg-3">
            <div className="user-profile-section mx-auto">
              <div className="profile-image mx-auto"></div>

              <div className="user-name mt-3">
                <h3>{userDetails.username}</h3>
              </div>
            </div>
          </aside>

          {/* Repository Section */}
          <main className="col-12 col-md-8 col-lg-9">
            <div className="heat-map-section">
              <HeatMapProfile />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Profile;
