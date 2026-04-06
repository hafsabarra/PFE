# CoopManager - Cooperative Management System

A full-stack web application for managing cooperative operations including members, finances, stock, users, and more.

## Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Members Management**: Add, edit, delete, and search cooperative members
- **Finance Tracking**: Track income and expenses with detailed reports
- **Stock Management**: Monitor inventory levels with alerts for low stock
- **User Management**: Manage system users and their roles
- **Reports**: Generate comprehensive reports and statistics
- **Notifications**: Real-time notifications system
- **Profile Management**: User profile customization
- **Settings**: System-wide configuration options
- **Security**: Account security settings and session management
- **AI Assistant**: Built-in AI chatbot for user assistance
- **Multi-language Support**: French and English language options
- **Dark/Light Theme**: Toggle between dark and light modes

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with CSS variables for theming
- **JavaScript** - Client-side logic
- **Fetch API** - Backend communication

## Project Structure

```
PROJET PFE/
├── backend/
│   ├── server.js          # Main server file with all routes
│   ├── package.json       # Backend dependencies
│   ├── .env              # Environment variables
│   └── package-lock.json # Dependency lock file
├── frontend/
│   ├── 1.html            # Login page
│   ├── register.html     # Registration page
│   ├── 2.html            # Dashboard
│   ├── 3.html            # Members management
│   ├── 4.html            # Finance management
│   ├── 5.html            # Stock management
│   ├── 6.html            # Reports
│   ├── 7.html            # Users management
│   ├── profile.html      # User profile
│   ├── settings.html     # System settings
│   ├── security.html     # Security settings
│   ├── NOTIFICATIONS.HTML # Notifications page
│   ├── ai.js             # AI assistant widget
│   └── theme.js          # Theme management
└── README.md             # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/coopmanager
JWT_SECRET=your-secret-key-here
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

The frontend is served automatically by the backend server. Simply open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get single member
- `POST /api/members` - Create new member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Contributions
- `GET /api/contributions` - Get all contributions
- `POST /api/contributions` - Create new contribution

### Finance
- `GET /api/finance` - Get all transactions (with filters)
- `POST /api/finance` - Create new transaction
- `DELETE /api/finance/:id` - Delete transaction

### Stock
- `GET /api/stock` - Get all stock items
- `POST /api/stock` - Create new stock item
- `PUT /api/stock/:id` - Update stock item
- `DELETE /api/stock/:id` - Delete stock item

### Users
- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `PUT /api/notifications/read-all` - Mark all notifications as read

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Settings
- `GET /api/settings` - Get system settings
- `PUT /api/settings` - Update system settings

### Reports
- `GET /api/reports/summary` - Get dashboard summary statistics

## Usage

1. **Register**: Create a new account at `/register.html`
2. **Login**: Sign in with your credentials at `/1.html`
3. **Dashboard**: View overview statistics at `/2.html`
4. **Members**: Manage cooperative members at `/3.html`
5. **Finance**: Track income and expenses at `/4.html`
6. **Stock**: Monitor inventory at `/5.html`
7. **Reports**: Generate reports at `/6.html`
8. **Users**: Manage system users at `/7.html`
9. **Profile**: Update your profile at `/profile.html`
10. **Settings**: Configure system at `/settings.html`
11. **Security**: Manage security settings at `/security.html`
12. **Notifications**: View notifications at `/NOTIFICATIONS.HTML`

## Features in Detail

### Authentication
- Secure password hashing with bcrypt
- JWT token-based authentication
- Token expiration (7 days)
- Protected routes with middleware

### Members Management
- Unique member ID generation
- CIN (National ID) tracking
- Contact information management
- Status tracking (active/inactive)
- Contribution history

### Finance Management
- Income and expense tracking
- Category-based organization
- Date range filtering
- Balance calculations
- Transaction history

### Stock Management
- Inventory tracking
- Low stock alerts
- Quantity management
- Unit conversion (kg, litre, piece)
- Price tracking

### Reports
- Member statistics
- Financial summaries
- Stock overview
- Date-filtered reports

### Notifications
- Real-time notifications
- Read/unread status
- Search functionality
- Pagination

### AI Assistant
- Built-in chatbot
- Multi-language support
- Context-aware responses

### Theming
- Dark and light modes
- Persistent theme preference
- Smooth transitions

### Internationalization
- French and English support
- Language preference persistence
- Dynamic content translation

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API endpoints
- CORS configuration
- Input validation
- SQL injection prevention (MongoDB)
- XSS protection

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, please contact the development team.

## Version

Current Version: 1.0.0
