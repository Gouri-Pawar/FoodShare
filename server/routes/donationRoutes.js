import express from "express";
import Donation from "../models/Donation.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.status(200).json(donations);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const {
      foodName,
      category,
      quantity,
      unit,
      donorName,
      pickupLocation,
      pickupStart,
      pickupEnd,
      allergens,
      handlingNotes,
    } = req.body;

    const donation = await Donation.create({
      foodName,
      category,
      quantity,
      unit,
      donorName,
      pickupLocation,
      pickupStart,
      pickupEnd,
      allergens,
      handlingNotes,
    });

    res.status(201).json(donation);
  } catch (error) {
    next(error);
  }
});

// Claim a donation
router.patch("/:id/claim", async (req, res, next) => {
  try {
    const { claimedBy } = req.body;

    if (typeof claimedBy !== "string" || !claimedBy.trim()) {
      return res.status(400).json({
        message: "Organization name is required",
      });
    }

    const donation = await Donation.findOneAndUpdate(
      { _id: req.params.id, status: "Available" },
      {
        status: "Claimed",
        claimedBy: claimedBy.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found or already claimed",
      });
    }

    res.json(donation);
  } catch (error) {
    next(error);
  }
});

// Mark donation as collected
router.patch("/:id/collect", async (req, res, next) => {
  try {
    const donation = await Donation.findOneAndUpdate(
      { _id: req.params.id, status: "Claimed" },
      { status: "Collected" },
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found or not yet claimed",
      });
    }

    res.json(donation);
  } catch (error) {
    next(error);
  }
});

// Delete a donation (only if still available)
router.delete("/:id", async (req, res, next) => {
  try {
    const donation = await Donation.findOneAndDelete({
      _id: req.params.id,
      status: "Available",
    });

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found or already claimed",
      });
    }

    res.json({ message: "Donation deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;