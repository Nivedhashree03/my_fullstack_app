import React, { useEffect, useState } from "react";
import axios from "axios";

function ExampleComponent() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // Fetch users when the component loads
  useEffect(() => {
    axios
      .get("http://localhost:5000/users")
      .then((response) => {
        console.log("Users fetched from backend:", response.data);
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  // Add a new user
  const handleAddUser = async () => {
    if (!name.trim()) return;

    try {
      const response = await axios.post("http://localhost:5000/users", {
        name,
      });
      setUsers([...users, response.data]);
      setName("");
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  return (
    <div>
      <h2>Users List</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAddUser}>Add User</button>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExampleComponent;


