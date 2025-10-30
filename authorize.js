const authorize = (req, res, next) => {
  const { user } = req.query;

  if (user === 'elvis') {
    req.user = { name: 'elvis', id: 2 };
    console.log(req.user);
    next();
  } else {
    res.status(401).send('Unauthorized');
  }
};

module.exports = { authorize };
