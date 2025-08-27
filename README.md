# Multi-Author Blogging Platform

A modern, production-ready blogging and news platform built with React.js, Node.js, Express.js, MongoDB, and Tailwind CSS. Features multi-author support, admin management, and Google AdSense integration.

## 🚀 Features

### Core Functionality
- **Multi-author support** with role-based access control (Author/Admin)
- **Rich text editor** for article creation with image uploads
- **Article management** with draft, pending, and published states
- **Category and tag system** for content organization
- **Advanced search** functionality with real-time suggestions
- **Responsive design** that works on all devices
- **SEO optimized** with meta tags and structured URLs

### User Management
- **JWT-based authentication** with secure sessions
- **User registration and login** with email verification
- **Password reset** functionality
- **User profile management** with avatar uploads
- **Admin dashboard** for user and content management

### Monetization
- **Google AdSense integration** with admin panel
- **Multiple ad placements** (banner, sidebar, in-content)
- **Ads.txt management** through admin interface
- **Optimized ad positioning** for maximum revenue

### Content Features
- **Article drafts and publishing workflow**
- **Featured images** and in-content image uploads
- **Reading time calculation**
- **Related articles** suggestions
- **Popular articles** tracking
- **Social media sharing** integration

## 🛠 Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Multer** - File upload handling

### Frontend
- **React.js** - Frontend framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Tailwind CSS** - Utility-first CSS framework
- **Headless UI** - Unstyled UI components
- **React Quill** - Rich text editor

## 📁 Project Structure

```
blogging-platform/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── common/     # Shared components
│   │   │   ├── admin/      # Admin-specific components
│   │   │   ├── author/     # Author-specific components
│   │   │   └── public/     # Public-facing components
│   │   ├── contexts/       # React context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service functions
│   │   ├── utils/          # Utility functions
│   │   └── main.jsx        # Application entry point
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # Express routes
│   ├── uploads/           # File uploads directory
│   ├── package.json
│   └── server.js          # Server entry point
└── README.md
```

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blogging-platform
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Environment Setup

1. **Create server environment file**
   ```bash
   cd server
   cp .env.example .env
   ```

2. **Configure the server `.env` file**
   ```env
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/blogging_platform
   # For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/blogging_platform

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
   JWT_EXPIRES_IN=7d

   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Email Configuration (for password reset)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=noreply@yourblog.com

   # Frontend URL
   CLIENT_URL=http://localhost:3000

   # File Upload Configuration
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=uploads/
   ```

### Database Setup

