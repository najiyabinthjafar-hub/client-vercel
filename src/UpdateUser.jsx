import React, {useState, useEffect} from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from 'axios'

function UpdateUser () {

const {id} = useParams()

const [name, setName] = useState("")
const [email, setEmail] = useState("")
const [age, setAge] = useState("")

const navigate = useNavigate()

useEffect(() => {
  axios.get('https://server-render-cwfj.onrender.com/getUser/' + id)
  .then(result => {
    setName(result.data.name)
    setEmail(result.data.email)
    setAge(result.data.age)
  })
  .catch(err => console.log(err))
}, [id])

const Update = (e) => {
  e.preventDefault();
  axios.put("https://server-render-cwfj.onrender.com/updateUser/"+id, {name, email, age})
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
      <h2 className="fw-bold text-success">Update User</h2>
    </div>

    <form onSubmit={Update}>

      <div className="mb-3">
        <input
          type="text"
          placeholder="👤 Enter Name"
          className="form-control form-control-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <input
          type="email"
          placeholder="📧 Enter Email"
          className="form-control form-control-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="🎂 Enter Age"
          className="form-control form-control-lg"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>

      <div className="d-grid">
        <button className="btn btn-success btn-lg rounded-3">
          Update 
        </button>
      </div>

    </form>

  </div>

</div>

)
}

export default UpdateUser;