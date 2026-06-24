export default (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    }
  });
  User.associate = (models) =>{
    User.hasMany(models.Post, {foreignKey: "userId", as: "posts"});
  }
return User;
};