import { useState } from "react";
import axios from "axios";

const AddUser = () => {
  const [form, setForm] = useState({
    name: "",
    role: "",
    email: ""
  });
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("role", form.role);
    data.append("email", form.email);
    data.append("avatar", file);

    await axios.post("http://localhost:5000/api/users", data);
    alert("User added");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} />
      <input placeholder="Role" onChange={e => setForm({...form, role:e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} />

      <input
        type="file"
        accept="image/*"
        onChange={e => setFile(e.target.files[0])}
      />

      <button>Add User</button>
    </form>
  );
};

export default AddUser;
