import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/AuthService";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await loginUser(form);

            localStorage.setItem(
                "token",
                response.data.accessToken
            );

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert("Invalid Credentials");
        }
    };

    return (
        <div style={styles.page}>

            <div style={styles.card}>

                <div style={styles.logoSection}>
                    <h1 style={styles.logo}>
                        🏨 HotelOnGo
                    </h1>

                    <p style={styles.tagline}>
                        Hotel Booking Management Platform
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    style={styles.form}
                >

                    <h2 style={styles.heading}>
                        Welcome Back
                    </h2>

                    <p style={styles.subHeading}>
                        Sign in to continue
                    </p>

                    <input
                        type="text"
                        name="username"
                        placeholder="👤 Username"
                        value={form.username}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="🔒 Password"
                        value={form.password}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Sign In
                    </button>

                </form>

            </div>

        </div>
    );
}

const styles = {

    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
            "linear-gradient(135deg, #647090ff, #66728bff)",
        padding: "20px"
    },

    card: {
        background: "#fff",
        width: "100%",
        maxWidth: "450px",
        borderRadius: "20px",
        padding: "40px",
        boxShadow:
            "0 15px 40px rgba(0,0,0,0.2)"
    },

    logoSection: {
        textAlign: "center",
        marginBottom: "30px"
    },

    logo: {
        margin: 0,
        color: "#7f89a3ff",
        fontSize: "34px"
    },

    tagline: {
        color: "#64748b",
        marginTop: "8px"
    },

    form: {
        display: "flex",
        flexDirection: "column",
        gap: "18px"
    },

    heading: {
        textAlign: "center",
        margin: 0,
        color: "#1e293b"
    },

    subHeading: {
        textAlign: "center",
        color: "#64748b",
        marginTop: "-10px",
        marginBottom: "10px"
    },

    input: {
        padding: "14px",
        border: "1px solid #dbeafe",
        borderRadius: "10px",
        fontSize: "15px",
        outline: "none"
    },

    button: {
        padding: "14px",
        border: "none",
        borderRadius: "10px",
        background:
            "linear-gradient(135deg,#2563eb,#1d4ed8)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "700",
        cursor: "pointer",
        marginTop: "10px"
    }
};

export default Login;