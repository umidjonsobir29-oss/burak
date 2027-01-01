// console.log("EXUCUTED!");

// import moment from 'moment';

// const currentTime = moment().format('YYYY MM DD');
// console.log(currentTime);
// const person: string = "Andy";
// const count: number = 100;

//Architectural pattern: MVC, Dependency Injection, MVP
// MVC = MODEL VIEW CONTROLLER
//Design pattern: Middleware, Decotar


// import moment from 'moment'   =>  const moment = require('moment');

import dotenv from 'dotenv';
dotenv.config();
console.log("PORT:", process.env.PORT);

console.log("MONGO_URL:", process.env.MONGO_URL);

import mongoose from 'mongoose';
import app from "./app"

mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log("MongoDB connection succeed");
        const PORT = process.env.PORT ?? 3003;
        app.listen(PORT, function () {
            console.info(`The server is running succesfully on port: ${PORT}`);
            console.info(`Admin project on http://localhost:${PORT}/admin \n`);

        });
    })
    .catch((err) => console.log("ERROR on connection MongoDB", err));