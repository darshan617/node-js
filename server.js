// const http = require("http");

// const server = http.createServer((req, res) => {
//   if (req.url === "/about") {
//     res.end("this is about");
//   } else {
//     res.end("this home");
//   }
// });

// const port = 3002;
// server.listen(port, console.log(`running on port ${port}`));

const express = require("express");

const app = express();

const PORT = 3002;
// app.get("/", (req, res) => {
//   res.send("Welcome to Node.js and Express API");
// });
// app.get("/user", (req, res) => {
//   res.send("this is users");
// });
app.use(express.json());
let users = [
  {
    id: 1,
    name: "Darshan",
    email: "darshan@example.com",
  },
  {
    id: 2,
    name: "Rahul",
    email: "rahul@example.com",
  },
];

//GET
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: users,
  });
});

// slug and query para
app.get("/users/:id", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));
  // FOR QUER PARAMS
  // app.get("/users", (req, res) => {
  // const user = users.find((item) => item.id === Number(req.query.id));

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// POST
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required",
    });
  }

  const newUser = {
    id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
    name,
    email,
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${3002}`);
});
