const router=require('express').Router()
const cashercontroller=require('../controller/casher')
const invoiceController=require('../controller/invoice')

router.get('/',(req,res,next)=>{
    res.render('casher')
})

router.post('/',cashercontroller.postCashier)

router.post("/save-invoice", invoiceController.postinvoice);


module.exports=router