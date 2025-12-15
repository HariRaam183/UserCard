import { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../services/api";
import UserCard from "../components/UserCard";
import AddUser from "../components/AddUser";
import "./Home.css";

const Home = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then(res => setUsers(res.data));
  }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    setUsers(users.filter(u => u._id !== id));
  };

  const handleUserAdded = (user) => {
    setUsers([user, ...users]);
  };

  return (
    <div className="dashboard">
      <AddUser onUserAdded={handleUserAdded} />

      <div className="grid">
        {users.map(user => (
          <UserCard key={user._id} user={user} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default Home;
