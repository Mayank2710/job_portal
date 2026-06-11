require("dotenv").config();

const path = require("path");

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");

const errorHandler = require("./middleware/errorHandler");

const app = express();

/*
|--------------------------------------------------------------------------
| Database Connection
|--------------------------------------------------------------------------
*/

connectDB();

/*
|--------------------------------------------------------------------------
| Global Middleware
|--------------------------------------------------------------------------
*/

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true
  })
);

app.use(morgan("dev"));

/*
|--------------------------------------------------------------------------
| Static Files
|--------------------------------------------------------------------------
*/

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "../uploads")
  )
);

/*
|--------------------------------------------------------------------------
| Root Route
|--------------------------------------------------------------------------
*/

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome To Job Portal API",
    version: "1.0.0"
  });
});

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

app.use(
  "/api/health",
  require("./routes/healthRoutes")
);

app.use(
  "/api/auth",
  require(
    "./modules/auth/routes/authRoutes"
  )
);

app.use(
  "/api/profile",
  require(
    "./modules/profile/routes/profileRoutes"
  )
);

app.use(
  "/api/companies",
  require(
    "./modules/company/routes/companyRoutes"
  )
);

app.use(
  "/api/jobs",
  require(
    "./modules/job/routes/jobRoutes"
  )
);

app.use(
  "/api/applications",
  require(
    "./modules/application/routes/applicationRoutes"
  )
);

/*
|--------------------------------------------------------------------------
| 404 Handler
|--------------------------------------------------------------------------
*/

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

/*
|--------------------------------------------------------------------------
| Error Handler
|--------------------------------------------------------------------------
*/

app.use(errorHandler);

/*
|--------------------------------------------------------------------------
| Server Start
|--------------------------------------------------------------------------
*/

const PORT =
  process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});