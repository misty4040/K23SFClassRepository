import React, { useState } from "react";

const FormValidation = () => {
  const [myData, setmyData] = useState({
    fname: "",
    lname: ""
  });

  const [err, setErr] = useState({
    fnameerr: "",
    lnameerr: ""
  });

  const changeData = (e) => {
    const { name, value } = e.target;

    setmyData((prev) => ({
      ...prev,
      [name]: value
    }));

   
    if (name === "fname") {
      setErr((prev) => ({
        ...prev,
        fnameerr: value.trim() === "" ? "First name is required" : ""
      }));
    }

    if (name === "lname") {
      setErr((prev) => ({
        ...prev,
        lnameerr: value.trim() === "" ? "Last name is required" : ""
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let fnameerr = "";
    let lnameerr = "";

    if (!myData.fname.trim()) fnameerr = "First name is required";
    if (!myData.lname.trim()) lnameerr = "Last name is required";

    setErr({
      fnameerr,
      lnameerr
    });

    if (!fnameerr && !lnameerr) {
      alert(`${myData.fname} ${myData.lname}`);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        First Name: <br />
        <input
          type="text"
          name="fname"
          value={myData.fname}
          onChange={changeData}
          className="bg-white text-black"
        />
        <br />
        <span style={{ color: "red" }}>{err.fnameerr}</span>
        <br /><br />

        Last Name: <br />
        <input
          type="text"
          name="lname"
          value={myData.lname}
          onChange={changeData}
          className="bg-white text-black"
        />
        <br />
        <span style={{ color: "red" }}>{err.lnameerr}</span>
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormValidation;