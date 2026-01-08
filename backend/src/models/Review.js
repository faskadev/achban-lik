export default (sequelize, DataTypes) => {
  return sequelize.define("Review", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 },
    },

    comment: DataTypes.TEXT,

    experienceDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    userId: DataTypes.INTEGER,
    restaurantId: DataTypes.INTEGER,
  });
};
