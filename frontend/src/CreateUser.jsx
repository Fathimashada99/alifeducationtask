import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateUser() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("USER");
    const navigate = useNavigate();

    const create = () => {
        if (!username || !password) {
            alert("Enter username and password");
            return;
        }

        // Fake API call: no backend needed
        alert(`User created!\nUsername: ${username}\nRole: ${role}`);

        
        navigate("/users");
    };

    return (
        <div>
            <h2>Create User</h2>
            <input
                placeholder='Username'
                value={username}
                onChange={e => setUsername(e.target.value)}
            />
            <input
                type='password'
                placeholder='Password'
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <select value={role} onChange={e => setRole(e.target.value)}>
                <option>USER</option>
                <option>ADMIN</option>
            </select>
            <button onClick={create}>Create</button>
        </div>
    );
}
