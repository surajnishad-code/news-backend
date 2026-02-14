import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());

const API_KEY = "e43157258c8173fe15aab4d2f240b289";

// Get top headlines
app.get("/news/:category", async (req, res) => {
    const category = req.params.category;

    const url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&apikey=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
});

// Search news
app.get("/search/:query", async (req, res) => {
    const query = req.params.query;

    const url = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=10&apikey=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
});

app.listen(3000, () => console.log("Server running"));
