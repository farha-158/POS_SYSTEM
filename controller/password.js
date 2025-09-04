const adminmodel = require('../model/admin');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const { validationResult } = require('express-validator');

exports.postpassword = async (req, res, next) => {
    // التحقق من الفاليديشن
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: "fail",
            message: "فشل التحقق من البيانات المدخلة",
            errors: errors.array()
        });
    }

    try {
        const { email, password } = req.body;

        // البحث عن الأدمن في قاعدة البيانات
        const searchadmin = await adminmodel.Admin.findOne({ email });

        if (!searchadmin) {
            return res.status(401).json({
                status: "fail",
                message: 'البريد الإلكتروني غير موجود'
            });
        }

        // التحقق من تطابق الباسورد
        const checkpassword = await bcrypt.compare(password, searchadmin.password);
        if (!checkpassword) {
            return res.status(401).json({
                status: "fail",
                message: 'كلمة المرور غير صحيحة'
            });
        }

        // إنشاء JWT Token
        const token = jwt.sign(
            { isAdmin: searchadmin._id },
            process.env.JWT_SECRET,
            { expiresIn: '3m' }
        );

        // حفظ التوكن في كوكي
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 3 * 60 * 1000 // 3 دقائق
        });

        // الرد بحالة نجاح
        res.status(200).json({
            status: "success",
            data: {
                message: 'تم تسجيل الدخول بنجاح',
                adminId: searchadmin._id,
                email: searchadmin.email
            }
        });

    } catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message || "حدث خطأ في الخادم الداخلي"
        });
    }
};
