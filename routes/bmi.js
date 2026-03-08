const express = require('express')
const router = express.Router()

// this will give out the main page.
router.get('/', function (req, res) {
    res.render('index', {
        title: 'BMI Calculator',
        author: 'Said',
        timePageLoadedAt: new Date(),
    })
})

// this will go to the home page to start things up
router.get('/mainpage', function(req, res) {
    res.render('home'); // This renders home.hbs
})

// focusing on the post
router.post('/bmical', function(req, res) {
    const { height, weight } = req.body

    // to numbers
    const h = Number(height)
    const w = Number(weight)
// this will provide a much balanced weight and height range. this focuses on the healthier body mass of all BMI calculators online.
    if (height < 1.75 || height > 1.95 ) {
        res.send("error, please enter height between 1.76 and 1.94 for the height section.")
    }
    else if (weight < 65 || height > 80 ) {
        res.send('error, please enter an weight between 65 and 80 for the weight section.')
    }
    else {
        // Math: Weight / (Height * Height)
    const movementBMI = (w / (h * h)).toFixed(2)
// this will render the results.
    res.render('results', {
        bmi: movementBMI,
        timePageLoadedAt: new Date()
    })
    }
})

module.exports = router // as always this will be the last page.