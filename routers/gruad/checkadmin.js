const passport=require('passport')

exports.isAdmin=(req , res, next )=>{
    if(req.cookies.token){
        passport.authenticate('jwt',{session:false},(err,user,info)=>{
            if( err || !user){
                return res.redirect('/password')
            }
            req.user=user
            return next()
        })(req , res, next)
    }else{
        return res.redirect('/password')
    }
}