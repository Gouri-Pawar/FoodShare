import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Meals", "Produce", "Bakery", "Packaged"],
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    unit: {
      type: String,
      required: true,
      enum: ["Servings", "Kg", "Boxes", "Packets"],
    },
    donorName: {
      type: String,
      required: true,
      trim: true,
    },
    pickupLocation: {
      type: String,
      required: true,
      trim: true,
    },
    pickupStart: {
      type: Date,
      required: true,
    },
    pickupEnd: {
      type: Date,
      required: true,
      validate: {
        validator(value) {
          return value > this.pickupStart;
        },
        message: "Pickup end must be after pickup start.",
      },
    },
    allergens: {
      type: String,
      default: "Not specified",
    },
    handlingNotes: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["Available", "Claimed", "Collected"],
      default: "Available",
    },
    claimedBy: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Donation", donationSchema);