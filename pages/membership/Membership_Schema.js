const mongoose = require("mongoose");

const planBenefitSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const membershipPlanSchema = new mongoose.Schema(
  {
    planId:       { type: String, unique: true, required: true },   // PLN-001
    plan_name:    { type: String, required: true, trim: true, unique: true },
    plan_description: { type: String, required: true, trim: true },
    plan_img:     { type: String, default: null },
    price:        { type: Number, required: true, min: 0 },
    validity_days:{ type: Number, required: true, min: 1 },         // 30, 90, 180, 365
    royalty_points_per_order: { type: Number, default: 0, min: 0 }, // bonus pts per order
    plan_benefits:{ type: [planBenefitSchema], default: [] },
    terms_and_conditions: { type: String, default: "" },
    cancellation_policy:  { type: String, default: "" },
    status:       { type: String, enum: ["Active","Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.models.MembershipPlan ||
  mongoose.model("MembershipPlan", membershipPlanSchema);
