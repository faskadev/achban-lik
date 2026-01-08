export default (sequelize, DataTypes) => {
  return sequelize.define("Restaurant", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    name: { type: DataTypes.STRING, allowNull: false },

    specialization: DataTypes.STRING,
    shortDescription: DataTypes.STRING,
    description: DataTypes.TEXT,

    city: DataTypes.STRING,
    address: DataTypes.STRING,
    phone: DataTypes.STRING,

    ownerId: DataTypes.INTEGER,
  });
};
