import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function getUser() {
    return { username: "testuser", role: "ADMIN" }; 
}

function Users() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();
    const user = getUser();

    useEffect(() => {
        console.log("Current user:", user); 
        if (!user) {
            navigate("/");
            return;
        }

   
        setUsers([
            { id: 1, username: "Alice", role: "ADMIN" },
            { id: 2, username: "Bob", role: "AUDIT" },
            { id: 3, username: "Charlie", role: "USER" }
        ]);
    }, []);

    return (
        <div>
            <h2>USERS</h2>
            {user?.role === "ADMIN" && <button onClick={() => navigate("/create")}>Create User</button>}
            {user?.role === "AUDIT" && <button onClick={() => navigate("/audit")}>Audit Logs</button>}
            {users.map(u => <div key={u.id}>{u.username} - {u.role}</div>)}
        </div>
    );
}

export default Users;
