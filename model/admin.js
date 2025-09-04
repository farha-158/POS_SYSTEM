const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const schemaAdmin = mongoose.Schema({
    email: { type: String},
    password: { type: String}
});

const Admin = mongoose.model('Admin', schemaAdmin);

exports.Admin=Admin

