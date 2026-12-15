import React, { useEffect } from "react";
import { useNavigate, useRoutes } from "react-router-dom";

// Pages List
import Dashboard from "./components/dashboard/Dashboard";
import Profile from "./components/user/Profile";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";


// Auth Context
import { useAuth } from "./authContext";
import CreateRepo from "./components/repo/CreateRepo";
import UpdateRepo from "./components/repo/UpdateRepo"
import Repository from "./components/repo/Repository";
import StarredRepos from "./components/repo/StarRepo";

const ProjectRoutes = () => {
  const { currentUser, setCurrentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const userIdFromStorage = localStorage.getItem("userId");

    if (userIdFromStorage && !currentUser) {
      setCurrentUser(userIdFromStorage);
    }

    if (
      !userIdFromStorage &&
      !["/login", "/signup"].includes(window.location.pathname)
    ) {
      navigate("/login");
    }

    if (userIdFromStorage && window.location.pathname == "/auth") {
      navigate("/");
    }
  }, [currentUser, navigate, setCurrentUser]);

  let element = useRoutes([
    {
      path: "/",
      element: <Dashboard />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/profile",
      element: <Profile />,
    },
    {
      path: "/create",
      element: <CreateRepo />,
    },
    {
      path: "/repository/:id",
      element: <Repository/>, 
    },
    {
      path: "/repository/update/:id",
      element: <UpdateRepo/> 
    },
    {
      path: "/repo/star",
      element: <StarredRepos/>
    },
  ]);

  return element;
};

export default ProjectRoutes;
