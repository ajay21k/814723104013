import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/notification")
      .then((res) => setData(res.data.notifications))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>Notifications</h1>

      {data.map((n) => (
        <div key={n.ID}>
          <p><b>{n.Type}</b></p>
          <p>{n.Message}</p>
          <p>{n.Timestamp}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;