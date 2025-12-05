import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://fake-json-api.mock.beeceptor.com")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="box">
      <h1>API Data</h1>

      {!data && <p>Loading...</p>}

      {data && (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  );
}

export default App;
