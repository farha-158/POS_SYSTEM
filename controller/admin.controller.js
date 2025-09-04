const productModel = require('../model/product.model');
const { validationResult } = require('express-validator');

// 🧩 دوال مساعدة:
const sendSuccess = (res, data, message = "success", status = 200) => {
  res.status(status).json({ status: "success", message, data });
};

const sendError = (res, message, status = 400) => {
  res.status(status).json({ status: "fail", message });
};

exports.postAdmin = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendError(res, "Validation failed", 400);
  }

  try {
    const result = await productModel.addProduct(
      req.body.name,
      req.body.barcode,
      req.body.price
    );

    if (!result.success) {
      return sendError(res, result.message);
    }

    sendSuccess(res, { product: result.product }, "تمت إضافة المنتج بنجاح", 201);
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message || "Internal server error" });
  }
};

exports.getAllProduct = async (req, res, next) => {
  try {

    let result 
    let barcode=req.query.barcode
    if (barcode && barcode !=='all' ){
        result = await productModel.getProductByName(barcode);
    }else{
        result=await productModel.getAllProduct();
    }
    
    if (!result.success) return sendError(res, result.message);

    sendSuccess(res, { products: result.allproduct }, "تم جلب المنتجات بنجاح", 200);
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message || "Internal server error" });
  }
};

exports.postedit = async (req, res, next) => {
  try {
    const result = await productModel.editProduct(req.body.id, { price: req.body.price });
    if (!result.success) return sendError(res, result.message);

    sendSuccess(res, null, "تم تعديل المنتج بنجاح");
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message || "Internal server error" });
  }
};

exports.postdelete = async (req, res, next) => {
  try {
    const result = await productModel.deleteProduct(req.body.id);
    if (!result.success) return sendError(res, result.message);

    sendSuccess(res, null, "تم حذف المنتج بنجاح");
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message || "Internal server error" });
  }
};
