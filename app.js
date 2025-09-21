const express = require('express');
const bodyParser = require('express').json;

const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

// IMPORTANT: make sure this path matches your folder name (likely "./models")
const { sequelize } = require('./models');

const app = express();

// Body parser middleware
app.use(bodyParser());

// Logging middleware - logs every incoming request
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.path}`);
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
// Alias: handle singular form as well (kept as-is)
app.use('/api/expenses', expenseRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/budgets', budgetRoutes);

// 404 handler - must come after all routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler middleware - last
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

// Sync database and start server
sequelize.sync({ force: false })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => console.error('Failed syncing database:', err));
