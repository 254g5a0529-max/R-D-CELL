app.post('/faculty/login', (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT faculty_id, name FROM faculty WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        res.json({
          success: true,
          faculty_id: result[0].faculty_id,
          name: result[0].name
        });
      } else {
        res.json({
          success: false,
          message: "Invalid Login"
        });
      }
    }
  );
});