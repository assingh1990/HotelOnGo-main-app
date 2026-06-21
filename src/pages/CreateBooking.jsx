import { useNavigate, useParams } from "react-router-dom";
import { createBooking, getMasterData, updateBooking, getBookingById } from "../services/BookingService";
import { useState, useEffect } from "react";

function CreateBooking() {

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        loadMasterData();
    }, []);

    useEffect(() => {
        if (id) {
            loadBooking();
        }
    }, [id])


    const loadBooking = async () => {
        try {

            const response = await getBookingById(id);

            const bookingData = response.data;

            setBooking({
                customerName: bookingData.customerName,
                email: bookingData.email,
                roomNumber: bookingData.roomNumber,
                amount: bookingData.amount,
                countryId: bookingData.countryId,
                stateId: bookingData.stateId,
                cityId: bookingData.cityId,
                hotelId: bookingData.hotelId
            });

        } catch (error) {
            console.error(error);
        }
    };

    const loadMasterData = async () => {
        try {

            const response = await getMasterData();

            setCountries(response.data.countries);
            setStates(response.data.states);
            setCities(response.data.cities);
            setHotels(response.data.hotels);

        } catch (error) {
            console.error(error);
        }
    };

    const [booking, setBooking] = useState({
        customerName: "",
        email: "",
        roomNumber: "",
        amount: "",
        countryId: "",
        stateId: "",
        cityId: "",
        hotelId: ""
    });

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [hotels, setHotels] = useState([]);

    const [filteredStates, setFilteredStates] = useState([]);
    const [filteredCities, setFilteredCities] = useState([]);
    const [filteredHotels, setFilteredHotels] = useState([]);

    const handleCountryChange = (e) => {

        const countryId = Number(e.target.value);

        setBooking({
            ...booking,
            countryId,
            stateId: "",
            cityId: "",
            hotelId: ""
        });

        const filtered =
            states.filter(
                state => state.countryId === countryId
            );

        setFilteredStates(filtered);
        setFilteredCities([]);
        setFilteredHotels([]);
    };

    const handleStateChange = (e) => {

        const stateId = Number(e.target.value);

        setBooking({
            ...booking,
            stateId,
            cityId: "",
            hotelId: ""
        });

        const filtered =
            cities.filter(
                city => city.stateId === stateId
            );

        setFilteredCities(filtered);
        setFilteredHotels([]);
    };

    const handleCityChange = (e) => {

        const cityId = Number(e.target.value);

        setBooking({
            ...booking,
            cityId,
            hotelId: ""
        });

        const filtered =
            hotels.filter(
                hotel => hotel.cityId === cityId
            );

        setFilteredHotels(filtered);
    };

    const handleHotelChange = (e) => {

        setBooking({
            ...booking,
            hotelId: e.target.value
        });
    };

    const handleChange = (e) => {
        setBooking({
            ...booking,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const payload = {
                ...booking,
                amount: Number(booking.amount)
            };


            let response;

            if (id) {
                response = await updateBooking(id, payload);
            } else {
                response = await createBooking(payload);
            }
            console.log("Booking Created:", response.data);

            alert(
                id
                    ? "Booking Updated Successfully 🚀"
                    : "Booking Created Successfully 🚀"
            );
            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            if (error.response?.data) {
                alert(JSON.stringify(error.response.data, null, 2));
            } else {
                alert("Failed To Create Booking");
            }
        }
    };

    return (
        <div style={styles.page}>

            <div style={styles.formContainer}>

                <button
                    type="button"
                    style={styles.backButton}
                    onClick={() => navigate("/dashboard")}
                >
                    ← Back to Dashboard
                </button>

                <form
                    onSubmit={handleSubmit}
                    style={styles.form}
                >

                    <div style={styles.formHeader}>
                        <h2 style={styles.heading}>
                            🏨 Create New Booking
                        </h2>

                        <p style={styles.subHeading}>
                            Reserve a room for your customer
                        </p>
                    </div>

                    <input
                        type="text"
                        name="customerName"
                        placeholder="👤 Customer Name"
                        value={booking.customerName}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <input
                        type="text"
                        name="hotelId"
                        placeholder="🏨 Hotel ID"
                        value={booking.hotelId}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <select
                        value={booking.countryId}
                        onChange={handleCountryChange}
                        style={styles.input}
                        required
                    >
                        <option value="">
                            Select Country
                        </option>

                        {countries.map(country => (
                            <option
                                key={country.countryId}
                                value={country.countryId}
                            >
                                {country.countryDesc}
                            </option>
                        ))}
                    </select>

                    <select
                        value={booking.stateId}
                        onChange={handleStateChange}
                        style={styles.input}
                        required
                    >
                        <option value="">
                            Select State
                        </option>

                        {filteredStates.map(state => (
                            <option
                                key={state.stateId}
                                value={state.stateId}
                            >
                                {state.stateDesc}
                            </option>
                        ))}
                    </select>

                    <select
                        value={booking.cityId}
                        onChange={handleCityChange}
                        style={styles.input}
                        required
                    >
                        <option value="">
                            Select City
                        </option>

                        {filteredCities.map(city => (
                            <option
                                key={city.cityId}
                                value={city.cityId}
                            >
                                {city.cityDesc}
                            </option>
                        ))}
                    </select>

                    <select
                        value={booking.hotelId}
                        onChange={handleHotelChange}
                        style={styles.input}
                        required
                    >
                        <option value="">
                            Select Hotel
                        </option>

                        {filteredHotels.map(hotel => (
                            <option
                                key={hotel.hotelId}
                                value={hotel.hotelId}
                            >
                                {hotel.hotelName}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        name="amount"
                        placeholder="💰 Booking Amount"
                        value={booking.amount}
                        onChange={handleChange}
                        style={styles.input}
                        min="0.01"
                        step="0.01"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="📧 Customer Email"
                        value={booking.email}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <input
                        type="text"
                        name="roomNumber"
                        placeholder="🚪 Room Number"
                        value={booking.roomNumber}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <button
                        type="submit"
                        style={styles.submitButton}
                    >
                        {id ? "Update Booking" : "Create Booking"}
                    </button>

                </form>

            </div>

        </div>
    );
}

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f4f7fc",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
    },

    formContainer: {
        width: "100%",
        maxWidth: "550px"
    },

    backButton: {
        marginBottom: "15px",
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#475569",
        color: "#fff",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "14px"
    },

    form: {
        backgroundColor: "#ffffff",
        padding: "35px",
        borderRadius: "18px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "16px"
    },

    formHeader: {
        textAlign: "center",
        marginBottom: "10px"
    },

    heading: {
        margin: 0,
        color: "#1e3a8a",
        fontSize: "28px"
    },

    subHeading: {
        marginTop: "8px",
        color: "#64748b",
        fontSize: "14px"
    },

    input: {
        padding: "14px",
        border: "1px solid #dbeafe",
        borderRadius: "10px",
        fontSize: "15px",
        outline: "none"
    },

    submitButton: {
        marginTop: "10px",
        padding: "14px",
        border: "none",
        borderRadius: "10px",
        background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "700",
        cursor: "pointer"
    }
};

export default CreateBooking;


