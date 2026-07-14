const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://akshara:Akak4812@ac-kaukwea-shard-00-00.dz9thle.mongodb.net:27017,ac-kaukwea-shard-00-01.dz9thle.mongodb.net:27017,ac-kaukwea-shard-00-02.dz9thle.mongodb.net:27017/evchargingdb?ssl=true&replicaSet=atlas-9gt2a1-shard-0&authSource=admin&appName=Cluster0"
).then(() => {
    console.log("MongoDB Connected");
}).catch((error) => {
    console.log(error);
});

const Booking = mongoose.model("Booking", new mongoose.Schema({
    booking_id: String,
    owner_name: String,
    email: String,
    phone: String,
    vehicle_registration_number: String,
    vehicle_brand: String,
    vehicle_model: String,
    battery_capacity: String,
    connector_type: String,
    charging_date: String,
    time_slot: String,
    estimated_units: String,
    charging_bay_number: String
}));

app.get("/", (req, res) => {
    res.send("EV Charging Booking API Running");
});

app.post("/add_booking", async (req, res) => {
    try {
        await Booking.create(req.body);
        res.json({ status: "success" });
    } catch (err) {
        res.json({ status: "failed", error: err.message });
    }
});

app.post("/view_booking", async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json(bookings);
    } catch (err) {
        res.json({ status: "failed", error: err.message });
    }
});

app.listen(3000, () => {
    console.log("Server Started");
});