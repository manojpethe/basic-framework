var express = require('express');
var router = express.Router();

const users = [{id:"1", name:"Manoj Pethe",location:"Pune"}]

/* GET users listing. */
router.get('/', function(req, res, next) {
    // Cookies that have not been signed
  console.log('Cookies: ', req.cookies)

  // Cookies that have been signed
  console.log('Signed Cookies: ', JSON.stringify(req.signedCookies))

  res.cookie('username', 'serverside username')

  res.send(users);
});

module.exports = router;
