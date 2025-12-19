const User = require("./User");
const Restaurant = require("./Restaurant");
const Review = require("./Review");

// User → Review
User.hasMany(Review);
Review.belongsTo(User);

// Restaurant → Review
Restaurant.hasMany(Review);
Review.belongsTo(Restaurant);

// Owner → Restaurant
User.hasOne(Restaurant);
Restaurant.belongsTo(User);

module.exports = {
  User,
  Restaurant,
  Review,
};
