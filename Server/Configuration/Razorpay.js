const Razorpay = require("razorpay");
require ("dotenv").config();

exports.instance = new Razorpay({
	key_id: process.env.key_id,
	key_secret: process.env.key_secret,
});
