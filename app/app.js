const express = require('express');
const morgan = require('morgan');

const { globalErrHandler, notFoundErr } = require('../middlewares/globalErrHandler');

// const logger = require('./utils/logger');
const app = express();

// Example usage in middleware
app.use((req, res, next) => {
//   logger.info(`Incoming request: ${req.method} ${req.url}`);
  next();
});

const productRouter = require('../routes/product.routes');
const toolsRouter = require('../routes/tools.routes');
const invoiceRouter = require('../routes/invoice.routes');
const cartRouter = require('../routes/cart.routes');

const cors = require('cors');

// Middlewares

//CORS
const allowedOrigins = [
  'https://webshop.orangedental.de',
  'http://localhost:3031',
  'http://localhost:3000'
];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like Postman, curl, or server-to-server)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(morgan('dev'));
app.use(express.raw({limit:'100mb'}));
app.use(express.json({limit:'100mb'}));

// ** Routes

app.get('/', (req, res) => {
    res.send('Welcome to Orange Dental App server.');
});

app.use('/api/product/', productRouter);
app.use('/api/tools/', toolsRouter);
app.use('/api/invoices/', invoiceRouter);
app.use('/api/cart/', cartRouter);


//Error middlewares
app.use(notFoundErr);
app.use(globalErrHandler);

module.exports = app;
