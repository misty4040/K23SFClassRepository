import React, { useState } from 'react';
import axios from 'axios';

const HTTPRequestAxios = () => {

  const [users, setusers] = useState([]);
  const [resMessage, setresMessage] = useState("");
  const [errorMessage, seterrorMessage] = useState("");

  const fetchData = () => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setusers(res.data))
      .catch(err => console.log(err))
  }
    
  const deleteData = () => {
    axios.delete('https://jsonplaceholder.typicode.com/users/3')
      .then(res => {
        console.log(res.data);
        setresMessage("User deleted successfully");
        seterrorMessage("");
      })
      .catch((err) => {
        seterrorMessage("User not deleted....");
        setresMessage("");
      })
  }

  return (
    <div>

      <button onClick={fetchData}>Fetch data</button>
      <button onClick={deleteData}>Delete data</button>

      <p>{resMessage}</p>
      <p>{errorMessage}</p>

      <table border="1" style={{ width: "60%", textAlign: "center", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default HTTPRequestAxios;