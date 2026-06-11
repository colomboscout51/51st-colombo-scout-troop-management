# 51st Colombo Scout Troop Management System

<div align="center">
<img width="100" height="100" alt="Scout Badge" src="https://img.shields.io/badge/51st%20Colombo-Scout%20Troop-maroon?style=for-the-badge" />
</div>

> A comprehensive web-based administration dashboard for managing scouts, ranks, patrols, badges, attendance, and tracking real-time administrative logs.

## 🏆 Features

- **Scout Member Registry**: Create, update, and manage scout profiles with membership numbers
- **Patrol Management**: Organize scouts into patrol units with custom colors
- **Badge Achievement System**: Track and award proficiency badges to scouts
- **Attendance Tracking**: Schedule events and record roll-call attendance
- **Real-time Audit Logging**: Comprehensive logging of all administrative actions
- **E-Library Portal**: Manage and distribute scouting guides and manuals
- **Photo Albums**: Organize and share troop photos from camporees and activities
- **Google Drive Sync**: Automatic backup and cloud synchronization
- **Custom Branding**: Configurable troop logo and identity settings
- **User Authentication**: Secure login with role-based access control (Admin/Scout)
- **Profile Matching**: Smart registration verification system
- **Light/Dark Theme**: User preference system with persistent storage

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/colomboscout51/51st-colombo-scout-troop-management.git
cd 51st-colombo-scout-troop-management

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
echo 'GEMINI_API_KEY=your_api_key_here' >> .env.local

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 📚 Demo Credentials

### Admin Login
```
Username: Dineth_Jayasuriya
Password: Jayasuriya@2026
```

### Scout Registration (Profile Matching)
```
Membership No: 51-101
Email: nirmal.scout@example.com
Parent Contact: +94 77 111 2222
```

## 🏗️ Project Structure

```
├── src/
│   ├── App.tsx                      # Main application component
│   ├── types.ts                     # TypeScript type definitions
│   ├── index.css                    # Tailwind CSS + custom theme
│   ├── main.tsx                     # React entry point
│   └── components/
│       ├── AdminDashboard.tsx       # Admin control panel (10+ feature tabs)
│       ├── ScoutDashboard.tsx       # Scout personal profile page
│       ├── GuestPortal.tsx          # Public information display
│       ├── LoginRegisterPortal.tsx  # Authentication & registration
│       ├── LogTracker.tsx           # Audit log viewer
│       └── AdminSessionSettings.tsx # Admin session management
├── server.ts                        # Express backend API
├── data-store.json                  # JSON database (single file)
├── vite.config.ts                   # Vite build configuration
├── tsconfig.json                    # TypeScript configuration
├── .env.example                     # Environment variables template
└── package.json                     # Project dependencies
```

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4, Vite
- **Backend**: Express.js, Node.js, tsx
- **Database**: JSON file-based storage
- **Styling**: Tailwind CSS with custom theme (Maroon & Gold)
- **Icons**: Lucide React
- **Build Tool**: Vite + esbuild
- **Package Manager**: npm

## 📖 API Endpoints

### Authentication
- `POST /api/users/register` - Register new user (scout or leader)
- `POST /api/users/login` - Login user
- `POST /api/users/:username/approve` - Approve pending registration
- `POST /api/users/:username/decline` - Decline registration

### Scout Management
- `GET /api/scouts` - Get all scouts
- `POST /api/scouts` - Create new scout
- `PUT /api/scouts/:id` - Update scout profile
- `DELETE /api/scouts/:id` - Delete scout

### Patrols
- `GET /api/patrols` - Get all patrols
- `POST /api/patrols` - Create patrol
- `DELETE /api/patrols/:id` - Delete patrol

### Events & Attendance
- `GET /api/events` - Get all events
- `POST /api/events` - Schedule event
- `PUT /api/events/:id` - Update attendance
- `DELETE /api/events/:id` - Cancel event

### E-Library
- `GET /api/library` - Get library files
- `POST /api/library` - Upload document
- `DELETE /api/library/:id` - Delete file

### Administrative
- `GET /api/logs` - Get audit logs
- `POST /api/logs/clear` - Clear logs
- `GET /api/alerts` - Get system alerts
- `GET /api/sync/status` - Get Google Drive sync status

## 🔐 Security Features

- Role-based access control (Admin/Scout)
- User approval workflow for new registrations
- Profile matching verification (membership ID + email + parent phone)
- Audit trail for all administrative actions
- Automatic log cleanup (>30 days)
- Header-based authentication context
- NIC verification for leader registration

## 🎨 Customization

### Branding
Customize the troop logo, colors, and branding through the Admin Dashboard:
1. Navigate to **Troop Branding Logo** tab
2. Choose logo format: Badge, Icon, or Image
3. Set colors and text
4. Apply changes

### Theme
Users can toggle between light/dark themes using the theme button in the header.

## 📦 Build & Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Production Start
```bash
npm start
```

### Docker (Optional)
```bash
docker build -t colombo-scout-troop .
docker run -p 3000:3000 colombo-scout-troop
```

## 📝 Environment Variables

Create a `.env.local` file:

```env
# Gemini AI API Key (for AI Studio)
GEMINI_API_KEY=your_api_key_here

# Application URL (auto-injected in AI Studio)
APP_URL=http://localhost:3000
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## 🏢 About 51st Colombo Scout Troop

Established in 1957, the 51st Colombo Scout Troop is affiliated with the Colombo District Scout Association (CDSA) and operates from Ananda Sastralaya, Kotte, Sri Lanka. The troop is dedicated to developing young leaders through scouting principles and outdoor adventures.

**Headquarters**: Ananda Sastralaya, Pagoda Road, Kotte, Sri Lanka  
**Official Email**: colombo.scout51@gmail.com

## 📞 Contact & Support

For support or inquiries:
- Email: colombo.scout51@gmail.com
- GitHub Issues: [Create an issue](https://github.com/colomboscout51/51st-colombo-scout-troop-management/issues)
- GitHub Discussions: [Start a discussion](https://github.com/colomboscout51/51st-colombo-scout-troop-management/discussions)

---

<div align="center">
  Made with ❤️ for the 51st Colombo Scout Troop
</div>
