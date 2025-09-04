const router=require('express').Router()
const check=require('express-validator').check
const passwordcontroller=require('../controller/password')

router.get('/password',(req,res,next)=>{
    res.render('password')
})

router.post('/password',
    check('email').notEmpty().withMessage('email require'),
    check('password').notEmpty().withMessage('password require'),

    passwordcontroller.postpassword
)

module.exports=router