import API from "./api";

// CREATE BOOKING
export const createBooking = async (bookingData) => {

    const token = localStorage.getItem("token");

    return API.post(
        "/api/bookings/create",
        bookingData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};

// U BOOKING
export const updateBooking = async (id, bookingData) => {

    const token = localStorage.getItem("token");

    return API.put(
        `/api/bookings/update/${id}`,
        bookingData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};

export const deleteBooking = async (id) => {
    const token = localStorage.getItem("token");
    return API.delete(
        `/api/bookings/delete/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,

            },
        }
    );
};

// GET ALL BOOKINGS
export const getAllBookings = async () => {

    const token = localStorage.getItem("token");

    return API.get(
        "/api/bookings/allbookings",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};
// GET Booking BY ID
export const getBookingById = async (id) => {
    const token = localStorage.getItem("token");

    return API.get(
        "api/bookings/booking/" + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
    );
}

// GET ALL HOTELS
export const getMasterData = async () => {

    const token = localStorage.getItem("token");

    return API.get(
        "/booking-service/api/master-data/all",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};