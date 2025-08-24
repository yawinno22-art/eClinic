import React, { useEffect, useState } from 'react';
import { Search, Filter, BookOpen, Calendar, User } from 'lucide-react';
import { healthTipService } from '../services/healthTips';
import { HealthTip } from '../types';
import toast from 'react-hot-toast';

const HealthTips: React.FC = () => {
  const [healthTips, setHealthTips] = useState<HealthTip[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Tips' },
    { value: 'malaria', label: 'Malaria' },
    { value: 'cholera', label: 'Cholera' },
    { value: 'diabetes', label: 'Diabetes' },
    { value: 'hypertension', label: 'Hypertension' },
    { value: 'nhis', label: 'NHIS' },
    { value: 'general', label: 'General Health' }
  ];

  useEffect(() => {
    fetchHealthTips();
  }, []);

  const fetchHealthTips = async () => {
    try {
      const tips = await healthTipService.getAllHealthTips();
      setHealthTips(tips);
    } catch (error) {
      toast.error('Failed to fetch health tips');
    } finally {
      setLoading(false);
    }
  };

  const filteredTips = healthTips.filter(tip => {
    const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tip.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Health Tips for Ghana
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Stay informed with health advice tailored for Ghanaian conditions and lifestyle
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search health tips..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none w-full md:w-48 pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sample Health Tips (when no data from Firestore) */}
        {filteredTips.length === 0 && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SampleHealthTips />
          </div>
        )}

        {/* Health Tips Grid */}
        {filteredTips.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTips.map((tip) => (
              <HealthTipCard key={tip.id} tip={tip} />
            ))}
          </div>
        )}

        {filteredTips.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tips found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

const HealthTipCard: React.FC<{ tip: HealthTip }> = ({ tip }) => {
  const getCategoryColor = (category: string) => {
    const colors = {
      malaria: 'bg-red-100 text-red-800',
      cholera: 'bg-blue-100 text-blue-800',
      diabetes: 'bg-purple-100 text-purple-800',
      hypertension: 'bg-orange-100 text-orange-800',
      nhis: 'bg-green-100 text-green-800',
      general: 'bg-gray-100 text-gray-800'
    };
    return colors[category as keyof typeof colors] || colors.general;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
      {tip.imageUrl && (
        <img
          src={tip.imageUrl}
          alt={tip.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(tip.category)}`}>
            {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
          </span>
          {tip.featured && (
            <span className="text-yellow-500 text-sm font-medium">Featured</span>
          )}
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
          {tip.title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {tip.content}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1" />
            <span>{tip.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{new Date(tip.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SampleHealthTips: React.FC = () => {
  const sampleTips = [
    {
      id: '1',
      title: 'Preventing Malaria During Rainy Season',
      content: 'Malaria is one of the leading health concerns in Ghana, especially during the rainy season. Here are effective ways to protect yourself and your family: Use insecticide-treated bed nets every night, eliminate standing water around your home, wear long-sleeved clothing during peak mosquito hours (dawn and dusk), and seek immediate medical attention if you experience fever, chills, or headaches.',
      category: 'malaria',
      author: 'Dr. Kwame Asante',
      featured: true,
      imageUrl: 'https://images.pexels.com/photos/6823614/pexels-photo-6823614.jpeg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      title: 'Understanding Your NHIS Benefits',
      content: 'The National Health Insurance Scheme (NHIS) provides comprehensive healthcare coverage for Ghanaians. Your NHIS card covers: consultations at all NHIS-accredited facilities, essential medications, emergency services, maternity care, and surgical procedures. Remember to renew your membership annually and always carry your valid NHIS card when visiting healthcare facilities.',
      category: 'nhis',
      author: 'NHIS Office',
      featured: true,
      imageUrl: 'https://images.pexels.com/photos/5732474/pexels-photo-5732474.jpeg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '3',
      title: 'Cholera Prevention and Safe Water Practices',
      content: 'Cholera outbreaks can occur in Ghana, especially during certain seasons. Protect yourself by: drinking only boiled or bottled water, eating freshly cooked and hot meals, avoiding raw or undercooked seafood, practicing good hand hygiene with soap, and ensuring proper sanitation in your environment. If you experience severe diarrhea and vomiting, seek medical care immediately.',
      category: 'cholera',
      author: 'Dr. Ama Osei',
      featured: false,
      imageUrl: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '4',
      title: 'Managing Diabetes in Ghana: Local Foods Guide',
      content: 'Managing diabetes effectively with local Ghanaian foods is possible. Focus on: choosing whole grains like brown rice and whole wheat bread over refined options, incorporating local vegetables like okra, garden eggs, and leafy greens, limiting portions of starchy foods like yam, plantain, and cassava, and monitoring blood sugar levels regularly. Traditional herbs like bitter leaf can complement your treatment but consult your doctor first.',
      category: 'diabetes',
      author: 'Dr. Nana Appiah',
      featured: false,
      imageUrl: 'https://images.pexels.com/photos/6823/blood-pressure-monitor-medical.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '5',
      title: 'Hypertension: The Silent Killer in Ghana',
      content: 'High blood pressure affects many Ghanaians and often goes unnoticed. Risk factors include: excessive salt intake (common in Ghanaian cuisine), obesity, lack of physical activity, stress, and family history. Prevention tips: reduce salt in your meals, exercise regularly (30 minutes daily), maintain a healthy weight, limit alcohol consumption, and check your blood pressure regularly at nearby health centers.',
      category: 'hypertension',
      author: 'Dr. Akosua Mensah',
      featured: true,
      imageUrl: 'https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '6',
      title: 'Mental Health Awareness in Ghana',
      content: 'Mental health is as important as physical health. In Ghana, it\'s important to recognize signs of depression, anxiety, and stress. Seek help if you experience: persistent sadness, loss of interest in activities, changes in appetite or sleep, difficulty concentrating, or thoughts of self-harm. Support is available at psychiatric hospitals and through community health workers. Remember, seeking help is a sign of strength, not weakness.',
      category: 'general',
      author: 'Dr. Kofi Danso',
      featured: false,
      imageUrl: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  return (
    <>
      {sampleTips.map(tip => (
        <HealthTipCard key={tip.id} tip={tip} />
      ))}
    </>
  );
};

export default HealthTips;