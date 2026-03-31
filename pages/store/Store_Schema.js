const mongoose = require("mongoose");

const storeSchema = new mongoose.Schema(
  {
    storeId: { type: String, unique: true },

    store_name: { type: String, trim: true },

    city: { type: String, trim: true },

    address: { type: String, trim: true },

    store_number: { type: Number },

    opening_hours: { type: String, trim: true },

    status: { type: String, default: "Active" },

    latitude: { type: Number, required: true },

    longitude: { type: Number, required: true },

    // ─── PetPooja Integration ─────────────────────────────────────────────────
    // Each store/outlet has its own PetPooja account credentials.
    // These are stored encrypted — see utils/Encrypt.js
    // Admin fills these in when creating/editing a store in the web dashboard.

    petpooja_api_key: {
      type: String,
      default: null,
      // stored as AES-256 encrypted string
    },

    petpooja_outlet_id: {
      type: String,
      default: null,
    },

    petpooja_restaurant_id: {
      type: String,
      default: null,
    },

    // FCM topic for this store's kitchen staff
    // Staff devices subscribe to this topic to receive new order notifications
    // e.g. "kitchen_STO-1"
    fcm_topic: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Store", storeSchema);
