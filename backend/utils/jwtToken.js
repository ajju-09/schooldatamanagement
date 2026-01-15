import jwt from 'jsonwebtoken'
const assignJwtToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '1d'})
}

export default assignJwtToken;