const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3001;

// اتصال به MongoDB
mongoose.connect('mongodb://mongo:27017/project_control_system', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ اتصال به MongoDB برقرار شد'))
  .catch(err => console.error('❌ خطا در اتصال به MongoDB:', err));

// Middleware
app.use(cors());
app.use(express.json());

// مسیر نمونه
app.get('/api/projects', (req, res) => {
  res.json([{ id: 1, name: "پروژه آزمایشی", client: "کارفرما", address: "تهران", progress: 40 }]);
});

app.listen(PORT, () => {
  console.log(`🚀 سرور بک‌اند روی پورت ${PORT} در حال اجراست`);
});
