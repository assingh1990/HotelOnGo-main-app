import { useNavigate } from "react-router-dom";

function Header() {
    const navigate = useNavigate();

    return (
        <header style={styles.header}>
            <div style={styles.logoContainer}>
                <span style={styles.logo}>🏨</span>
                <h2 style={styles.title}>HotelOnGo</h2>
            </div>

            <button
                onClick={() => navigate("/login")}
                style={styles.button}
                onMouseOver={(e) => {
                    e.target.style.backgroundColor = "#2563eb";
                    e.target.style.color = "#fff";
                }}
                onMouseOut={(e) => {
                    e.target.style.backgroundColor = "#fff";
                    e.target.style.color = "#2563eb";
                }}
            >
                Sign In
            </button>
        </header>
    );
}

const styles = {
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "linear-gradient(135deg, #98a5caff, #8fa1caff)",
        color: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
    },

    logoContainer: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
    },

    logo: {
        fontSize: "28px",
    },

    title: {
        margin: 0,
        fontSize: "24px",
        fontWeight: "700",
        letterSpacing: "1px",
    },

    button: {
        padding: "10px 22px",
        border: "none",
        borderRadius: "25px",
        cursor: "pointer",
        backgroundColor: "#fff",
        color: "#2563eb",
        fontWeight: "600",
        fontSize: "14px",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    },
};

export default Header;