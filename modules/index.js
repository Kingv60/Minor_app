// models/index.js
const { Sequelize } = require('sequelize');

// Prefer a single DATABASE_URL (e.g., from Render Postgres "External Database URL")
const databaseUrl = process.env.DATABASE_URL;

// Optional discrete vars for local dev if not using a URL
const dbName = process.env.PGDATABASE || process.env.DB_NAME;
const dbUser = process.env.PGUSER || process.env.DB_USER;
const dbPass = process.env.PGPASSWORD || process.env.DB_PASS;
const dbHost = process.env.PGHOST || process.env.DB_HOST || 'localhost';
const dbPort = process.env.PGPORT || process.env.DB_PORT || 5432;

// SSL handling for Render / other providers
const useSsl = process.env.PGSSLMODE === 'require';

let sequelize;
if (databaseUrl) {
  sequelize = new Sequelize(databaseUrl, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: useSsl ? { ssl: { require: true, rejectUnauthorized: false } } : {}
  });
} else {
  sequelize = new Sequelize(dbName, dbUser, dbPass, {
    host: dbHost,
    port: dbPort,
    dialect: 'postgres',
    logging: false,
    dialectOptions: useSsl ? { ssl: { require: true, rejectUnauthorized: false } } : {}
  });
}

// TODO: Import models here, for example:
// const User = require('./User')(sequelize);
// const Expense = require('./Expense')(sequelize);
// const Category = require('./Category')(sequelize);
// const Budget = require('./Budget')(sequelize);

// TODO: Define associations here, for example:
// User.hasMany(Expense); Expense.belongsTo(User);
// Category.hasMany(Expense); Expense.belongsTo(Category);

module.exports = {
  sequelize,
  Sequelize,
  // Export models as needed:
  // User,
  // Expense,
  // Category,
  // Budget
};
