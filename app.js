const express = require('express')
const path = require("path");
const mongoose = require('mongoose');
const cors = require('cors')

const app = express();

const rootDir = require('./utils/pathUtility');
const errorControllers = require("./controllers/err");
const todoItemsRouter = require('./routes/todoItemsRouter');

// app.use(express.static(path.join(rootDir, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(cors())
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", "views");

app.use("/api/todo", todoItemsRouter);
app.use(errorControllers.pagenNotFound);

const DB_PATH = "mongodb://127.0.0.1:27017/todo";
const PORT = 3000;
mongoose.connect(DB_PATH).then(() => {
  app.listen(PORT, () => {
    console.log(`This server is runing on http://localhost:${PORT}`);
  });  
}).catch(err => {
    console.log(`Error while connecting to mongo`,err)
})
