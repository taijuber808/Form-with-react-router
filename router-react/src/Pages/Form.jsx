import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
const Form = () => {
  const naviget = useNavigate();
const { id } = useParams();  

  const [form, setform] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
  const User = JSON.parse(localStorage.getItem("user")) || [];

  if (id !== undefined ) {
    User[id]
    setform(User[id]);
  }
}, [id]);

  const change = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const submit = (e) => {
  e.preventDefault();

  let data = JSON.parse(localStorage.getItem("user")) || [];

  if (id !== undefined) {
    data[id] = form; 
  } else {
    data.push(form); 
  }

  localStorage.setItem("user", JSON.stringify(data));

  setform({
    name: "",
    email: "",
    password: "",
  });

  naviget("/Display");
};
  return (
    <>
      <h1>Form</h1>
      <form onSubmit={submit}>
        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Enter Your Name"
          onChange={change}
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          placeholder="Enter Your Email"
          onChange={change}
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          placeholder="Enter Your Password"
          onChange={change}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Form;
