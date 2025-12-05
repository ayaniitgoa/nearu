# SkillBridge MVP 1

A platform to discover coaching classes, tuitions, sports academies, hobby classes, and training centres nearby.

## 🚀 Features

### User Features
- **City Selection**: Choose your city with smart suggestions
- **Browse Listings**: View coaching classes by category
- **Search & Filter**: Find classes by name, category, and rating
- **Detailed View**: See full details, photos, reviews, and timings
- **Send Enquiry**: Contact coaching centers directly
- **Reviews**: Rate and review coaching centers

### Owner Features
- **Dashboard**: Manage your coaching listings
- **Add Listings**: Create new coaching center listings
- **View Enquiries**: See all enquiries for your listings
- **Analytics**: View total listings and enquiries

### Admin Features
- **Approve Listings**: Review and approve/disapprove listings
- **Manage All**: View and manage all listings in the system

## 🏗️ Architecture

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Database**: Supabase (Client-side)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Supabase
- **Authentication**: Supabase Auth

## 📁 Project Structure

```
skillbridge/
├── frontend/              # Next.js frontend application
│   ├── app/              # Pages and routes
│   ├── components/       # React components
│   ├── lib/              # Utilities and configs
│   ├── services/         # API service functions
│   ├── store/            # Zustand stores
│   └── types/            # TypeScript types
├── backend/              # Express.js backend API
│   ├── config/           # Configuration files
│   ├── server.js         # Express server
│   └── services/         # Service functions
└── README.md             # This file
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

4. Run development server:
```bash
npm run dev
```

### Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `backend/DATABASE_SCHEMA.md`
4. Configure Row Level Security policies as documented

## 📊 Database Schema

See `backend/DATABASE_SCHEMA.md` for complete schema documentation.

### Tables
- **coaches**: Coaching center listings
- **enquiries**: User enquiries
- **reviews**: User reviews and ratings

## 🎯 Pages

### Public Pages
- `/` - Landing page with city selection
- `/home` - Listings page
- `/coaching/[id]` - Coaching detail page

### Owner Pages (Auth Required)
- `/dashboard` - Owner dashboard
- `/dashboard/login` - Login/signup
- `/dashboard/add` - Add listing
- `/dashboard/manage` - Manage listings
- `/dashboard/enquiries` - View enquiries

### Admin Pages
- `/admin` - Admin panel

## 🔐 Authentication

- Uses Supabase Auth for email/password authentication
- Owners can sign up and manage their listings
- Admin access can be configured via Supabase dashboard

## 🎨 UI Components

Built with shadcn/ui components:
- Button
- Card
- Dialog
- Input
- Select

## 📱 Responsive Design

- Mobile-first approach
- Fully responsive across all devices
- Optimized for touch interactions

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Backend
Can be deployed to:
- Railway
- Render
- Heroku
- Any Node.js hosting platform

## 📝 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## 🛠️ Development

### Code Style
- TypeScript strict mode enabled
- ESLint configured
- Consistent code formatting

### Best Practices
- Component-based architecture
- Service layer for API calls
- Type-safe throughout
- Error handling implemented

## 📄 License

ISC

## 👥 Contributing

This is an MVP project. For production use, consider:
- Adding image upload functionality
- Implementing real distance calculation
- Adding payment integration
- Enhanced admin features
- Email notifications
- Advanced search and filters


