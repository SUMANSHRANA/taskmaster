const Task = require("../models/Task");

const getTasks = async (req, res, next) => {
  try {

    let query = { user: req.user._id };

    if (req.query.status && req.query.status !== "all") {
      query.status = req.query.status;
    }

    if (req.query.priority && req.query.priority !== "all") {
      query.priority = req.query.priority;
    }

    if (req.query.search) {
      query.$or = [
        { title: { $regex: req.query.search, $options: "i" } },
        { description: { $regex: req.query.search, $options: "i" } }
      ];
    }

    if (req.query.tags) {
      query.tags = { $in: req.query.tags.split(",") };
    }

    let sortBy = {};
    if (req.query.sort === "oldest") {
      sortBy = { createdAt: 1 };
    } else if (req.query.sort === "priority") {
      sortBy = { priority: -1 };
    } else {
      sortBy = { createdAt: -1 };
    }

    const tasks = await Task.find(query).sort(sortBy);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to access this task");
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      tags: tags || [],
      user: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to update this task");
    }

    task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to delete this task");
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

const getTaskStats = async (req, res, next) => {
  try {

    const total = await Task.countDocuments({ user: req.user._id });
    const todo = await Task.countDocuments({ user: req.user._id, status: "todo" });
    const inProgress = await Task.countDocuments({ user: req.user._id, status: "in-progress" });
    const completed = await Task.countDocuments({ user: req.user._id, status: "completed" });

    res.status(200).json({
      success: true,
      data: { total, todo, inProgress, completed }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask, getTaskStats };
