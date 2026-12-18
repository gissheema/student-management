const authorize = (...roles) => {
    return (req, res, next) => {



        console.log('Allowed roles:', req.headers.role); // Log the allowed roles for debugging

        if (!roles.includes(req.headers.role)) {
            return res.status(403).json({
                message: "You don't have permission"
            });
        }

        next();
    };
};
export default authorize;