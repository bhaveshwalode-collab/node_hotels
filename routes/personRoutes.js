import express from 'express';
import Person from '../models/person.js'; 



const router = express.Router();



router.post('/', async (req, res) => {
  try {
    const data = req.body;

    const newPerson = new Person(data);
    const savedPerson = await newPerson.save();

    res.status(201).json(savedPerson);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
router.get('/', async (req, res) => {
  try {
    const persons = await Person.find(); // ✅ Person
    res.status(200).json(persons);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
router.get('/:workType',async (req ,res)=>{

  try {  
    const workType = req.params.workType;
    
    if(workType == 'chef' || workType == 'waiter'|| workType == 'manager'){
    
     const persons = await Person.find({ work: workType});
     console.log('persons fetched',persons);
     res.status(200).json(persons);
    }else{
      res.status(404).json({ error : 'Invalid workType'});
    }
  }catch (err){
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
    
     }
  });

  router.put('/:id', async (req ,res)=>{
    try{
      const personId = req.params.id;
      const updatedPerson = req.body;
      const response = await Person.findByIdAndUpdate(personId,updatedPerson,{
        new : true,
        runValidators : true,
      })
      if(!response){
      return res.status(404).json({error : 'Person not found'});
      }
       console.log('data updated');
     res.status(200).json(response);
    }catch(err){
       console.error(err);
       if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid person ID format' });
  }
    res.status(500).json({ error: 'Internal Server Error' });
    
    }
  });
 router.delete('/:id', async(req , res)=>{
  try{
       const personId = req.params.id;
       const response = await Person.findByIdAndDelete( personId) ;
       if(!response){
        return res.status(404).json({error : 'Person not found'});
       }
       res.status(200).json({message : 'Person deleted successfully'});
      }catch(err){
        console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
}
 })

  export default router;