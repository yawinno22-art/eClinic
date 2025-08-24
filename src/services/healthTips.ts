import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
  where,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { HealthTip } from '../types';

export const healthTipService = {
  async createHealthTip(tipData: Omit<HealthTip, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'healthTips'), {
        ...tipData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      return docRef.id;
    } catch (error) {
      console.error('Create health tip error:', error);
      throw error;
    }
  },

  async updateHealthTip(tipId: string, data: Partial<HealthTip>): Promise<void> {
    try {
      const tipRef = doc(db, 'healthTips', tipId);
      await updateDoc(tipRef, {
        ...data,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Update health tip error:', error);
      throw error;
    }
  },

  async deleteHealthTip(tipId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'healthTips', tipId));
    } catch (error) {
      console.error('Delete health tip error:', error);
      throw error;
    }
  },

  async getAllHealthTips(): Promise<HealthTip[]> {
    try {
      const q = query(
        collection(db, 'healthTips'),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const tips: HealthTip[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        tips.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        } as HealthTip);
      });
      
      return tips;
    } catch (error) {
      console.error('Get health tips error:', error);
      throw error;
    }
  },

  async getFeaturedHealthTips(): Promise<HealthTip[]> {
    try {
      const q = query(
        collection(db, 'healthTips'),
        where('featured', '==', true),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const tips: HealthTip[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        tips.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        } as HealthTip);
      });
      
      return tips;
    } catch (error) {
      console.error('Get featured health tips error:', error);
      throw error;
    }
  },

  async getHealthTipsByCategory(category: string): Promise<HealthTip[]> {
    try {
      const q = query(
        collection(db, 'healthTips'),
        where('category', '==', category),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const tips: HealthTip[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        tips.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        } as HealthTip);
      });
      
      return tips;
    } catch (error) {
      console.error('Get health tips by category error:', error);
      throw error;
    }
  }
};