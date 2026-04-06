import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {

const [name, setName] = useState("")
const [email, setEmail] = useState("")
const [age, setAge] = useState("")
const navigate = useNavigate()

const Submit = (e) => {
  e.preventDefault();
  axios.post("https://server-render-cwfj.onrender.com/createUser", { name, email, age })
  .then(result => {
    console.log(result)
    navigate('/')
  })
  .catch(err => console.log(err))
}

return (

<div className="vh-100 d-flex justify-content-center align-items-center bg-dark">
  <div className="bg-white p-5 rounded-4 shadow-lg" style={{width:"420px"}}>
    <div className="text-center mb-4">
      <h2 className="fw-bold text-success">Add User</h2>
    </div>

    <form onSubmit={Submit}>

      <div className="mb-3">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="👤 Enter Name"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <input
          type="email"
          className="form-control form-control-lg"
          placeholder="📧 Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="🎂 Enter Age"
          onChange={(e) => setAge(e.target.value)}
        />
      </div>

      <div className="d-grid">
        <button className="btn btn-success btn-lg rounded-3">
          Submit
        </button>
      </div>

    </form>
  </div>
</div>
)}

export default CreateUser;