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