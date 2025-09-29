import express from "express";
import db from "../db.js";

const router = express.Router();

// Add animal for a farmer
router.post("/add", (req, res) => {
  const { FarmerID, AnimalType, Breed, Age, Gender, MilkYieldPerDay } =
    req.body;
  console.log("req", req.body);
  if (!FarmerID || !AnimalType) {
    return res
      .status(400)
      .json({ message: "FarmerID and AnimalType are required" });
  }

  const sql =
    "INSERT INTO Animals (FarmerID, AnimalType, Breed, Age, Gender, MilkYieldPerDay) VALUES (?, ?, ?, ?, ?, ?)";
  const values = [FarmerID, AnimalType, Breed, Age, Gender, MilkYieldPerDay];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.status(201).json({
      message: "Animal added successfully",
      AnimalID: result.insertId,
    });
  });
});

// Get all animals for a farmer
router.get("/farmer/:id", (req, res) => {
  const farmerID = req.params.id;
  db.query(
    "SELECT * FROM Animals WHERE FarmerID = ?",
    [farmerID],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.json(results);
    }
  );
});

export default router;
