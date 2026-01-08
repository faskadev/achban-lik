import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import UserModel from "./User.js";
import RestaurantModel from "./Restaurant.js";
import ReviewModel from "./Review.js";
import ImageModel from "./Image.js";
import PolicyAcceptanceModel from "./PolicyAcceptance.js";

const User = UserModel(sequelize, DataTypes);
const Restaurant = RestaurantModel(sequelize, DataTypes);
const Review = ReviewModel(sequelize, DataTypes);
const Image = ImageModel(sequelize, DataTypes);
const PolicyAcceptance = PolicyAcceptanceModel(sequelize, DataTypes);

/* Relations */
User.hasMany(Review, { foreignKey: "userId" });
Review.belongsTo(User);

Restaurant.hasMany(Review, { foreignKey: "restaurantId" });
Review.belongsTo(Restaurant);

Restaurant.hasMany(Image, { foreignKey: "restaurantId" });
Image.belongsTo(Restaurant);

User.hasOne(Restaurant, { foreignKey: "ownerId" });
Restaurant.belongsTo(User, { as: "owner" });

User.hasOne(PolicyAcceptance, { foreignKey: "userId" });

export {
  sequelize,
  User,
  Restaurant,
  Review,
  Image,
  PolicyAcceptance,
};
