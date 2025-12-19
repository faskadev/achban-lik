const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  username: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  emoji: { type: DataTypes.STRING },
  role: {
    type: DataTypes.ENUM("USER", "OWNER"),
    defaultValue: "USER",
  },
});

module.exports = User;
