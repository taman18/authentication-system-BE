const express = require("express");
const app = express();
require("dotenv").config();
const errorHandler = require("./middlewares/error.middleware");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cors = require("cors");
const connectDB = require("./config/connectDB");
const adminRouter = require("./routes/admin/profile.router");
const createAdminIfNotExists = require("./seed/createAdmin");
const { authorizeAdmin } = require("./middlewares/checkAdmin.middleware");
const { fetchTokens } = require("./middlewares/fetchTokens.middleware");
const {
  authenticateUser,
} = require("./middlewares/authenticateUser.middleware");
const authRouter = require("./routes/user/auth.route");
const logger = require("./logger/logger");

const PORT = process.env.PORT ?? 8000;

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

connectDB();
createAdminIfNotExists();

app.use("/api/v1/auth", authRouter);
// app.use("/api/v1/users", fetchTokens, authenticateUser, userRouter)
app.use(
  "/api/v1/admin",
  fetchTokens,
  authorizeAdmin,
  authenticateUser,
  adminRouter,
);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server running on PORT ${PORT}`)
});
