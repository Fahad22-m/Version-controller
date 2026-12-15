import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../Navbar";
import "./CreateRepo.css";

function EditRepo() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(true);
  const [loading, setLoading] = useState(true);

  // Fetch existing repository details
  useEffect(() => {

    const fetchRepository = async () => {
      try {
        const response = await axios.get(
          `https://freeware-realized-literally-solomon.trycloudflare.com/repo/${id}`
        );

        setName(response.data.name);
        setDescription(response.data.description || "");
        setVisibility(response.data.visibility);
        setLoading(false);

      } catch (err) {
        console.error(err);
        alert("Failed to fetch repository");
        navigate("/");
      }
    };

    fetchRepository();

  }, [id, navigate]);

  // Update repository
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `https://freeware-realized-literally-solomon.trycloudflare.com/repo/update/${id}`,
        {
          name: name.trim(),
          description: description,
          visibility: visibility
        }
      );

      alert("Repository updated successfully!");
      navigate("/");

    } catch (err) {
      console.error(err);
      alert("Failed to update repository");
    }
  };

  return (
    <>
      <Navbar />

      <div className="create-repo-page">
        <div className="container py-5">

          <div className="row justify-content-center">
            <div className="col-12 col-md-9 col-lg-7">

              <h2>Edit Repository</h2>

              <p className="repo-muted">
                Update your repository details.
              </p>

              <hr />

              {loading ? (
                <p>Loading repository...</p>
              ) : (

                <form onSubmit={handleUpdate}>

                  {/* Repository Name */}
                  <div className="mb-4">
                    <label className="form-label">
                      Repository name
                    </label>

                    <input
                      type="text"
                      className="form-control repo-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <label className="form-label">
                      Description
                    </label>

                    <textarea
                      className="form-control repo-input"
                      rows="3"
                      value={description}
                      onChange={(e) =>
                        setDescription(e.target.value)
                      }
                    />
                  </div>

                  {/* Visibility */}
                  <div className="mb-4">
                    <label className="form-label">
                      Visibility
                    </label>

                    <select
                      className="form-select repo-input m-2"
                      value={String(visibility)}
                      onChange={(e) =>
                        setVisibility(e.target.value === "true")
                      }
                    >
                      <option value="true">Public</option>
                      <option value="false">Private</option>
                    </select>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-end gap-2">

                    <button
                      type="button"
                      className="btn btn-outline-secondary m-2"
                      onClick={() => navigate("/")}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="btn create-repo-btn m-2"
                      disabled={!name.trim()}
                    >
                      Update Repository
                    </button>

                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default EditRepo;