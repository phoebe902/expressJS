const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE MOVIE
router.post("/movie", (req, res) => {
    const { title, genre } = req.body;

    db.query(
        "INSERT INTO movies (title, genre) VALUES (?, ?)",
        [title, genre],
        (err, result) => {
            if (err) return res.json(err);
            res.json({ message: "Movie added" });
        }
    );
});

// GET ALL MOVIES
router.get("/movie", (req, res) => {
    db.query("SELECT * FROM movies", (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});

// GET MOVIE BY ID
router.get("/movie/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM movies WHERE id=?",
        [id],
        (err, result) => {
            if (err) return res.json(err);
            res.json(result);
        }
    );
});

// UPDATE MOVIE
router.put("/movie", (req, res) => {
    const { id, title, genre } = req.body;

    db.query(
        "UPDATE movies SET title=?, genre=? WHERE id=?",
        [title, genre, id],
        (err, result) => {
            if (err) return res.json(err);
            res.json({ message: "Movie updated" });
        }
    );
});

// DELETE MOVIE
router.delete("/movie", (req, res) => {
    const { id } = req.body;

    db.query(
        "DELETE FROM movies WHERE id=?",
        [id],
        (err, result) => {
            if (err) return res.json(err);
            res.json({ message: "Movie deleted" });
        }
    );
});

module.exports = router;