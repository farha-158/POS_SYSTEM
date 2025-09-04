const invoisemodel=require('../model/invoice')

exports.postinvoice=async(req , res , next)=>{
    try{
        const items=req.body.items
        const date=new Date()
        const invoice= await invoisemodel.addinvoice(items,req.body.invoiceTotal,date)

        res.status(200).json({
            status: "success",
            data: {
                invoice: invoice
            }
        });

    }catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message || "Internal server error"
        });
    }
}

exports.getAllInvoice=async(req, res, next)=>{
    try{
        let result
        let date=req.query.date
        if (date && date !=='all' ){
            result = await invoisemodel.getInvoiceByData(date);
        }else{
            result=await invoisemodel.getAllInvoice()
        }

        
        if (!result.success) {
            return res.status(400).json({
                status: "fail",
                message: result.message
                });
            }
        
            res.status(201).json({
                status: "success",
                data: {
                    products: result.invoice
                }
            });

    }catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message || "Internal server error"
        });
    }
}


