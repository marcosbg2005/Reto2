var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Cines LaKpital' });
});

/* GET register page. */
router.get('/register', function(req, res, next) {
  res.render('register', { title: 'Registro' });
});

/* POST register. */
router.post('/register', function(req, res, next) {
  res.redirect('/iniciado');
});

/* GET login page. */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Inicio de Sesión' });
});

/* POST login. */
router.post('/login', function(req, res, next) {
  res.redirect('/iniciado');
});

/* GET iniciado page. */
router.get('/iniciado', function(req, res, next) {
  res.render('iniciado', { title: 'Cines LaKpital - Hola Juan' });
});

/* GET support page. */
router.get('/support', function(req, res, next) {
  res.render('support', { title: 'Soporte' });
});

/* POST support. */
router.post('/support', function(req, res, next) {
  res.redirect('/iniciado');
});

module.exports = router;