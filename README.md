# eClinic GH - Professional Health Platform for Ghana

A comprehensive healthcare platform built with React, TypeScript, TailwindCSS, and Firebase, specifically designed for the Ghanaian healthcare ecosystem.

## 🏥 Features

### For Patients
- **Easy Appointment Booking**: Schedule appointments with certified doctors
- **Health Tips Access**: Get health advice tailored for Ghana (malaria, cholera, NHIS info)
- **Hospital Finder**: Locate nearby hospitals and CHPS compounds with Google Maps
- **NHIS Integration**: Information and reminders about National Health Insurance

### For Doctors
- **Appointment Management**: View and manage patient appointment requests
- **Patient Records**: Access patient information and medical history
- **Schedule Management**: Set availability and consultation fees

### For Administrators
- **User Management**: Manage doctors, patients, and platform users
- **Health Tips Management**: Create and publish health content
- **System Analytics**: Monitor platform usage and health metrics

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, TailwindCSS
- **Backend**: Firebase (Firestore, Authentication, Functions)
- **Maps**: Google Maps API for hospital locations
- **Forms**: React Hook Form with Yup validation
- **State Management**: React Context API
- **Notifications**: React Hot Toast
- **Deployment**: Firebase Hosting / Netlify

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Firebase project
- Google Maps API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/eclinic-gh.git
   cd eclinic-gh
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   
   Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   
   Enable the following services:
   - Authentication (Email/Password)
   - Firestore Database
   - Firebase Hosting (optional)

4. **Configure Firebase**
   
   Update `src/config/firebase.ts` with your Firebase configuration:
   ```typescript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   };
   ```

5. **Google Maps Setup**
   
   Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
   Enable Maps JavaScript API and Places API

6. **Start Development Server**
   ```bash
   npm run dev
   ```

## 📱 Demo Accounts

For testing purposes, you can create demo accounts:

- **Patient**: patient@demo.com / password123
- **Doctor**: doctor@demo.com / password123  
- **Admin**: admin@demo.com / password123

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Header, Footer, Layout
│   └── ProtectedRoute.tsx
├── context/            # React Context providers
│   └── AuthContext.tsx
├── pages/              # Page components
│   ├── auth/          # Authentication pages
│   ├── Landing.tsx    # Home page
│   └── HealthTips.tsx # Health tips page
├── services/          # Firebase services
│   ├── auth.ts        # Authentication service
│   ├── appointments.ts # Appointment management
│   └── healthTips.ts  # Health tips service
├── types/             # TypeScript type definitions
├── config/            # Configuration files
└── utils/             # Utility functions
```

## 🔐 Security Features

- **Role-based Authentication**: Separate access levels for patients, doctors, and admins
- **Firestore Security Rules**: Proper data access restrictions
- **Input Validation**: Client and server-side validation
- **Protected Routes**: Authentication required for sensitive areas

## 🌍 Ghana-Specific Features

- **Emergency Contacts**: Quick access to Ghana emergency numbers (112, 191, 192)
- **NHIS Information**: National Health Insurance Scheme details and benefits
- **Local Health Concerns**: Content focused on malaria, cholera, and other regional health issues
- **Hospital Locator**: Database of Ghanaian hospitals, clinics, and CHPS compounds
- **Mobile-First Design**: Optimized for Ghana's mobile-heavy internet usage

## 🚀 Deployment

### Firebase Hosting

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

3. **Initialize Firebase Hosting**
   ```bash
   firebase login
   firebase init hosting
   ```

4. **Deploy**
   ```bash
   firebase deploy
   ```

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Add environment variables for Firebase config

## 📊 Database Schema

### Users Collection
```typescript
{
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'doctor' | 'admin';
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Appointments Collection
```typescript
{
  id: string;
  patientId: string;
  doctorId: string;
  date: Date;
  time: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  createdAt: Date;
}
```

### Health Tips Collection
```typescript
{
  id: string;
  title: string;
  content: string;
  category: 'malaria' | 'cholera' | 'diabetes' | 'nhis' | 'general';
  author: string;
  featured: boolean;
  createdAt: Date;
}
```

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
VITE_GOOGLE_MAPS_API_KEY=your-maps-api-key
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@eclinicgh.com or create an issue on GitHub.

## 🙏 Acknowledgments

- Ghana Ministry of Health for health guidelines
- National Health Insurance Authority (NHIA)
- Medical and Dental Council of Ghana
- All healthcare workers in Ghana

---

Built with ❤️ for Ghana's healthcare system