#### Option 1: Local MongoDB
1. **Install MongoDB locally** following the [official guide](https://docs.mongodb.com/manual/installation/)
2. **Start MongoDB service**
   ```bash
   # On macOS with Homebrew
   brew services start mongodb-community

   # On Ubuntu/Debian
   sudo systemctl start mongod

   # On Windows
   net start MongoDB
   ```

#### Option 2: MongoDB Atlas (Cloud)
1. **Create a free account** at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. **Create a new cluster** and database
3. **Get your connection string** and update `MONGODB_URI` in `.env`
4. **Whitelist your IP address** in Atlas security settings

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   The server will start on `http://localhost:5000`

2. **Start the frontend (in a new terminal)**
   ```bash
   cd client
   npm run dev
   ```
   The client will start on `http://localhost:3000`

### Initial Setup

1. **Open your browser** and navigate to `http://localhost:3000`
2. **Register a new account** - the first user will be automatically assigned admin privileges
3. **Log in** and start creating content!

## 👨‍💼 Admin Setup

### Creating the First Admin User

The first registered user automatically becomes an admin. To manually promote a user to admin:

1. **Connect to your MongoDB database**
2. **Update the user document**:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

### Admin Features

Once logged in as an admin, you can:
- **Manage users** - view, edit roles, activate/deactivate accounts
- **Review articles** - approve, edit, or reject submitted articles
- **Configure AdSense** - add AdSense scripts and manage ads.txt
- **Site settings** - update site name, description, social media links

## 💰 Google AdSense Integration

### Setting Up AdSense

1. **Apply for Google AdSense** if you haven't already
2. **Get your AdSense publisher ID** and ad unit codes
3. **Log in as admin** and navigate to Settings > AdSense
4. **Add your AdSense script** in the provided text area:
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossorigin="anonymous"></script>
   ```

### Ad Placements

The platform includes several ad placement areas:
- **Banner ads** - Below article titles
- **Sidebar ads** - In the right sidebar (desktop)
- **In-content ads** - Between paragraphs
- **Footer ads** - At the bottom of pages

### Managing ads.txt

1. **Go to Admin > Settings > AdSense**
2. **Edit the ads.txt content** directly in the interface
3. **Save changes** - the file will be automatically updated

## 🎨 Customization

### Styling

The platform uses Tailwind CSS for styling. To customize:

1. **Edit the Tailwind config** in `client/tailwind.config.js`
2. **Modify components** in `client/src/components/`
3. **Update global styles** in `client/src/index.css`

### Site Branding

1. **Log in as admin**
2. **Go to Settings**
3. **Update site name, description, logo, and social media links**
4. **Changes take effect immediately**

## 📧 Email Configuration

For password reset functionality, configure email settings:

### Gmail Setup
1. **Enable 2-factor authentication** on your Gmail account
2. **Generate an app password**:
   - Go to Google Account settings
   - Security > App passwords
   - Generate password for "Mail"
3. **Update `.env` file**:
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

### Other Email Providers
- **Outlook**: smtp-mail.outlook.com:587
- **Yahoo**: smtp.mail.yahoo.com:587
- **Custom SMTP**: Use your provider's settings

## 🚀 Production Deployment

### Environment Setup

1. **Set production environment variables**:
   ```env
   NODE_ENV=production
   MONGODB_URI=your_production_mongodb_uri
   JWT_SECRET=your_production_jwt_secret
   CLIENT_URL=https://yourdomain.com
   ```

### Build Process

1. **Build the frontend**:
   ```bash
   cd client
   npm run build
   ```

2. **The build files** will be in `client/dist/`

### Deployment Options

#### Option 1: Traditional VPS/Cloud Server
1. **Upload files** to your server
2. **Install dependencies**
3. **Set up reverse proxy** (Nginx recommended)
4. **Set up SSL certificate** (Let's Encrypt recommended)
5. **Start the application** with PM2 or similar

#### Option 2: Platform as a Service (PaaS)
- **Heroku**: Use the included Procfile
- **Railway**: Works out of the box
- **DigitalOcean App Platform**: Configure build commands
- **Vercel/Netlify**: For frontend only (separate backend deployment needed)

### Performance Optimization

- **Enable gzip compression** in your web server
- **Set up CDN** for static assets
- **Configure caching headers**
- **Monitor with tools** like New Relic or DataDog

## 🧪 Development

### Available Scripts

#### Server Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests
```

#### Client Scripts
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

### Development Workflow

1. **Create feature branches** from main
2. **Make changes** and test locally
3. **Run linting** and fix any issues
4. **Test in production build** before deploying
5. **Create pull request** for review

### Adding New Features

1. **Backend**: Add routes, controllers, and models
2. **Frontend**: Create components and pages
3. **Update documentation** as needed

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
Error: MongoNetworkError: failed to connect to server
```
**Solutions**:
- Check if MongoDB is running
- Verify connection string in `.env`
- Check firewall settings
- For Atlas: verify IP whitelist

#### Port Already in Use
```bash
Error: listen EADDRINUSE: address already in use :::5000
```
**Solutions**:
- Change port in `.env` file
- Kill process using the port: `lsof -ti:5000 | xargs kill`

#### File Upload Issues
```bash
Error: Unexpected field
```
**Solutions**:
- Check file size limits
- Verify file type restrictions
- Ensure upload directory exists and is writable

### Performance Issues

#### Slow API Responses
- **Add database indexes** for frequently queried fields
- **Implement pagination** for large datasets
- **Use Redis** for caching

#### Large Bundle Size
- **Use dynamic imports** for code splitting
- **Remove unused dependencies**
- **Optimize images** and assets

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/forgot-password` | Request password reset |
| PUT | `/api/auth/reset-password/:token` | Reset password |

### Article Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/articles` | Get user's articles |
| POST | `/api/articles` | Create new article |
| GET | `/api/articles/:id` | Get single article |
| PUT | `/api/articles/:id` | Update article |
| DELETE | `/api/articles/:id` | Delete article |

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/public/articles` | Get published articles |
| GET | `/api/public/articles/:slug` | Get article by slug |
| GET | `/api/public/search` | Search articles |
| GET | `/api/public/categories` | Get all categories |

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and add tests if applicable
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. **Open a Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. **Check the troubleshooting section** above
2. **Search existing issues** in the repository
3. **Create a new issue** with detailed information
4. **Provide logs and error messages** when possible

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Express.js** for the robust backend framework
- **MongoDB** for the flexible database
- **Tailwind CSS** for the utility-first CSS framework
- **Open source community** for all the wonderful packages used

---

**Happy Blogging! 🎉**

For more information, visit our [documentation](https://your-docs-link.com) or [live demo](https://your-demo-link.com).