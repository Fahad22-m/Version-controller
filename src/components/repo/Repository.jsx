import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../Navbar";
import "./Repository.css";

function Repository() {
  const { id } = useParams();

  const [repository, setRepository] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRepository = async () => {
      try {
        const response = await axios.get(
          `https://freeware-realized-literally-solomon.trycloudflare.com/repo/${id}`
        );

        setRepository(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to fetch repository");
      }
    };

    setRepository(null);
    setError("");
    fetchRepository();
  }, [id]);

  return (
    <>
      <Navbar />

      <div className="repository-page container-fluid p-4">

        {error ? (
          <p>{error}</p>
        ) : !repository ? (
          <p>Loading repository...</p>
        ) : (
          <>
            <h2>
              {repository.owner?.username} / {repository.name}
            </h2>

            <span className="repo-visibility">
              {repository.visibility ? "Public" : "Private"}
            </span>

            <hr />

            <h4>About</h4>
            <p>{repository.description}</p>

            <hr />

            <h4>Files</h4>

            {repository.content?.length === 0 && (
              <p>No files available</p>
            )}

            {repository.content?.map((file, index) => (
              <div key={index} className="repo-file">
                {file}
              </div>
            ))}

            <hr />

            <h4>Issues</h4>

            <p>
              {repository.issues?.length || 0} Issues
            </p>
          </>
        )}

      </div>
    </>
  );
}

export default Repository;