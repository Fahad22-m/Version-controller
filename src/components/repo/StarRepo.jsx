import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../Navbar";
import "../user/profile.css";
import "./starRepo.css";

function StarredRepos() {
  const [starredRepos, setStarredRepos] = useState([]);

  useEffect(() => {
    const fetchStarredRepos = async () => {
      const userId = localStorage.getItem("userId");

      try {
        const response = await axios.get(
          `https://freeware-realized-literally-solomon.trycloudflare.com/repo/star/${userId}`,
        );

        setStarredRepos(response.data);
      } catch (err) {
        console.error("Error fetching starred repositories", err);
      }
    };

    fetchStarredRepos();
  }, []);

  return (
    <>
      <Navbar />
      <div className="star-page">
        <div className="container py-4">
          <h2 className="text-white mb-4">
            Starred Repositories ({starredRepos.length})
          </h2>

          {starredRepos.map((repo) => (
            <div key={repo._id} className="repository-card">
              <Link to={`/repository/${repo._id}`} className="repository-link">
                <h4 className="repository-name">{repo.name}</h4>
              </Link>

              <p className="repository-description">{repo.description}</p>
            </div>
          ))}

          {starredRepos.length === 0 && (
            <p className="text-secondary">No starred repositories found</p>
          )}
        </div>
      </div>
    </>
  );
}

export default StarredRepos;
