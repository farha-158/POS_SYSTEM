const router=require('express').Router()
const check=require('express-validator').check
const admincontroller=require('../controller/admin.controller')
const checkadmin=require('./gruad/checkadmin')
const invoicecontroller=require('../controller/invoice')
router.get('/admin',checkadmin.isAdmin,(req , res ,next)=>{
    res.render('admin')
}
    
)
router.post('/admin',checkadmin.isAdmin,
    admincontroller.getAllProduct
)

router.get('/admin/invoices',checkadmin.isAdmin,(req , res ,next)=>{
    res.render('show-invoice')
})

router.post('/admin/invoices',checkadmin.isAdmin,
    invoicecontroller.getAllInvoice
)


router.get('/admin/add-product',checkadmin.isAdmin,(req,res,next)=>{
    res.render('add-product')
})

router.post('/admin/add-product',
    check('name').notEmpty().withMessage('name require'),
    check('barcode').isNumeric().withMessage('Barcode must be a number').notEmpty().withMessage('Barcode require'),
    check('price').notEmpty().withMessage('price require'),
    admincontroller.postAdmin
)

router.post('/admin/save',admincontroller.postedit)

router.post('/admin/delete',admincontroller.postdelete)

module.exports=router