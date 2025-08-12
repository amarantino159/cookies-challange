const express = require('express');
const app = express();
const port = 8080;


var cookieParser = require('cookie-parser')


app.use(cookieParser())

app.get('/hello', (req, res) =>{

  res.send(`Welcome ${req.cookies.loginName}!`)})

app.post('/login', (req, res) => {
  res.cookie('loginName', { name: `${req}`}, opts);

})

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))