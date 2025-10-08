class Controller {
    async fetchData(req, res) {
        // Logic to fetch data from the database
        res.send("Data fetched successfully");
    }

    async postData(req, res) {
        // Logic to post data to the database
        res.send("Data posted successfully");
    }
}

// Export in CommonJS style
module.exports = new Controller();
