const express = require('express');
const cors = require('cors');
const cookieParser = require("cookie-parser");
const app = express();

// ✅ CORS MUST BE FIRST
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(cookieParser());
// ✅ HANDLE PREFLIGHT REQUESTS
app.options('*', cors());

// ✅ BODY PARSER
app.use(express.json());

// ✅ ROUTES
const authRoutes = require('./routes/auth.routes');
const policyRoutes = require('./routes/policy.routes');

app.use('/auth', authRoutes);
app.use('/policy', policyRoutes);

module.exports = app;
