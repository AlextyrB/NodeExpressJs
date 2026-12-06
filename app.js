var express = require('express');
var path = require('path');
var hbs = require('hbs');

var celularesRouter = require('./routes/celulares');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views/partials'));

app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function (req, res) {
  res.redirect('/celulares');
});

app.use('/celulares', celularesRouter);

var puerto = process.env.PORT || 3000;

app.listen(puerto, function () {
  console.log('Servidor en http://localhost:' + puerto);
});