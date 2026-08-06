import express from "express";

const server = express();
server.use(express.json());

server.get("/hello", (req, res) => {
  res.status(200).json({
    message: "Hello World!",
  });
});

server.get("/how-are-you", (req, res) => {
  res.status(200).json({
    success: true,
    message: "I'm doing well",
  });
});

server.post("/login", (req, res) => {
  const db_userName = "admin";
  const db_password = "Busy@123";

  //this is the input from the user
  const { userName, password } = req.body;

  if (userName === db_userName && password === db_password) {
    return res.status(200).json({
      success: true,
      message: "Login successful",
    });
  } else {
    res.status(401).json({
      succes: false,
      message: "Invalid Username or Password",
    });
  }
});

server.post("/user/create", (req, res) => {
  //accept request from body
  const { fullName, email, password } = req.body;

  //validation

  if (!fullName || !email || !password) {
    return res.status(400).json({
      succes: false,
      message: "Missing Field is required",
    });
  }
});

server.get("/api/v1/payments/:reference/check", (req, res) => {
  const { reference } = req.params;

  res.status(200).json({
    data: {
      asset: "BTC",
      btc_received: true,
      message: "BTC received - payout is still processing",
      paid: false,
      payment_type: "lightning",
      payout_completed: false,
      payout_id: "019f2791-66a5-75ef-9194-3ae54266d000",
      payout_status: "processing",
      reference,
      status: "processing",
      status_message: "BTC received - payout is still processing",
    },
    message: "invoice payment status retrieved",
    success: true,
  });
});

const PORT = 9003;

server.listen(PORT, () => {
  console.log("Server is running...");
});
