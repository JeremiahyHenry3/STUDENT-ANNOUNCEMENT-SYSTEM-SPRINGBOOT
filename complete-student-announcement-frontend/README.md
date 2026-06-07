# Student Announcement System - Complete Full Stack Application

A modern, beautiful student announcement platform built with **Spring Boot** backend and **React** frontend.

## 🎨 Features

### For Students
- **View Announcements**: Browse all announcements with beautiful card-based UI
- **Search & Filter**: Search announcements by keyword and filter by category
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design with smooth animations

### For Administrators
- **Create Announcements**: Add new announcements with title, category, priority, and description
- **Edit Announcements**: Update existing announcements
- **Delete Announcements**: Remove outdated announcements
- **Full CRUD Operations**: Complete management dashboard

### General
- **Authentication**: Secure login and registration system
- **Role-based Access**: Different views for students and administrators
- **Real-time Updates**: See changes immediately
- **Beautiful Design**: Modern, elegant UI with Playfair Display and DM Sans fonts

## 🛠️ Technology Stack

### Backend
- Spring Boot 3.x
- Spring Security
- Spring Data JPA
- PostgreSQL
- BCrypt Password Encryption
- REST API

### Frontend
- React 18
- React Router 6
- Axios
- CSS3 with Custom Properties
- Context API for State Management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Java 17** or higher
- **Node.js 16** or higher
- **npm** or **yarn**
- **PostgreSQL 12** or higher
- **Maven** (usually comes with Java IDEs)

## 🚀 Installation & Setup

### Step 1: Database Setup

1. Install and start PostgreSQL
2. Create a new database:
```sql
CREATE DATABASE student_announcement;
```

3. Create a user (or use existing):
```sql
CREATE USER adminstrator WITH PASSWORD 'adminstrator';
GRANT ALL PRIVILEGES ON DATABASE student_announcement TO adminstrator;
```

### Step 2: Backend Setup

1. **Navigate to your backend project folder**:
```bash
cd student-announcement-final-full
```

2. **Replace/Add the new REST API controllers**:
   - Copy `AnnouncementRestController.java` to `src/main/java/com/example/announcement/controller/`
   - Copy `AuthRestController.java` to `src/main/java/com/example/announcement/controller/`
   - Replace `UserRepository.java` in `src/main/java/com/example/announcement/repository/`
   - Replace `SecurityConfig.java` in `src/main/java/com/example/announcement/config/`

3. **Update application.properties** (verify database credentials):
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/student_announcement
spring.datasource.username=adminstrator
spring.datasource.password=adminstrator

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

spring.thymeleaf.cache=false
debug=true
```

4. **Build and run the backend**:
```bash
# Using Maven
mvn clean install
mvn spring-boot:run

# Or using your IDE's run configuration
# The backend will start on http://localhost:8080
```

### Step 3: Frontend Setup

1. **Navigate to the frontend folder**:
```bash
cd student-announcement-frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## 👤 Creating Admin User

Since the registration creates only STUDENT users, you need to manually create an admin user in the database:

1. Register a new user through the app
2. Connect to your PostgreSQL database:
```bash
psql -U adminstrator -d student_announcement
```

3. Update the user's role:
```sql
UPDATE "user" SET role = 'ROLE_ADMIN' WHERE username = 'your_username';
```

Or use a database tool like pgAdmin, DBeaver, or DataGrip to update the role.

## 🎯 Usage

### For Students
1. Register a new account at `/register`
2. Login at `/login`
3. View announcements on the home page
4. Search and filter announcements as needed

### For Administrators
1. Get your account upgraded to ROLE_ADMIN (see above)
2. Login at `/login`
3. Access the Admin Dashboard
4. Create, edit, and delete announcements

## 📁 Project Structure

### Backend
```
src/main/java/com/example/announcement/
├── config/
│   └── SecurityConfig.java          # Security & CORS configuration
├── controller/
│   ├── AdminController.java         # Traditional MVC admin controller
│   ├── AuthController.java          # Traditional MVC auth controller
│   ├── HomeController.java          # Traditional MVC home controller
│   ├── AnnouncementRestController.java  # REST API for announcements
│   └── AuthRestController.java      # REST API for authentication
├── model/
│   ├── Announcement.java            # Announcement entity
│   └── User.java                    # User entity
├── repository/
│   ├── AnnouncementRepository.java  # Announcement data access
│   └── UserRepository.java          # User data access
└── StudentAnnouncementApplication.java  # Main application class
```

### Frontend
```
src/
├── components/
│   ├── Navbar.js                    # Navigation bar
│   ├── AnnouncementCard.js          # Announcement display card
│   └── AnnouncementModal.js         # Create/Edit modal
├── pages/
│   ├── Home.js                      # Student dashboard
│   ├── Login.js                     # Login page
│   ├── Register.js                  # Registration page
│   └── AdminDashboard.js            # Admin dashboard
├── context/
│   └── AuthContext.js               # Authentication state management
├── services/
│   └── api.js                       # API service layer
├── App.js                           # Main app component
├── App.css                          # Global styles
└── index.js                         # Entry point
```

## 🎨 Design Features

- **Custom Color Scheme**: Professional dark navy and coral accent colors
- **Typography**: Elegant Playfair Display for headings, DM Sans for body
- **Animations**: Smooth fade-in and stagger animations
- **Responsive**: Mobile-first design that works on all devices
- **Modern UI**: Card-based layout with shadows and hover effects
- **Accessibility**: Proper contrast ratios and semantic HTML

## 🔒 Security Features

- **Password Encryption**: BCrypt hashing
- **CORS Configuration**: Secure cross-origin requests
- **Role-based Access Control**: Separate student and admin access
- **Session Management**: Secure authentication state

## 🐛 Troubleshooting

### Backend won't start
- Check if PostgreSQL is running
- Verify database credentials in `application.properties`
- Ensure port 8080 is not in use

### Frontend can't connect to backend
- Verify backend is running on port 8080
- Check CORS configuration in `SecurityConfig.java`
- Clear browser cache and cookies

### Login issues
- Ensure user exists in database
- Check if password was encrypted correctly
- Verify CORS is properly configured

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/user` - Get current user

### Announcements
- `GET /api/announcements` - Get all announcements
- `GET /api/announcements/{id}` - Get announcement by ID
- `GET /api/announcements/search?keyword={keyword}` - Search announcements
- `GET /api/announcements/category/{category}` - Get by category
- `POST /api/announcements` - Create announcement (Admin only)
- `PUT /api/announcements/{id}` - Update announcement (Admin only)
- `DELETE /api/announcements/{id}` - Delete announcement (Admin only)

## 🚀 Deployment

### Backend
- Package as JAR: `mvn clean package`
- Deploy to cloud platforms like Heroku, AWS, or DigitalOcean
- Configure environment variables for database connection

### Frontend
- Build for production: `npm run build`
- Deploy to Netlify, Vercel, or any static hosting
- Update API base URL in `src/services/api.js`

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Enjoy your beautiful new Student Announcement System! 🎉**
