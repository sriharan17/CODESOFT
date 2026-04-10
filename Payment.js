const Razorpay = require('razorpay');

const instance = new Razorpay({
  key_id: 'rzp_test_1DP5mmOlF5G5ag',
  key_secret: 'your_key_secret'
});

application.post('/create-order', async (req, res) => {
  const options = {
    amount: req.body.amount * 100, // amount in the smallest currency unit
    currency: "INR"
  };
   const order = await instance.orders.create(options);
   res.json(order);
});