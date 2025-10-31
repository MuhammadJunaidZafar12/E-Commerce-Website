import JWT from "jsonwebtoken";

// check the user is valide or not 
export const auth = (req, res, next) => {
    const token = req.header("x-auth-token");
    if (!token) return res.status(401).send("Access denied. No token provided.");

    try {
        const secretKey = process.env.JWT_SECRET_KEY;
        const user = JWT.verify(token, secretKey);

        req.user = user;
        next();
    } catch (ex) {
        res.status(401).send("Access denied. Invalid auth Token.");
    }
}

export const isUser = (req, res, next) => {
    auth(req, res, () => {
        // Add your user check logic here, for example:
        if (req.user._id === req.params.id || req.user.isAdmin) {
            next();
        } else {
            res.status(403).send("Access denied, not authorized.");
        }
    });
};

export const isAdmin = (req, res, next) => {
    auth(req, res, () => {
        // Add your admin check logic here, for example:
        if (req.user && req.user.isAdmin) {
            next();
        } else {
            res.status(403).send("Access denied. Admins only.");
        }
    });
}

// export default { auth, isAdmin }