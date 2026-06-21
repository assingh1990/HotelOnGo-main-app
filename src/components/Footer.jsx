function Footer() {
    return (
        <footer style={styles.footer}>
            <div style={styles.content}>
                <div>
                    <h3 style={styles.logo}>🏨 HotelOnGo</h3>
                    <p style={styles.tagline}>
                        Book smarter. Stay better.
                    </p>
                </div>

                <div style={styles.links}>
                    <span>Home</span>
                    <span>Bookings</span>
                    <span>Hotels</span>
                    <span>Contact</span>
                </div>
            </div>

            <div style={styles.bottom}>
                © 2026 HotelOnGo • Secure Hotel Reservations
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        background: "linear-gradient(135deg, #8996b7ff, #89a2d7ff)",
        color: "#fff",
        borderTopLeftRadius: "20px",
        borderTopRightRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 -4px 12px rgba(0,0,0,0.15)"
    },

    content: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        flexWrap: "wrap"
    },

    logo: {
        margin: 0,
        fontSize: "22px",
        fontWeight: "700"
    },

    tagline: {
        margin: "5px 0 0",
        fontSize: "13px",
        opacity: "0.9"
    },

    links: {
        display: "flex",
        gap: "25px",
        fontSize: "14px",
        fontWeight: "500",
        cursor: "pointer"
    },

    bottom: {
        textAlign: "center",
        padding: "10px",
        background: "rgba(0,0,0,0.15)",
        fontSize: "12px"
    }
};

export default Footer;