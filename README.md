# 51st Colombo Scout Troop Management System

A comprehensive web-based administration dashboard for managing the 51st Colombo Scout Troop at Ananda Sastralaya, Kotte.

## Features

- **Scout Management**: Register, update, and manage scout member profiles
- **Patrol Organization**: Create and manage troop patrol units
- **Badge Tracking**: Award and track proficiency badges
- **Attendance**: Schedule activities and record roll calls
- **E-Library**: Maintain digital library of scout manuals and guides
- **Audit Logs**: Real-time administrative action tracking
- **Google Drive Sync**: Automatic backup and synchronization
- **User Authentication**: Scout and leader account management
- **Real-time Alerts**: System notifications for administrative changes

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Backend**: Express.js
- **Styling**: Tailwind CSS
- **Build**: Vite + esbuild
- **Icons**: Lucide React
- **Data Storage**: JSON-based file storage

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

### Development

```bash
npm run dev
```

Server will run on `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── AdminDashboard.tsx
│   │   ├── ScoutDashboard.tsx
│   │   ├── GuestPortal.tsx
│   │   ├── LoginRegisterPortal.tsx
│   │   ├── LogTracker.tsx
│   │   └── AdminSessionSettings.tsx
│   ├── App.tsx
│   ├── main.tsx
│   ├── types.ts
│   └── index.css
├── server.ts
├── data-store.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Demo Credentials

**Admin Login:**
- Username: `Dineth_Jayasuriya`
- Password: `Jayasuriya@2026`

**Scout Registration Profile Matching:**
- Membership No: `51-101`
- Email: `nirmal.scout@example.com`
- Parent Contact: `+94 77 111 2222`

## Features Breakdown

### Admin Dashboard
- Manage scout directory
- Create and manage patrol units
- Award/revoke proficiency badges
- Schedule activities and mark attendance
- Upload E-Library documents
- View real-time administrative logs
- Monitor Google Drive sync status
- Customize troop branding and logo
- Approve/decline user registrations

### Scout Portal
- View personal profile and badges
- Update contact information
- Browse troop directory
- Access E-Library resources
- Participate in global chat
- View event calendar

### Guest Portal
- Browse troop history
- View patrol information
- Search active scout roster
- Browse photo albums
- Submit registry issue reports

## API Endpoints

### Scouts
- `GET /api/scouts` - List all scouts
- `POST /api/scouts` - Create new scout
- `PUT /api/scouts/:id` - Update scout
- `DELETE /api/scouts/:id` - Delete scout

### Patrols
- `GET /api/patrols` - List patrols
- `POST /api/patrols` - Create patrol
- `DELETE /api/patrols/:id` - Delete patrol

### Events
- `GET /api/events` - List events
- `POST /api/events` - Schedule event
- `PUT /api/events/:id` - Update attendance
- `DELETE /api/events/:id` - Delete event

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `POST /api/users/:username/approve` - Approve registration
- `POST /api/users/:username/decline` - Decline registration

## Environment Variables

```
GEMINI_API_KEY=your_gemini_api_key
APP_URL=your_app_url
```

## License

Apache License 2.0

## Contributing

Contributions are welcome. Please feel free to submit pull requests or open issues.

## Contact

For support, contact: colombo.scout51@gmail.com
