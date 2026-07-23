import express from 'express';
import connectDB from './db.js';
import Person from './models/person.js';
import MenuItem from './models/MenuItem.js';
import personRoutes from './routes/personRoutes.js';
import menuItemRoutes from './routes/menuItemRoutes.js';

const app = express();

// MongoDB connect
connectDB();

// JSON body read karne ke liye
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Example POST route




app.use('/', menuItemRoutes);
app.use('/person', personRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
