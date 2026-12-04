const jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {
    try {
        // Cookie se token nikalo
        const token = req.cookies?.token;

        // Token nahi mila
        if (!token) {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

        // JWT verify karo
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // User information request mein store karo
        req.user = {
            id: decoded.id,
            role: decoded.role,
        };

        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error);

        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
}

module.exports = authMiddleware;