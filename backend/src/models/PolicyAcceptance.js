export default (sequelize, DataTypes) => {
  return sequelize.define("PolicyAcceptance", {
    userId: DataTypes.INTEGER,
    acceptedAt: DataTypes.DATE,
  });
};
