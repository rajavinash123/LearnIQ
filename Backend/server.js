require("dotenv").config();


const connetdDB = require("./config/db");

const app=require("./app")
const port = process.env.PORT || 3000;


// Database
connetdDB();
app.get("/", (req, res) => {
    res.send("🚀 Server started successfully for LearnIQ 🎓🤖");
});
// Server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});