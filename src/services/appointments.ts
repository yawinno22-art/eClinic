import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Appointment } from '../types';

export const appointmentService = {
  async createAppointment(appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'appointments'), {
        ...appointmentData,
        date: Timestamp.fromDate(appointmentData.date),
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      return docRef.id;
    } catch (error) {
      console.error('Create appointment error:', error);
      throw error;
    }
  },

  async updateAppointment(appointmentId: string, data: Partial<Appointment>): Promise<void> {
    try {
      const appointmentRef = doc(db, 'appointments', appointmentId);
      await updateDoc(appointmentRef, {
        ...data,
        ...(data.date && { date: Timestamp.fromDate(data.date) }),
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Update appointment error:', error);
      throw error;
    }
  },

  async deleteAppointment(appointmentId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'appointments', appointmentId));
    } catch (error) {
      console.error('Delete appointment error:', error);
      throw error;
    }
  },

  async getPatientAppointments(patientId: string): Promise<Appointment[]> {
    try {
      const q = query(
        collection(db, 'appointments'),
        where('patientId', '==', patientId),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const appointments: Appointment[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        appointments.push({
          id: doc.id,
          ...data,
          date: data.date.toDate(),
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        } as Appointment);
      });
      
      return appointments;
    } catch (error) {
      console.error('Get patient appointments error:', error);
      throw error;
    }
  },

  async getDoctorAppointments(doctorId: string): Promise<Appointment[]> {
    try {
      const q = query(
        collection(db, 'appointments'),
        where('doctorId', '==', doctorId),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const appointments: Appointment[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        appointments.push({
          id: doc.id,
          ...data,
          date: data.date.toDate(),
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        } as Appointment);
      });
      
      return appointments;
    } catch (error) {
      console.error('Get doctor appointments error:', error);
      throw error;
    }
  },

  async approveAppointment(appointmentId: string, notes?: string): Promise<void> {
    try {
      await this.updateAppointment(appointmentId, {
        status: 'approved',
        notes
      });
    } catch (error) {
      console.error('Approve appointment error:', error);
      throw error;
    }
  },

  async rejectAppointment(appointmentId: string, notes?: string): Promise<void> {
    try {
      await this.updateAppointment(appointmentId, {
        status: 'rejected',
        notes
      });
    } catch (error) {
      console.error('Reject appointment error:', error);
      throw error;
    }
  }
};