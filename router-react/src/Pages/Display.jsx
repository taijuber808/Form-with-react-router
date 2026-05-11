import { Link } from "react-router-dom";

const Display = () => {
  const User = JSON.parse(localStorage.getItem("user")) || [];

  return (
    <>
      {User.map((item, index) => (
        <div key={index}>
          <h1> Name : {item.name}</h1>
          <h1>Email : {item.email}</h1>
          <h1>Password : {item.password}</h1>
          <div className="btns">
            <Link className="deleteBtn" to={`/delete/${index}`}>Delete </Link>
            <Link className="editBtn" to={`/edit/${index}`}>Edit</Link>
          </div>
          <hr />
        </div>
      ))}
    </>
  );
};

export default Display;
