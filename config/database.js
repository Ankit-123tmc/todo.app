const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL)
    //     , {
    //     useNewUrlParser:true,
    //     useUnifiedTopology: true,
    // }

    .then(() => console.log("DB ka connection is successfull"))
    .catch((error) => {
        console.log("Issue is DB Connection");
        console.error(error.message);
        //is ka matlab kya ha ???
        process.exit(1);
    });
}

module.exports = dbConnect;