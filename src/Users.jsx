import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Users() {

const [users, setUsers] = useState([]);

useEffect(() => {
  axios.get("https://server-render-cwfj.onrender.com/users")
  .then((result) => setUsers(result.data))
  .catch((err) => console.log(err));
}, []);

const handleDelete = (id) => {
  axios.delete("https://server-render-cwfj.onrender.com/deleteUser/" + id)
  .then((res) => {
    console.log(res);
    window.location.reload();
  })
  .catch((err) => console.log(err));
};

return (
<div className="container-fluid vh-100 bg-light d-flex justify-content-center align-items-center">
  <div className="card shadow-lg w-75">
    <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white">
      <h4 className="mb-0">User List</h4>
      <Link to="/create" className="btn btn-light btn-sm">
        Add +
      </Link>
    </div>

    <div className="card-body">
      <div className="table-responsive">
        <table className="table table-hover text-center align-middle">
          <thead className="table-secondary">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>
            
                  <Link
                    to={`/update/${user._id}`}
                    className="btn btn-success btn-sm me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
);
}

export default Users;