import mongoose from 'mongoose';
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  age: {
    type: Number,
},
work:{
    type: String,
    enum:['chef','waiter','manager'],
    required:true
}, 
 mobile: {
    type: Number,
},
});
// create person model

const person = mongoose.model('Person', personSchema);
 
export default person;