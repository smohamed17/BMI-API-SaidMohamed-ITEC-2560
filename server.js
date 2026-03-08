const express = require('express');
const path = require('path');
const bodyParser = require('body-parser')
const bmiRouter = require('./routes/bmi');

const app = express();

// this will be used for configuration.
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// using the body parser.
app.use(bodyParser.urlencoded({ extended: false }))

const staticFileLocation = path.join(__dirname, 'public')
app.use(express.static(staticFileLocation))

// using routes.
app.use('/', bmiRouter)

const server = app.listen(1311, function() {
    console.log('Server running on port') // this will begin the process of running the server after 3000 second timelimit.
})