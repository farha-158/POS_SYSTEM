const productModel = require('../model/product.model');

// 🔍 البحث عن منتج بواسطة الباركود
exports.postCashier = async (req, res, next) => {
    try {
        const barcode = req.body.barcodesearch;

        const result = await productModel.search_product(barcode);

        if (!result.success || !result.product) {
            return res.status(404).json({
                status: "fail",
                message:result.message
            });
        }

        res.status(200).json({
            status: "success",
            data: {
                product: result.product
            }
        });

    } catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message || "خطأ في الخادم الداخلي"
        });
    }
};
