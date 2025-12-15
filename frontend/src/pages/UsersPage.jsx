import { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../services/api";
import UserCard from "../components/UserCard";

export default () => {
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    fetchUsers().then(res=>setUsers(res.data));
  },[]);

  const remove = async (id)=>{
    await deleteUser(id);
    setUsers(users.filter(u=>u._id!==id));
  };

  return (
    <div>
      {users.map(u=>(
        <UserCard key={u._id} user={u} onDelete={remove}/>
      ))}
    </div>
  );
};
