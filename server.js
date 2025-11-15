require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/config/db');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log(' Database connected and synced');

    app.listen(PORT, () => {
      console.log(` Server started on port ${PORT}`);
      console.log(` Swagger UI: http://localhost:${PORT}/api/docs`);
    });
  } catch (err) {
    console.error('❌ Failed to start server', err);
    process.exit(1);
  }
}

start();
