const express = require("express");
const router = express.Router();
const useroperation = require("../useroperation/useroperation");

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    // console.log(typeof email, typeof atob(password));
    const result = await useroperation.loginuser(email, password);
    res.cookie("token", result, {
      httpOnly: true,
      secure: false, // true in production with HTTPS
      sameSite: "Lax", // or "None" if needed for cross-site
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.status(200).send(result);
  } catch (error) {
    console.log("/login", error);
    res.status(500).send("internal server error");
  }
});

router.post("/signup", async (req, res) => {
  try {
    const { username, email, password, userid } = req.body;
    const result = await useroperation.createuser(
      username,
      email,
      atob(password),
      userid
    );
    res.send(result);
  } catch (error) {
    console.log("/signup", error);
    res.status(500).send("internal server error");
  }
});

module.exports = router;
