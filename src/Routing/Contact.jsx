import axios from 'axios'
import React , {useState , useEffect} from 'react'

const Contact = () => {
  const qparam = new URLSearchParams(window.location.search);
  const id=qparam.get('id');
  
  const [users, setusers] = useState();

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res =>setUsers(res.data))
    .catch(err=>console.log(err))
  },[])
  
  return (
    <div>
      <p>This is contact info page</p>
      
    </div>
  )
}

export default Contact