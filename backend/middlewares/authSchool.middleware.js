import jwt from 'jsonwebtoken'

const authJwt = async (req, res, next) => {

    let token;

    const authHeader = req.headers.Authorization || req.headers.authorization;

    if(authHeader && authHeader.startsWith('Bearer')){
        token = authHeader.split(' ')[1];
    }
    
    if(!token){
        return res.status(400).json({ message: 'Token in not present'});
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.school = decode;
        next();

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: 'ERROR MESSAGE FROM AUTH MIDDLEWARE'})
    }
}

export default authJwt;