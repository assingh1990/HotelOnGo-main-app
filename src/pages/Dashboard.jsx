import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBookings, deleteBooking } from "../services/BookingService";

function Dashboard() {

    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await getAllBookings();
            setBookings(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const filteredBookings = bookings.filter((booking) => {

        const customerMatch =
            booking.customerName
                .toLowerCase()
                .includes(search.toLowerCase());

        const statusMatch =
            statusFilter === "ALL"
                ? true
                : booking.status === statusFilter;

        return customerMatch && statusMatch;
    });

    const handleDelete = async (bookingId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this booking?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteBooking(bookingId);

            setBookings(
                bookings.filter(
                    booking => booking.id !== bookingId
                )
            );

            alert("Booking deleted successfully");
        } catch (error) {
            console.error(error);
            alert("Unable to delete booking");
        }
    };

    const total = bookings.length;
    const confirmed = bookings.filter(
        b => b.status === "CONFIRMED"
    ).length;

    const pending = bookings.filter(
        b => b.status === "PENDING"
    ).length;

    const failed = bookings.filter(
        b => b.status === "FAILED"
    ).length;

    return (
        <div style={styles.page}>

            {/* TOP BANNER */}

            <div style={styles.banner}>
                <div>
                    <h1>🏨 HotelOnGo Dashboard</h1>
                    <p>
                        Manage bookings and monitor reservations.
                    </p>
                </div>

                <div>
                    <button
                        style={styles.createBtn}
                        onClick={() =>
                            navigate("/create-booking")
                        }
                    >
                        + New Booking
                    </button>

                    <button
                        style={styles.logoutBtn}
                        onClick={logout}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* STATISTICS */}

            <div style={styles.statsContainer}>

                <div style={styles.statCard}>
                    <h3>Total Bookings</h3>
                    <h1>{total}</h1>
                </div>

                <div style={styles.statCard}>
                    <h3>Confirmed</h3>
                    <h1>{confirmed}</h1>
                </div>

                <div style={styles.statCard}>
                    <h3>Pending</h3>
                    <h1>{pending}</h1>
                </div>

                <div style={styles.statCard}>
                    <h3>Failed</h3>
                    <h1>{failed}</h1>
                </div>

            </div>

            {/* FILTERS */}

            <div style={styles.filterContainer}>

                <input
                    style={styles.search}
                    placeholder="Search customer..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <select
                    style={styles.select}
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                >
                    <option value="ALL">All</option>
                    <option value="CONFIRMED">
                        Confirmed
                    </option>
                    <option value="PENDING">
                        Pending
                    </option>
                    <option value="FAILED">
                        Failed
                    </option>
                </select>

            </div>

            {/* BOOKINGS */}

            <div style={styles.tableCard}>

                <table style={styles.table}>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Customer</th>
                            <th>Room</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredBookings.map((booking) => (

                            <tr key={booking.id}>

                                <td>
                                    <button
                                        onClick={() =>
                                            navigate(`/booking/edit/${booking.id}`)
                                        }
                                    >
                                        {booking.id}
                                    </button>
                                </td>

                                <td>
                                    {booking.customerName}
                                </td>

                                <td>
                                    {booking.roomNumber}
                                </td>

                                <td>
                                    ₹{booking.amount}
                                </td>


                                <td>

                                    <span
                                        style={{
                                            ...styles.badge,
                                            background:
                                                booking.status ===
                                                    "CONFIRMED"
                                                    ? "#22c55e"
                                                    : booking.status ===
                                                        "FAILED"
                                                        ? "#ef4444"
                                                        : "#f59e0b"
                                        }}
                                    >
                                        {booking.status}
                                    </span>

                                </td>

                                <td>
                                    <div style={styles.actions}>
                                        <button
                                            style={styles.viewBtn}
                                            onClick={() =>
                                                navigate(`/booking/${booking.id}`)
                                            }
                                        >
                                            View
                                        </button>

                                        <button
                                            style={styles.editBtn}
                                            onClick={() =>
                                                navigate(`/booking/edit/${booking.id}`)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            style={styles.deleteBtn}
                                            onClick={() =>
                                                handleDelete(booking.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

const styles = {

    page: {
        background: "#f5f7fb",
        minHeight: "100vh",
        padding: "30px"
    },

    banner: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background:
            "linear-gradient(135deg,#2563eb,#1e40af)",
        color: "white",
        padding: "25px",
        borderRadius: "15px",
        marginBottom: "25px"
    },

    createBtn: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        background: "#22c55e",
        color: "white",
        cursor: "pointer",
        marginRight: "10px"
    },

    logoutBtn: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        background: "#ef4444",
        color: "white",
        cursor: "pointer"
    },

    statsContainer: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "25px"
    },

    statCard: {
        background: "white",
        borderRadius: "12px",
        padding: "20px",
        textAlign: "center",
        boxShadow:
            "0 3px 10px rgba(0,0,0,0.08)"
    },

    filterContainer: {
        display: "flex",
        gap: "15px",
        marginBottom: "20px"
    },

    search: {
        flex: 1,
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ddd"
    },

    select: {
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ddd"
    },

    tableCard: {
        background: "white",
        borderRadius: "15px",
        padding: "20px",
        boxShadow:
            "0 3px 10px rgba(0,0,0,0.08)"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse"
    },

    badge: {
        color: "white",
        padding: "6px 12px",
        borderRadius: "15px",
        fontSize: "12px",
        fontWeight: "600"
    },

    actions: {
        display: "flex",
        gap: "8px"
    },

    viewBtn: {
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "6px",
        padding: "6px 12px",
        cursor: "pointer"
    },

    editBtn: {
        background: "#f59e0b",
        color: "white",
        border: "none",
        borderRadius: "6px",
        padding: "6px 12px",
        cursor: "pointer"
    },

    deleteBtn: {
        background: "#ef4444",
        color: "white",
        border: "none",
        borderRadius: "6px",
        padding: "6px 12px",
        cursor: "pointer"
    }
};

export default Dashboard;