# 🎓 Student Announcement System - Complete Working Project

This is a **complete, ready-to-run** full-stack application with zero configuration needed (except database)!

## 📦 What's Included

### ✅ Complete Spring Boot Backend
- All controllers, models, repositories configured
- Spring Security with CORS
- REST API endpoints
- PostgreSQL database integration
- Maven project structure

### ✅ Complete React Frontend  
- All pages and components
- Beautiful modern UI
- Authentication system
- Admin dashboard
- Search and filtering

## 🚀 Quick Start Guide

### Step 1: Database Setup (5 minutes)

1. **Install PostgreSQL** (if not installed)
   - Download from: https://www.postgresql.org/download/

2. **Create Database**
   ```sql
   CREATE DATABASE student_announcement;
   CREATE USER adminstrator WITH PASSWORD 'adminstrator';
   GRANT ALL PRIVILEGES ON DATABASE student_announcement TO adminstrator;
   ```

   **OR** just run this in pgAdmin or any PostgreSQL client:
   ```sql
   CREATE DATABASE student_announcement;
   ```

### Step 2: Run Backend (2 minutes)

1. **Open Backend Folder**
   ```bash
   cd complete-student-announcement-backend
   ```

2. **Update Database Credentials** (if different)
   - Edit `src/main/resources/application.properties`
   - Change username/password if needed

3. **Run the Application**
   
   **Option A - Using Maven:**
   ```bash
   mvn spring-boot:run
   ```
   
   **Option B - Using IDE:**
   - Open project in IntelliJ IDEA or Eclipse
   - Right-click `StudentAnnouncementApplication.java`
   - Click "Run"

4. **Verify Backend is Running**
   - Open browser: http://localhost:8080
   - You should see a login page or Whitelabel Error (this is fine!)

### Step 3: Run Frontend (2 minutes)

1. **Open Frontend Folder** (in a NEW terminal)
   ```bash
   cd complete-student-announcement-frontend
   ```

2. **Install Dependencies** (first time only)
   ```bash
   npm install
   ```

3. **Start Frontend**
   ```bash
   npm start
   ```

4. **Browser Opens Automatically**
   - Frontend runs at: http://localhost:3000
   - Should see the login page

### Step 4: Create First User (1 minute)

1. **Click "Register here"** on login page
2. **Create an account:**
   - Username: `student1`
   - Password: `password123`
3. **Login** with your new account

### Step 5: Create Admin User (Optional)

To access the admin dashboard:

1. **Connect to PostgreSQL**:
   ```bash
   psql -U adminstrator -d student_announcement
   ```

2. **Make your user an admin**:
   ```sql
   UPDATE users SET role = 'ROLE_ADMIN' WHERE username = 'student1';
   ```

3. **Logout and login again** to see Admin Dashboard option

## 🎯 What You Can Do Now

### As a Student:
- ✅ View all announcements
- ✅ Search announcements
- ✅ Filter by category (Academic, Event, General, Urgent)
- ✅ See priority levels (High, Medium, Low)

### As an Admin:
- ✅ Everything students can do, PLUS:
- ✅ Create new announcements
- ✅ Edit announcements
- ✅ Delete announcements

## 📁 Project Structure

```
complete-student-announcement-backend/
├── src/main/java/com/example/announcement/
│   ├── StudentAnnouncementApplication.java  ← Main app
│   ├── config/
│   │   └── SecurityConfig.java              ← Security + CORS
│   ├── controller/
│   │   ├── AnnouncementRestController.java  ← Announcement API
│   │   └── AuthRestController.java          ← Auth API
│   ├── model/
│   │   ├── Announcement.java                ← Announcement entity
│   │   └── User.java                        ← User entity
│   └── repository/
│       ├── AnnouncementRepository.java      ← Announcement DB
│       └── UserRepository.java              ← User DB
├── src/main/resources/
│   └── application.properties               ← Database config
└── pom.xml                                  ← Maven dependencies

complete-student-announcement-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js                        ← Navigation
│   │   ├── AnnouncementCard.js              ← Card display
│   │   └── AnnouncementModal.js             ← Create/Edit modal
│   ├── pages/
│   │   ├── Home.js                          ← Student dashboard
│   │   ├── AdminDashboard.js                ← Admin panel
│   │   ├── Login.js                         ← Login page
│   │   └── Register.js                      ← Registration
│   ├── context/
│   │   └── AuthContext.js                   ← Auth state
│   ├── services/
│   │   └── api.js                           ← API calls
│   ├── App.js                               ← Main app
│   ├── App.css                              ← Styles
│   └── index.js                             ← Entry point
└── package.json                             ← Dependencies
```

