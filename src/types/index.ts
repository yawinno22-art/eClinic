export interface User {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'doctor' | 'admin';
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  license: string;
  hospital: string;
  isVerified: boolean;
  consultationFee: number;
  availableDays: string[];
  availableHours: string[];
}

export interface Patient extends User {
  role: 'patient';
  dateOfBirth?: Date;
  emergencyContact?: string;
  medicalHistory?: string;
  nhisNumber?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName: string;
  doctorName: string;
  date: Date;
  time: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  notes?: string;
  consultationFee?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface HealthTip {
  id: string;
  title: string;
  content: string;
  category: 'malaria' | 'cholera' | 'diabetes' | 'hypertension' | 'general' | 'nhis';
  author: string;
  featured: boolean;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: 'hospital' | 'clinic' | 'chps' | 'pharmacy';
  location: {
    lat: number;
    lng: number;
  };
  services: string[];
  emergencyServices: boolean;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'doctor';
  phone?: string;
  specialization?: string;
  license?: string;
  hospital?: string;
}