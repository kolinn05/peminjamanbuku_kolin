import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Gunakan useNavigate daripada window.location agar lebih cepat
import "./login.css";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
       
        if (e) e.preventDefault();

        if (!username || !password || !role) {
            alert("Harap isi semua kolom dan pilih role!");
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                    role 
                }),
            });

            const data = await response.json();

            if (response.ok) {
                alert(`Login Berhasil sebagai ${data.role}!`);
                
                
                localStorage.setItem("token", data.token);
                localStorage.setItem("role", data.role);
                localStorage.setItem("id_user", data.id_user);
                localStorage.setItem("username", data.username);
                
                navigate("/dashboard");
            } else {
                alert(data.message || "Login Gagal!");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Tidak bisa terhubung ke server. Pastikan Backend sudah jalan!");
        }
    };

  return (
    <div className="login-container">
        <div className="login-card">
            <h2>Login</h2>
            <form className="login-form" onSubmit={handleLogin}> 
                <div className="form-group">
                    <label>Username</label>
                    <input 
                        type="text" 
                        placeholder="Masukkan username"
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label>Password</label>
                    <input 
                        type="password" 
                        placeholder="Masukkan password"
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>

                <div className="form-group">
                    <label>Role</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)} required>
                        <option value=""> Pilih Role Anda </option>
                        <option value="admin">Admin</option>
                        <option value="petugas">Petugas</option>
                        <option value="peminjam">Peminjam</option>
                    </select>
                </div>

                <button type="submit" className="btn-login">LOGIN</button>
            </form>
        </div>
    </div>
);
};

export default Login;