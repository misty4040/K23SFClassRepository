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

  const fetchSingleData = () => {
    axios.get('https://jsonplaceholder.typicode.com/users/3')
      .then(res => { setusers([res.data]) })
      .catch(err => console.log(err))
  }

  const postData = () => {
    const newData = {
      name: "Aman",
      username: "Aman64",
      email: "aman2345@gmail.com"
    }

    axios.post('https://jsonplaceholder.typicode.com/users', newData)
      .then(res => {
        console.log(res.data);
        setresMessage("User created successfully");
        seterrorMessage("");
      })
      .catch((err) => {
        seterrorMessage("User not added....");
        setresMessage("");
      })
  }

  // 💡 PUT request (Update data)
  const updateData = () => {
    const updatedData = {
      name: "misty soni",
      username: "misty40",
      email: "updated@gmail.com"
    }

    axios.put('https://jsonplaceholder.typicode.com/users/3', updatedData)
      .then(res => {
        console.log(res.data);
        setresMessage("User updated successfully");
        seterrorMessage("");
      })
      .catch((err) => {
        seterrorMessage("User not updated....");
        setresMessage("");
      })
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
      <button onClick={fetchSingleData}>Fetch Single data</button>
      <button onClick={postData}>Post data</button>
      <button onClick={updateData}>Put (Update) data</button>
      <button onClick={deleteData}>delete data</button>

      <p>{resMessage}</p>
      <p>{errorMessage}</p>

      <ul>
        {users.map((item) => {
          return (
            <li key={item.id}>
              Id: {item.id} <br />
              Name: {item.name} <br />
              Email: {item.email}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default HTTPRequestAxios;