import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import "./CreateRepo.css";

function CreateRepo() {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(true);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleCreateRepo = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId");

    try {
      setLoading(true);

      const response = await axios.post(
        "https://freeware-realized-literally-solomon.trycloudflare.com/repo/create",
        {
          owner: userId,
          name: name.trim(),
          description: description,
          visibility: visibility,
          issues: [],
          content: []
        }
      );

      console.log(response.data);

      alert("Repository created successfully!");

      navigate("/");

    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.error ||
        "Failed to create repository"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="create-repo-page">
        <div className="container py-5 px-3">

          <div className="row justify-content-center">

            <div className="col-12 col-md-9 col-lg-7">

              <h2>Create a new repository</h2>

              <p className="repo-muted">
                A repository contains all your project files,
                including the revision history.
              </p>

              <hr />

              <form onSubmit={handleCreateRepo}>

                {/* Repository Name */}

                <div className="mb-4">
                  <label
                    htmlFor="repoName"
                    className="form-label fw-semibold"
                  >
                    Repository name *
                  </label>

                  <input
                    id="repoName"
                    type="text"
                    className="form-control repo-input"
                    placeholder="Enter repository name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Description */}

                <div className="mb-4">
                  <label
                    htmlFor="repoDescription"
                    className="form-label fw-semibold"
                  >
                    Description (optional)
                  </label>

                  <textarea
                    id="repoDescription"
                    className="form-control repo-input"
                    placeholder="Enter repository description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <hr />

                {/* Public Repository */}

                <div className="form-check mb-3">

                  <input
                    className="form-check-input"
                    type="radio"
                    name="visibility"
                    id="public"
                    checked={visibility === true}
                    onChange={() => setVisibility(true)}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="public"
                  >
                    <strong>Public</strong>

                    <p className="repo-muted mb-0">
                      Anyone can see this repository.
                    </p>
                  </label>

                </div>

                {/* Private Repository */}

                <div className="form-check mb-4">

                  <input
                    className="form-check-input"
                    type="radio"
                    name="visibility"
                    id="private"
                    checked={visibility === false}
                    onChange={() => setVisibility(false)}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="private"
                  >
                    <strong>Private</strong>

                    <p className="repo-muted mb-0">
                      Only authorized users can access this repository.
                    </p>
                  </label>

                </div>

                <hr />

                {/* Create Button */}

                <div className="d-flex justify-content-end">

                  <button
                    type="submit"
                    className="btn create-repo-btn"
                    disabled={loading || !name.trim()}
                  >
                    {loading
                      ? "Creating..."
                      : "Create repository"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default CreateRepo;