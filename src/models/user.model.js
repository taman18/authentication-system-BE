const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minLength: [1, "Username cannot be empty"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      minLength: [1, "Email cannot be empty"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      trim: true,
      minLength: [1, "Password cannot be empty"],
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    }
  },
  { timestamps: true, versionKey: false },
);

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.__v;
  delete obj.password;
  return obj;
};

const User = mongoose.model("User", userSchema);

module.exports = User;
