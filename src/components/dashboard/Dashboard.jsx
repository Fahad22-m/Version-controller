import { useState, useEffect } from "react";
import axios from "axios";
import "./dashboard.css";
import Navbar from "../Navbar";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [starredRepos, setStarredRepos] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId || userId === "null") {
      console.error("User ID not found");
      return;
    }
    const fetchRepositories = async () => {
      try {
        const response = await axios.get(
          `https://freeware-realized-literally-solomon.trycloudflare.com/repo/user/${userId}`,
        );

        setRepositories(response.data.repositories);
      } catch (err) {
        console.error("Error while fetching repositories");
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const response = await axios.get("https://freeware-realized-literally-solomon.trycloudflare.com/repo/all");

        setSuggestedRepositories(response.data);
      } catch (err) {
        console.error("Error while fetching suggested repositories");
      }
    };

    const fetchStarredRepos = async () => {
      try {
        const response = await axios.get(
          `https://freeware-realized-literally-solomon.trycloudflare.com/repo/star/${userId}`,
        );

        setStarredRepos(response.data.map((repo) => repo._id));
      } catch (err) {
        console.error("Error fetching starred repositories", err);
      }
    };

    fetchRepositories();
    fetchSuggestedRepositories();
    fetchStarredRepos();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResult(repositories);
    } else {
      const filteredSearch = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
      );

      setSearchResult(filteredSearch);
    }
  }, [searchQuery, repositories]);

  const handleStar = async (repoId) => {
    const userId = localStorage.getItem("userId");

    try {
      let response;

      if (starredRepos.includes(repoId)) {
        response = await axios.post("https://freeware-realized-literally-solomon.trycloudflare.com/repo/unstar", {
          userId,
          repoId,
        });
      } else {
        response = await axios.post("https://freeware-realized-literally-solomon.trycloudflare.com/repo/star", {
          userId,
          repoId,
        });
      }

      setStarredRepos(response.data.starRepos);
    } catch (err) {
      console.error("Error updating star", err);
    }
  };

  const handleDelete = async (repoId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this repository?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`https://freeware-realized-literally-solomon.trycloudflare.com/repo/delete/${repoId}`);

      setRepositories((prev) => prev.filter((repo) => repo._id !== repoId));

      setSuggestedRepositories((prev) =>
        prev.filter((repo) => repo._id !== repoId),
      );

      alert("Repository deleted successfully!");
    } catch (err) {
      console.error("Error deleting repository", err);
      alert("Failed to delete repository");
    }
  };
  return (
    <>
      <Navbar />

      <section className="dashboard-page container-fluid p-0">
        <div className="row g-0">
          <aside className="col-12 col-md-3 col-lg-3 dashboard-sidebar p-4">
            <h2 className="dashboard-heading">Suggested Repositories</h2>

            {suggestedRepositories.map((repo) => {
              return (
                <div key={repo._id} className="repository-card">
                  <div className="d-flex justify-content-between align-items-center">
                    <Link
                      to={`/repository/${repo._id}`}
                      className="repository-link"
                    >
                      <h4 className="repository-name">{repo.name}</h4>
                    </Link>
                    <button
                      className="star-btn"
                      onClick={() => handleStar(repo._id)}
                    >
                      {starredRepos.includes(repo._id) ? "★" : "☆"}
                    </button>
                  </div>

                  <p className="repository-description">{repo.description}</p>
                </div>
              );
            })}
          </aside>

          <main className="col-12 col-md-6 col-lg-6 dashboard-main p-4">
            <h2 className="dashboard-heading">Your Repositories</h2>

            <input
              type="search"
              className="form-control dashboard-search mb-4"
              placeholder="Find a repository..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {searchResult.map((repo) => {
              return (
                <div key={repo._id} className="repository-card">
                  <Link
                    to={`/repository/${repo._id}`}
                    className="repository-link"
                  >
                    <h4 className="repository-name">{repo.name}</h4>
                  </Link>

                  <p className="repository-description">{repo.description}</p>

                  <div className="d-flex justify-content-end gap-2 mt-3">
                    {/* Edit Button */}
                    <Link
                      to={`/repository/update/${repo._id}`}
                      className="btn btn-outline-primary btn-sm edit"
                    >
                      Edit
                    </Link>

                    {/* Delete Button */}
                    <button
                      className="btn btn-outline-danger btn-sm edit"
                      onClick={() => handleDelete(repo._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}

            {searchResult.length === 0 && (
              <p className="repository-description text-center">
                No repositories found
              </p>
            )}
          </main>

          <aside className="col-12 col-md-3 col-lg-3 dashboard-events p-4">
            <h2 className="dashboard-heading">Upcoming Events</h2>

            <ul className="event-card list-unstyled">
              <li>
                <h5>Tech Conference</h5>
                <p>December 15</p>
              </li>

              <li>
                <h5>Developer Meetup</h5>
                <p>December 25</p>
              </li>

              <li>
                <h5>React Summit</h5>
                <p>January 10</p>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
};

export default Dashboard;
