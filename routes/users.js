var express = require('express');
var router = express.Router();


router.use(function(req, res, next) {
	console.log("Middleware-funktio" + req.method + " " + req.originalUrl);
	next();
});

router.get('/', function(req, res) {
	res.send('USERS ROOT');
});
router.get('/test', function(req, res) {
	res.send('GET-metodi ');
});
router.get('/name/:name', function(req, res) {
	res.send('GET yhdella parametrilla: ' + req.params.name);
});
router.get('/name/:firstName/:lastName', function(req, res) {
	res.send('GET kahdella parametrilla: ' + req.params.firstName + ' ' + req.params.lastName);
});
router.post('/', function(req, res) {
	console.log(req.body);
	res.send(req.body);
});

module.exports = router;





/*
router.get('/hello/:name', function(req, res) {
	res.send('Hei ' + req.params.name);
});
router.get('/person/:firstname/:lastName', function(req, res) {
	res.send('Hei ' + req.params.firstName + ' ' + req.params.lastName);
});

router.post('/posttest', function(req, res) {res.send(req.body);
});
module.exports = router;




 GET users listing. 
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;*/
