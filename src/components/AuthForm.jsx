import React, { useState } from "react";
// import API from "../services/api"; // optional, if you later connect backend

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        // For now, just log to console
        console.log(isLogin ? "Logging in..." : "Registering...");
        console.log({ name, email, password });

        // Later you’ll replace this with API call to backend
        // Example:
        // const res = await API.post(isLogin ? "/auth/login" : "/auth/register", { name, email, password });
    };

    return (
        <div className="auth-container">
            <h2>{isLogin ? "Login" : "Register"}</h2>

            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                )}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">{isLogin ? "Login" : "Register"}</button>
            </form>

            <p>
                {isLogin ? "Don't have an account?" : "Already registered?"}
                <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    style={{ marginLeft: "6px" }}
                >
                    {isLogin ? "Register" : "Login"}
                </button>
            </p>
        </div>
    );
}