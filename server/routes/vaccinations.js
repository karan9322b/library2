// routes/vaccinations.js
import express from "express";
import db from "../db.js";

const router = express.Router();

// Add vaccination record
router.post("/add", (req, res) => {
  const { AnimalID, VaccineName, VaccinationDate, NextDueDate } = req.body;
  console.log("req", req.body);
  //   if (!AnimalID || !VaccineName || !LastDate || !NextDueDate) {
  //     return res.status(400).json({ message: "All fields are required" });
  //   }
  const sql =
    "INSERT INTO Vaccinations (AnimalID, VaccineName, VaccinationDate, NextDueDate) VALUES (?, ?, ?, ?)";
  const values = [AnimalID, VaccineName, VaccinationDate, NextDueDate];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("SQL Error:", err); // ← log full error
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.status(201).json({
      message: "Vaccination added successfully",
      VaccinationID: result.insertId,
    });
  });
});

// Get all vaccinations (or optionally filter by AnimalID)
router.get("/", (req, res) => {
  const { animalID } = req.query;

  let sql = "SELECT * FROM Vaccinations";
  const values = [];

  if (animalID) {
    sql += " WHERE AnimalID = ?";
    values.push(animalID);
  }

  db.query(sql, values, (err, results) => {
    if (err)
      return res.status(500).json({ message: "Database error", error: err });
    res.json(results);
  });
});

export default router;
