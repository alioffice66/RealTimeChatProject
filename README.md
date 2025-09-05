# Real-Time Chat Application

A full-stack real-time chat application built with Django, Next.js/React, and PostgreSQL, featuring WebSocket-based instant messaging.

## 🚀 Features

- **Real-time Messaging**: Instant message delivery using WebSockets
- **User Authentication**: Simple session-based user login system
- **Chat Rooms**: Create and join multiple chat rooms
- **Message History**: Persistent message storage in PostgreSQL
- **Modern UI**: Professional and responsive design
- **Join Notifications**: System messages when users join rooms
- **Room Creator Display**: Shows who created each chat room

## 🛠️ Tech Stack

### Backend
- **Django 5.2.6** - Web framework
- **Django Channels** - WebSocket support
- **Django REST Framework** - API endpoints
- **Daphne** - ASGI server for WebSocket handling
- **PostgreSQL** - Database (with Neon cloud support)
- **psycopg2-binary** - PostgreSQL adapter

### Frontend
- **Next.js 15.5.2** - React framework
- **React 19.1.0** - UI library
- **TypeScript** - Type safety
- **Axios** - HTTP client
- **Geist Fonts** - Modern typography

### Infrastructure
- **WebSockets** - Real-time communication
- **CORS** - Cross-origin resource sharing
- **Session Authentication** - User management

## 📁 Project Structure

```
cursor project/
├── backend/                    # Django backend
│   ├── backend/               # Django project settings
│   │   ├── settings.py        # Main configuration
│   │   ├── urls.py           # URL routing
│   │   ├── asgi.py           # ASGI configuration
│   │   └── wsgi.py           # WSGI configuration
│   ├── chat/                 # Chat application
│   │   ├── models.py         # Database models
│   │   ├── views.py          # API views
│   │   ├── serializers.py    # Data serialization
│   │   ├── consumers.py      # WebSocket consumers
│   │   ├── routing.py        # WebSocket routing
│   │   └── urls.py           # URL patterns
│   ├── manage.py             # Django management
│   └── requirements.txt      # Python dependencies
├── frontend/                  # Next.js frontend
│   ├── src/
│   │   ├── app/              # App router pages
│   │   │   ├── page.tsx      # Login page
│   │   │   ├── rooms/        # Rooms list page
│   │   │   └── room/[id]/    # Individual room page
│   │   └── lib/              # Utility libraries
│   │       ├── api.ts        # API client
│   │       └── ws.ts         # WebSocket client
│   ├── package.json          # Node.js dependencies
│   └── .env.local            # Environment variables
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites

- **Python 3.11+**
- **Node.js 18+**
- **PostgreSQL** (or use the provided Neon cloud database)

### 1. Clone and Setup

```bash
# Navigate to project directory
cd "D:\cursor project"

# Backend setup
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1  # Windows PowerShell
pip install -r requirements.txt

# Frontend setup
cd ../frontend
npm install
```

### 2. Database Configuration

The application supports both local SQLite (default) and PostgreSQL:

#### Option A: Use Local SQLite (Default)
No additional setup required.

#### Option B: Use PostgreSQL (Neon Cloud)
Set the environment variable:
```powershell
$env:POSTGRES_URL="postgresql://neondb_owner:npg_0OYmIGhn7QWX@ep-weathered-bonus-adbaj0sj-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
```

### 3. Run Database Migrations

```bash
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py migrate
```

### 4. Start the Application

#### Terminal 1: Backend (Daphne ASGI Server)
```bash
cd backend
.\.venv\Scripts\Activate.ps1
daphne -b 0.0.0.0 -p 8001 backend.asgi:application
```

#### Terminal 2: Frontend (Next.js)
```bash
cd frontend
npm run dev
```

### 5. Access the Application

- **Frontend**: http://localhost:3001 (or 3000 if available)
- **Backend API**: http://localhost:8001/api
- **WebSocket**: ws://localhost:8001/ws

## 📱 Usage

1. **Login**: Enter any User ID (e.g., "alice", "bob")
2. **Browse Rooms**: View existing chat rooms
3. **Create Room**: Add a new chat room
4. **Join Room**: Click on any room to enter
5. **Chat**: Send messages in real-time
6. **Logout**: Use the logout button when done

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `GET /api/auth/me/` - Get current user
- `POST /api/auth/logout/` - User logout

### Rooms
- `GET /api/rooms/` - List all rooms
- `POST /api/rooms/` - Create new room
- `GET /api/rooms/{id}/messages/` - Get room messages

### WebSocket
- `ws://localhost:8001/ws/rooms/{id}/` - Join room for real-time messaging

## 🗄️ Database Models

### Room
- `id` - Primary key
- `name` - Room name
- `created_at` - Creation timestamp
- `creator_user_id` - User who created the room

### Message
- `id` - Primary key
- `room` - Foreign key to Room
- `user_id` - Sender user ID
- `content` - Message content
- `created_at` - Creation timestamp
- `is_system` - Whether it's a system message

## ⚙️ Configuration

### Environment Variables

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_BASE=http://localhost:8001/api
NEXT_PUBLIC_WS_BASE=ws://localhost:8001
```

#### Backend
```env
POSTGRES_URL=postgresql://user:pass@host:port/db?sslmode=require
```

### CORS Settings
The backend is configured to allow requests from:
- `http://localhost:3000`
- `http://localhost:3001`
- `http://127.0.0.1:3000`
- `http://127.0.0.1:3001`

## 🐛 Troubleshooting

### Common Issues

1. **Port Conflicts**
   - Frontend automatically uses port 3001 if 3000 is busy
   - Backend uses port 8001 for Daphne server

2. **CORS Errors**
   - Ensure frontend port is in CORS_ALLOWED_ORIGINS
   - Restart Daphne server after CORS changes

3. **WebSocket Connection Failed**
   - Use Daphne server (port 8001) not Django runserver
   - Check WebSocket URL in frontend configuration

4. **Database Connection Issues**
   - For PostgreSQL: Verify connection string format
   - For SQLite: Ensure write permissions

### Reset Everything
```bash
# Stop all processes
# Delete database (if using SQLite)
rm backend/db.sqlite3

# Recreate database
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py migrate
```

## 🔒 Security Features

- **CSRF Protection**: Exempted for API endpoints
- **CORS Configuration**: Restricted to allowed origins
- **Session Management**: Secure session-based authentication
- **Input Validation**: Django model validation

## 🚀 Deployment

### Production Considerations

1. **Environment Variables**: Set production database URLs
2. **Static Files**: Configure static file serving
3. **Security**: Update SECRET_KEY and disable DEBUG
4. **HTTPS**: Use SSL certificates for WebSocket connections
5. **Database**: Use production PostgreSQL instance

### Docker Support
A `docker-compose.yml` file is included for containerized deployment (currently disabled for local development).

## 📝 Development Notes

- **Hot Reload**: Both frontend and backend support hot reloading
- **TypeScript**: Full type safety in frontend
- **ESLint**: Code linting configured
- **Modern UI**: Responsive design with gradient backgrounds
- **Real-time**: WebSocket connections with automatic reconnection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational and demonstration purposes.

---

**Built with ❤️ using Django, Next.js, and PostgreSQL**
"# RealTimeChatProject" 
"# RealTimeChatProject" 
