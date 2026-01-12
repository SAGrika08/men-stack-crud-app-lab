// install dependencies
const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const dotenv = require('dotenv');
const path = require('path');

// load environment variables
dotenv.config();

//import travel model
const Travel = require('./models/travel.js');

// create express app
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));



//routes
app.get('/', (req, res) => {
    res.render('index.ejs');
});

// list all travel destinations
app.get('/travels', async (req, res) => {
    const allTravels = await Travel.find({});
    res.render('travels/index.ejs', { travels: allTravels });
});

//new travel destination form
app.get('/travels/new', (req, res) => {
    res.render('travels/new.ejs');
});

// show route
app.get('/travels/:travelId', async (req, res) => {
    const foundTravel = await Travel.findById(req.params.travelId);
    res.render('travels/show.ejs', { travel: foundTravel });
});

// delete route
app.delete('/travels/:travelId', async (req, res) => {
    await Travel.findByIdAndDelete(req.params.travelId);
    res.redirect('/travels');
});

//put route
app.put('/travels/:travelId', async (req, res) => {
    if (req.body.isVisited === 'on') {
        req.body.isVisited = true;
    } else {
        req.body.isVisited = false;
    }    
    await Travel.findByIdAndUpdate(req.params.travelId, req.body);
    res.redirect(`/travels/${req.params.travelId}`);
}); 


// create new travel destination
app.post('/travels', async (req, res) => {
    if (req.body.isVisited === 'on') {
        req.body.isVisited = true;
    } else {
        req.body.isVisited = false;
    }       
    await Travel.create(req.body);
    console.log(req.body);
    res.redirect('/travels');
});

//edit route
app.get('/travels/:travelId/edit', async (req, res) => {
  const foundTravel = await Travel.findById(req.params.travelId);
  res.render("travels/edit.ejs", {
    travel: foundTravel,
  });
});

// connect to MongoDB
mongoose.connect(process.env.MONGODB_URI); 
   mongoose.connection.on('connected', () => {
        console.log(`connected to MongoDB ${mongoose.connection.name}`);
        });

//listen for requests
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});
