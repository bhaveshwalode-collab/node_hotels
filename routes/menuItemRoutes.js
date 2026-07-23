import express from 'express';

import MenuItem from '../models/MenuItem.js';


const router = express.Router();

router.post('/menu', async (req, res) => {
  try {
    const data = req.body;

    const newMenuItem = new MenuItem(data);
    const savedItem = await newMenuItem.save();

    res.status(201).json(savedItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
router.get('/menu', async (req, res) => {
  try {
    const menu = await MenuItem.find();
    res.status(200).json(menu);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


  export default router;
