const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
    try {
        // console.log("Cookies received:", req.cookies.token);
        const token = req.cookies.token; // Correct way to access cookies with cookie-parser

        if (!token) {
            return res.status(401).send("No token provided");
        }

        const verifyUser = await jwt.verify(token, process.env.SECRET_KEY);
        req.user = verifyUser; // Optional: attach verified user data to request
        // console.log(verifyUser)
        next();
    } catch (err) {
        console.log(err);
        res.status(401).send("Unauthorized access");
    }
};

module.exports = auth;
