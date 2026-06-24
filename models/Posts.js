export default (sequelize, DataTypes) => {
  const Post = sequelize.define("Post", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users",
        key: "id",
      },
    },
  });
  Post.associate = (models) => {
    Post.belongsTo(models.User, { foreignKey: "userId", as: "author" });
  };

  return Post;
};
