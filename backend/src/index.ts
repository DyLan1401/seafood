import "dotenv/config"
import { createApp } from "./app.js"


const app = createApp();


//lắng nghe PORT
const PORT: number = Number(process.env.PORT) || 5000;
app.listen(PORT, () => console.log("API running on port " + PORT));
