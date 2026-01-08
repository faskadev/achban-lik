export default (sequelize, DataTypes) => {
  return sequelize.define("Image", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    url: { type: DataTypes.STRING, allowNull: false },

    restaurantId: DataTypes.INTEGER,
  });
};
