const { usersCollection } = require("../utils/collections");

module.exports = async function verifyAdmin(req, res, next) {
  const email = req.user.email;
  const user = await usersCollection.findOne({ email });
  if (!user || user.role !== "admin") {
    return res.status(403).send({ message: "Forbidden" });
  }
  next();
};
