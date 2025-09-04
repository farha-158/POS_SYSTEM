const mongoose = require('mongoose');
const { Types } = mongoose;

const productSchema = new mongoose.Schema({
    name: { type: String},
    barcode: { type: Number },
    price: { type: Number }
});

productSchema.index({ barcode: 1 });

const Product = mongoose.model('Product', productSchema);

exports.addProduct = async (name, barcode, price) => {
    try {
        const existingProduct = await Product.findOne({ barcode }).lean();

        if (existingProduct) {
            return { success: false, message: 'هذا البركود موجود بالفعل في الداتا بيز' };
        }

        const newProduct = new Product({ name, barcode, price });
        const savedProduct = await newProduct.save();

        return { success: true, product: savedProduct };
    } catch (err) {
        throw new Error(`فشل في إضافة المنتج: ${err.message}`);
    }
};

exports.editProduct = async (id, updatedData) => {
    try {
        if (!Types.ObjectId.isValid(id)) {
            return { success: false, message: 'ID غير صالح' };
        }

        const editResult = await Product.updateOne({ _id: id }, { $set: updatedData });

        return { success: true, editResult };
    } catch (err) {
        throw new Error(`فشل في تعديل المنتج: ${err.message}`);
    }
};

exports.deleteProduct = async (id) => {
    try {
        if (!Types.ObjectId.isValid(id)) {
            return { success: false, message: 'ID غير صالح' };
        }

        const deleteResult = await Product.deleteOne({ _id: id });

        return { success: true, deleteResult };
    } catch (err) {
        throw new Error(`فشل في حذف المنتج: ${err.message}`);
    }
};

exports.search_product = async (barcode) => {
    try {
        const product = await Product.findOne({ barcode }).lean();

        if (!product) {
            return { success: false, message: "المنتج غير موجود" };
        }

        return { success: true, product };
    } catch (err) {
        return { success: false, message: `فشل في العثور على المنتج: ${err.message}` };
    }
};

exports.getAllProduct = async () => {
    try {
        const allproduct = await Product.find().lean();
        return { success: true, allproduct };
    } catch (err) {
        return { success: false, message: `فشل في جلب المنتجات: ${err.message}` };
    }
};

exports.getProductByName = async (barcode) => {
    try {
        const allproduct = await Product.find({barcode}).lean();
        return { success: true, allproduct };
    } catch (err) {
        return { success: false, message: `فشل في جلب المنتجات: ${err.message}` };
    }
};
