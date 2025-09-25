// const express = require('express');
// const bodyParser = require('body-parser');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const app = express();
// const port = 3000;

// app.use(bodyParser.json());


// // mongoose.connect('mongodb+srv://mainalaureen58:JMY1zKa8qpHTjL36@cluster0.frtc3kt.mongodb.net/ecom_db?retryWrites=true&w=majority&appName=Cluster0');

// const db = mongoose.connection;
// db.on('error', (error) => console.error(error));
// db.once('open', () => console.log('Connected to Database'));

// // app.get('/test', (req, res) => {
// //   res.json('Hello Api is working!');
// // });

// // ...existing code...

// app.use(cors());
// app.use(bodyParser.json());

// let users = []; // In-memory user store

// // Register endpoint
// // app.post('/users/register', (req, res) => {
// //   const { name, password } = req.body;
// //   if (!name || !password) {
// //     return res.json({ success: false, message: 'Name and password are required.' });
// //   }
// //   const existingUser = users.find(u => u.name === name);
// //   if (existingUser) {
// //     return res.json({ success: false, message: 'User already exists.' });
// //   }
// //   const newUser = { sId: users.length + 1, name, password };
// //   users.push(newUser);
// //   res.json({ success: true, message: 'User registered!', data: newUser });
// // });

// // // Login endpoint
// // app.post('/users/login', (req, res) => {
// //   const { name, password } = req.body;
// //   const user = users.find(u => u.name === name && u.password === password);
// //   if (!user) {
// //     return res.json({ success: false, message: 'Invalid credentials.' });
// //   }
// //   res.json({ success: true, message: 'Login successful!', data: user });
// // });

// // // ...existing code...
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// app.get('/get', async (req, res) => {
//  const users = await User.find();
//  res.json(users);
// });

// app.post('/add', (req, res) => {
//  const { name, age, email } = req.body;
//  const newUser = new User({ name: name , age: age, email: email })
//  newUser.save();
//  res.json('User added successfully');
// });

// app.put('/:id',async (req, res) => {
//  const id = req.params.id;
//  await User.findByIdAndUpdate(id, { $set: { age: 31 } }, { new: true });
//  res.json("Updated successfully");
// });

// app.delete('/:id', async (req, res) => {
//   const id = req.params.id;
//  await User.findByIdAndDelete(id);
//   res.json('Deleted successfully');
// });

// //TODO:  this


// app.listen(port, () => {
//   console.log(`Server is running on :${port}`);
// });



// const { Schema, model } = mongoose;
// const userSchema = new Schema({
//   name: String,
//   age: Number,
//   email: String
// });
// const User = model('User', userSchema);