## 🐛 Troubleshooting

### Backend Issues

**Problem: "Cannot connect to database"**
```
Solution:
1. Check PostgreSQL is running
2. Verify database exists: student_announcement
3. Check username/password in application.properties
```

**Problem: "Port 8080 already in use"**
```
Solution:
1. Stop other applications using port 8080
2. OR change port in application.properties:
   server.port=8081
```

**Problem: "Build failed - dependencies not found"**
```
Solution:
1. Make sure you have Maven installed
2. Run: mvn clean install
3. Check internet connection (Maven downloads dependencies)
```

### Frontend Issues

**Problem: "npm: command not found"**
```
Solution:
1. Install Node.js from: https://nodejs.org/
2. Restart terminal
3. Verify: npm --version
```

**Problem: "Cannot connect to backend"**
```
Solution:
1. Make sure backend is running (http://localhost:8080)
2. Check browser console for errors
3. Clear browser cache
```

**Problem: "Login fails"**
```
Solution:
1. Check backend logs for errors
2. Verify user was created in database
3. Make sure password is correct
```

## 🔒 Default Configuration

- **Backend Port**: 8080
- **Frontend Port**: 3000
- **Database**: PostgreSQL (localhost:5432)
- **Database Name**: student_announcement
- **Default User Role**: ROLE_STUDENT
- **Admin Role**: ROLE_ADMIN (must be set manually)

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/user?username=X` - Get user info

### Announcements
- `GET /api/announcements` - Get all (sorted by date)
- `GET /api/announcements/{id}` - Get one
- `GET /api/announcements/search?keyword=X` - Search
- `GET /api/announcements/category/{category}` - Filter
- `POST /api/announcements` - Create (any role)
- `PUT /api/announcements/{id}` - Update (any role)
- `DELETE /api/announcements/{id}` - Delete (any role)

## 🎨 Features Highlights

### Design
- 🎨 Beautiful modern UI with custom fonts
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🎯 Intuitive navigation

### Functionality
- 🔐 Secure authentication with encrypted passwords
- 👥 Role-based access (Student & Admin)
- 🔍 Real-time search
- 🏷️ Category filtering
- ⚡ Priority levels
- 📅 Automatic timestamps

### Technical
- ⚛️ React 18 with Hooks
- 🍃 Spring Boot 3
- 🔒 Spring Security
- 🗄️ PostgreSQL + JPA
- 🌐 RESTful API
- 🎯 CORS configured

## 💡 Tips

1. **Create test data**: Login as admin and create a few announcements to see how it looks
2. **Test roles**: Create two users - one student, one admin - to see different views
3. **Try searching**: Use the search bar to find announcements
4. **Mobile view**: Resize browser to see responsive design

## 🚀 Production Deployment

### Backend
```bash
# Build JAR file
mvn clean package

# Run JAR
java -jar target/student-announcement-1.0.0.jar
```

### Frontend
```bash
# Build for production
npm run build

# Deploy 'build' folder to any static hosting
# (Netlify, Vercel, AWS S3, etc.)
```

## 📝 Next Steps

1. ✅ Create your first admin user
2. ✅ Add some test announcements
3. ✅ Customize the design (colors, fonts in App.css)
4. ✅ Add more features (email notifications, file uploads, etc.)
5. ✅ Deploy to production!

## 🎉 You're All Set!

Your student announcement system is now running!

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api

Enjoy your new announcement platform! 🚀

---

**Need Help?**
- Check the console logs (backend and frontend)
- Verify database connection
- Make sure both servers are running
- Check the troubleshooting section above
