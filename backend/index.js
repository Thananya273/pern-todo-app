import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todos.js";
const app = express();

// app.get("/", (req, res) => {  (/ = home page, req = request and res = respone)
//    res.send("hello world!"); (when visit send hello world!)
// });

app.use(cors());
app.use(express.json()); // get data inside req.body

app.use("/todos", todoRoutes); // any req with /todos will be handle by todoRoutes

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});
