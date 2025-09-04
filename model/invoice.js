const mongoose=require('mongoose')

const invoiceshema=mongoose.Schema({
    items:[{
        name : String,
        price: Number,
        amount:Number,
        total_price:Number
        }
    ],
    totalInvoice:Number,
    createdAt: {
        type: Date,
        default: Date.now,
    }
})

const Invoice=mongoose.model('invoice',invoiceshema)
async function deleteOldInvoices() {
  try {
    const result = await Invoice.deleteMany({
      createdAt: { $lt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3) } // أقدم من 3 أيام
    });
  } catch (err) {
    console.error("فشل حذف الفواتير القديمة:", err.message);
  }
}
deleteOldInvoices()

exports.addinvoice=async(items,totalInvoice,createdAt)=>{
    try{
        const newinvoice=new Invoice({items,totalInvoice,createdAt})
        const saveinvoice=await newinvoice.save()
        return { success: true, invoice: saveinvoice };

    } catch (err) {
        throw new Error(`Failed to add invoice : ${err.message}`);
    }

}

exports.getAllInvoice=async()=>{
    try{

        const invoice=await Invoice.find().sort({ createdAt: 1 })
        return { success: true, invoice };


    }catch (err) {
        throw new Error(`Failed to add invoice : ${err.message}`);
    }
}

exports.getInvoiceByData=async(date)=>{
    try{
        const startOfDay = new Date(date);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999); // نهاية اليوم

        const invoice = await Invoice.find({
            createdAt: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        }).sort({ createdAt: 1 });
        return { success: true, invoice };

    }catch (err) {
        throw new Error(`Failed to find invoice in this date : ${err.message}`);
    }
}