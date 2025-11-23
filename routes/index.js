var express = require('express');
var router = express.Router();

/* GET home page. (Inicio) */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Cines LaKpital' });
});

/* GET login page. (Formulario Inicio Sesión) */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Inicio de Sesión' });
});

/* POST login. (Al pulsar NEXT redirige a iniciado) */
router.post('/login', function(req, res, next) {
  res.redirect('/iniciado');
});

/* GET iniciado page. (Usuario logueado) */
router.get('/iniciado', function(req, res, next) {
  res.render('iniciado', { title: 'Cines LaKpital - Hola Juan' });
});

/* GET support page. (Soporte) */
router.get('/support', function(req, res, next) {
  res.render('support', { title: 'Soporte' });
});

/* POST support. (Al enviar mensaje vuelve a iniciado) */
router.post('/support', function(req, res, next) {
  res.redirect('/iniciado');
});

module.exports = router;