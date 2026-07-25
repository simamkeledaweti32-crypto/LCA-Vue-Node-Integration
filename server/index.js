const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let staff = [
  { id: 1, name: "Simamkele Daweti", department: "IT" },
  { id: 2, name: "LCA Mentor", department: "Education" }
];

app.get('/api/staff', (req, res) => {
  res.json(staff);
});

app.post('/api/staff', (req, res) => {
  const newStaff = { id: Date.now(), ...req.body };
  staff.push(newStaff);
  res.status(201).json(newStaff);
});

app.delete('/api/staff/:id', (req, res) => {
  staff = staff.filter(s => s.id != req.params.id);
  res.json({ message: "Deleted successfully" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
