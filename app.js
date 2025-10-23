import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// Kết nối MongoDB
mongoose
  .connect("mongodb://localhost:27017/web503")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ Connect failed:", err));

// Khai báo Schema
const CourseSchema = new mongoose.Schema({
  name: String,
  price: Number,
  author: String,
});

// Tạo model
const Course = mongoose.model("Course", CourseSchema);


// GET: Lấy danh sách tất cả khóa học
app.get("/courses", async function (req, res) {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.json(error.message);
  }
});

// POST: Thêm mới khóa học
app.post("/courses", async function (req, res) {
  try {
    const course = await Course.create(req.body);
    res.json(course);
  } catch (error) {
    res.json(error.message);
  }
});

// GET: Lấy khóa học theo ID
app.get("/courses/:id", async function (req, res) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.json("Không tìm thấy");
    }
    res.json(course);
  } catch (error) {
    res.json(error.message);
  }
});

// PUT: Cập nhật khóa học theo ID
app.put("/courses/:id", async function (req, res) {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!course) {
      return res.json("Không tìm thấy");
    }
    res.json(course);
  } catch (error) {
    res.json(error.message);
  }
});

// DELETE: Xóa khóa học theo ID
app.delete("/courses/:id", async function (req, res) {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.json("Không tìm thấy");
    }
    res.json("Xóa thành công");
  } catch (error) {
    res.json(error.message);
  }
});

// ------------------------- SERVER -------------------------
app.listen(3000, () => {
  console.log("🚀 Server is running on port http://localhost:3000");
});
