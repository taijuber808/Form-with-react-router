import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Delete (index)  {
  const naviget = useNavigate();
  const id = useParams();
  useEffect(() => {
    const User = JSON.parse(localStorage.getItem("user")) || [];
    User.splice(id, 1);
    localStorage.setItem("user",JSON.stringify(User))
    naviget("/Display")
  }, []);

  return (
    <>
      <h1>Deleting...</h1>
    </>
  );
}

export default Delete;
