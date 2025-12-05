import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((res) => res.json())
      .then((data) => setComments(data.slice(0, 10))); 
  }, []);

  return (
    <div className="main">
      <h1>Comments</h1>
      {comments.map((item) => (
        <div key={item.id} className="box">
          <h3>{item.name}</h3>
          <p><b>Email:</b> {item.email}</p>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
