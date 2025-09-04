const Admin=require('../admin').Admin

async function registerAdmin (){
    try {
        const emailadmin = process.env.EMAIL;
        const plainPassword = process.env.PASSWORD;
        if (!plainPassword) {
            throw new Error("No PASSWORD found in environment variables.");
        }

        // 🔍 تحقق هل موجود
        const existingAdmin = await Admin.findOne({ email: emailadmin });
        if (existingAdmin) {
            return { success: true, admin: existingAdmin };
        }

        // ✅ سجل الأدمن أول مرة بس
        const hashedPassword = await bcrypt.hash(plainPassword, 10);
        const newAdmin = new Admin({ email: emailadmin, password: hashedPassword });
        const savedAdmin = await newAdmin.save();

        return { success: true, admin: savedAdmin };
    } catch (err) {
        throw new Error(`Failed to register admin: ${err.message}`);
    }
};

module.exports=registerAdmin
