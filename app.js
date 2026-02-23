require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());

// DB Connection
async function main(){
  try{
  mongoose.connect(process.env.MONGODB_URI)
  console.log("MongoDB Connected")

  }catch(err){
    console.log(err)
  }
}
main()

app.use("/api", taskRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




