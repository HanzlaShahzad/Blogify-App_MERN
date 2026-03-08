import mongoose from "mongoose";
import { createHmac, randomBytes } from "node:crypto";
import { tokenForUser } from "../services/authentication.js";

const schema = new mongoose.Schema({

  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  salt: {
    type: String,
  },
  password: {
    type: String,
    require: true,
  },
  profileImage: {
    type: String,
    default: "/assets/picture.png.jpg",
  },
  role: {
    type: String,
    enum: ["USER", "DEFAULT"],
    default: "USER",
  }
}, { timestamps: true });

schema.pre("save", function () {
  const user = this;
  if (!user.isModified("password")) return;

  const salt = randomBytes(16).toString();
  const hashPassword = createHmac("sha256", salt).update(user.password).digest("hex");
  this.salt = salt;
  this.password = hashPassword;
});

schema.static("matchPasswordAndGenerateToken", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) throw Error("User not found");

  const salt = user.salt;
  const hashPass = user.password;

  const hashProvided = createHmac("sha256", salt).update(password).digest("hex");

  if (hashProvided !== hashPass) throw Error("Incorrect Password");

  const token = tokenForUser(user);

  return token;
})

const User = mongoose.model("user", schema);
export default User;