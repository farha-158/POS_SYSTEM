// app.js
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const passport = require('./config/passport');

require('dotenv').config({ path: path.join(__dirname, './.env') });

const adminrouter = require('./routers/admin.route');
const passwordrouter = require('./routers/password');
const casherroute = require('./routers/casher');
const registerAdmin = require('./model/utils/initAdmin')

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.URL)
    .then(async () => {
        console.log('Connected to database successfully');
        await registerAdmin(); // ✅ سجل الأدمن عند التشغيل
    })
    .catch((err) => console.error(`Database connection error: ${err}`));

// Middleware
app.use(passport.initialize());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Static & Views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));

// Routes
app.use(adminrouter);
app.use(passwordrouter);
app.use(casherroute);


app.listen(process.env.PORT,()=>{
    console.log('server work')
})
