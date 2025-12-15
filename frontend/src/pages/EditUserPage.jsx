import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUsers, updateUser } from "../services/api";

export default () => {
  const { id } = useParams();
  const nav = useNavigate();
  const [user,setUser]=useState({});

  useEffect(()=>{
    fetchUsers().then(res=>{
      setUser(res.data.find(u=>u._id===id));
    });
  },[id]);

  const submit=async()=>{
    await updateUser(id,user);
    nav("/users");
  };

  return (
    <div>
      <input value={user.name||""} onChange={e=>setUser({...user,name:e.target.value})}/>
      <input value={user.role||""} onChange={e=>setUser({...user,role:e.target.value})}/>
      <input value={user.email||""} onChange={e=>setUser({...user,email:e.target.value})}/>
      <button onClick={submit}>Update</button>
    </div>
  );
};
