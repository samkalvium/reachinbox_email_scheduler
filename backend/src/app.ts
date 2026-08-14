import express from 'express';

const app = express();

// Standard middleware
app.use(express.json());

export default app;
