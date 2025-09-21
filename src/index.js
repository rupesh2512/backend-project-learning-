import dotenv from "dotenv";
import app from "./app.js";
import connectDb from "./db/index.js";

dotenv.config({
    path: "./.env",
});

const port = process.env.PORT || 3000;

connectDb()
  .then(()=>{
    app.listen(port, () => {
      console.log(`🔊👂listening on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("❌found error in connecting db",err);
    process.exit(1);
});



