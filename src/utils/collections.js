const { client } = require("../config/db");

const db = client.db("hostelManagement");

module.exports = {
  usersCollection: db.collection("users"),
  mealsCollection: db.collection("meals"),
  premiumsCollection: db.collection("premiums"),
  paymentCollection: db.collection("payments"),
  reviewCollection: db.collection("reviews"),
  requestMealCollection: db.collection("requestMeals"),
  upcomingLikeCollection: db.collection("Likes"),
};
