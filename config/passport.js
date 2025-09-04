const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const Admin = require('../model/admin').Admin;
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

// ✅ الدالة اللي بتطلع التوكن من الكوكي
const cookieExtractor = function(req) {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies.token;
    }
    return token;
};

// ✅ إعدادات الاستراتيجية
const opts = {
    jwtFromRequest: cookieExtractor,
    secretOrKey: process.env.JWT_SECRET
};

// ✅ تعريف الاستراتيجية
passport.use(new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
        const admin = await Admin.findById(jwt_payload.isAdmin);
        if (admin) {
            return done(null, admin);
        } else {
            return done(null, false);
        }
    } catch (err) {
        return done(err, false);
    }
}));

module.exports = passport;
