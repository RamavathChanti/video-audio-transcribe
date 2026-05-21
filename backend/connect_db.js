const mongoose = require('./utils/mock_mongoose');

const CONNECTDATABASE = async () => {
    try {
        await mongoose.connect();
        console.log(`Database is connected successfully! (Local Mock Active)`);
        console.log(`Root url to access: http://localhost:${process.env.PORT || 5000}`);
    } 
    catch (error) {
        console.log(`Database is not connected! ${error}`);
    }
}

module.exports = CONNECTDATABASE;