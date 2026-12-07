import { Router } from "express";
import pool from "../db.js"

const router = Router();

// create new todo
router.post("/", async(req, res)=>{ 
    // use "async" because creating can be slow and we don't want to block the whole server while wait for the database to response
    // async make the server running at the same time in parallel
    // req = come from client/user
    // res = what the server response
    try{
        const {description, completed} = req.body;
        if (!description) {
            return res.status(400).json({error: "Description is required"});
        }
        const newTodo = await pool.query( // use pool.query to talk to a database
            "INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *", //VALUE ($1, $2) for security
            [description, completed || false]);
        res.json(newTodo.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// get all todos
router.get("/", async (req, res) => {
    try{
        const allTodos = await pool.query("select * from todo");
        res.json(allTodos.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// update a todo
router.put("/:id", async (req, res) => {
    try{
        const { id } = req.params; // get id /
        const {description, completed} = req.body;
        if (!description) {
            return res.status(400).json({error: "Description is required"});
        }
        const updateTodos = await pool.query(
            "update todo set description = $1, completed = $2 where todo_id = $3 returning *",
            [description, completed || false, id]);
        if (updateTodos.rows.length === 0) {
            return res.status(404).json({error: "Todo not found"});
        }
        res.json({
            message: "Todo was updated!",
            todo: updateTodos.rows[0],
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// delete a todo
router.delete("/:id", async (req, res) => {
    try{
        const { id } = req.params; // get id /
        const deleteTodo = await pool.query("delete from todo where todo_id = $1 returning *", [id]);
        if (deleteTodo.rows.length === 0){
            return res.status(404).json({error: "Todo not found"});
        }
        await pool.query(
            "delete from todo where todo_id = $1", [id]);
        res.json("Todo was deleted!");
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

export default router;