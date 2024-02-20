const mongoose = require("mongoose");
const { Schema } = mongoose;
const base64url = require("base64url");
const crypto = require("crypto");

const urlSchema = new Schema({
  _id: { type: String },
  url: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
});

urlSchema.pre("save", function (next) {
  if (!this._id) {
    this._id = base64url(crypto.randomBytes(6));
  }
  next();
});

const URL = mongoose.model("URL", urlSchema);

module.exports = URL;
