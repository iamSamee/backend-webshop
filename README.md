# Orange Dental Backend API

A Node.js backend API for the Orange Dental webshop, built with Express.js and MongoDB.

## Features

- Product management (CRUD operations)
- Shopping cart functionality
- Invoice generation
- Tools management
- File uploads to AWS S3
- Email notifications
- Authentication with JWT
- CORS support
- Logging with Winston

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: AWS S3
- **Email**: Nodemailer
- **Logging**: Winston with daily rotation
- **Password Hashing**: bcryptjs

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd orange-dental-be
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add the following environment variables:
   ```env
   PORT=3003
   MONGO_URL=mongodb://localhost:27017/orange-dental
   JWT_SECRET=your-jwt-secret
   AWS_ACCESS_KEY_ID=your-aws-access-key
   AWS_SECRET_ACCESS_KEY=your-aws-secret-key
   AWS_REGION=your-aws-region
   S3_BUCKET_NAME=your-s3-bucket-name
   EMAIL_USER=your-email@example.com
   EMAIL_PASS=your-email-password
   ```

4. Start the development server:
   ```bash
   npm run server
   ```

The server will start on port 3003 (or the port specified in your `.env` file).

## Available Scripts

- `npm run server` - Start the server with nodemon (development)
- `npm run start:dev` - Start the server with nodemon (development)
- `npm run start:pm2` - Start the server with PM2 (production)
- `npm run format:check` - Check code formatting with Prettier
- `npm run format:write` - Format code with Prettier

## API Endpoints

### Products
- `POST /api/products/create` - Create a new product
- `PUT /api/products/update` - Update a product
- `GET /api/products/get-all` - Get all products
- `GET /api/products/get/:productId` - Get product details
- `POST /api/products/get-product-tools` - Get product tools

### Tools
- (Add tool endpoints based on tools.routes.js)

### Cart
- (Add cart endpoints based on cart.routes.js)

### Invoices
- (Add invoice endpoints based on invoice.routes.js)

## Project Structure

```
├── app/
│   └── app.js                 # Main Express app
├── config/
│   ├── dbConnect.js           # Database connection
│   └── mail.js                # Email configuration
├── controller/
│   ├── cart.controller.js
│   ├── invoice.controller.js
│   ├── product.controller.js
│   └── tools.controller.js
├── middlewares/
│   ├── globalErrHandler.js    # Global error handler
│   └── uploadHnadler.js       # File upload handler
├── model/
│   ├── Cart.js
│   ├── Invoices.js
│   ├── Products.js
│   └── Tools.js
├── routes/
│   ├── cart.routes.js
│   ├── invoice.routes.js
│   ├── product.routes.js
│   └── tools.routes.js
├── utils/
│   ├── emailTemplate.js
│   ├── formatPrice.js
│   ├── S3.js                  # AWS S3 utilities
│   ├── taxCalculator.js
│   └── uniqueKeyGenerator.js
├── tmp/
├── uploads/
├── server.js                  # Server entry point
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run format:write` to format code
5. Commit your changes
6. Push to the branch
7. Create a Pull Request

## License

This project is licensed under the ISC License.
