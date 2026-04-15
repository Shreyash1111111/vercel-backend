
//External Module
const express = require('express');
const todoItemsRouter = express.Router();      //const app = express(); iske jagah pe aab  ye hai userRouter

//Local module
const todoItemsController= require("../controllers/todoItemsController");

todoItemsRouter.get("/",todoItemsController.getTodoItems);
todoItemsRouter.post('/',todoItemsController.createTodoItem);
todoItemsRouter.delete('/:id',todoItemsController.deleteTodoItem);
todoItemsRouter.put('/:id/completed',todoItemsController.markCompleted);




module.exports = todoItemsRouter;
