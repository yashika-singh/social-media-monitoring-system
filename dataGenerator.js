export const generateSocialMediaData = () => {
  const brands = ['Apple', 'Samsung', 'Google', 'Microsoft', 'Amazon'];
  const sentiments = ['Positive', 'Negative', 'Neutral'];
  const platforms = ['Twitter', 'Facebook', 'Instagram', 'Reddit', 'LinkedIn'];
  const topics = ['Product Quality', 'Customer Service', 'Pricing', 'Innovation', 'Brand Image'];
  
  const data = [];
  const startDate = new Date('2024-01-01');
  
  for (let i = 0; i < 12000; i++) {
    const randomDays = Math.floor(Math.random() * 270);
    const date = new Date(startDate);
    date.setDate(date.getDate() + randomDays);
    
    const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
    const engagementBase = sentiment === 'Positive' ? 150 : sentiment === 'Negative' ? 200 : 80;
    
    data.push({
      id: i + 1,
      brand: brands[Math.floor(Math.random() * brands.length)],
      platform: platforms[Math.floor(Math.random() * platforms.length)],
      sentiment: sentiment,
      topic: topics[Math.floor(Math.random() * topics.length)],
      engagement: Math.floor(Math.random() * engagementBase) + 10,
      likes: Math.floor(Math.random() * 500),
      shares: Math.floor(Math.random() * 200),
      comments: Math.floor(Math.random() * 100),
      reach: Math.floor(Math.random() * 10000) + 1000,
      date: date.toISOString().split('T')[0],
      text: `Sample post about ${brands[Math.floor(Math.random() * brands.length)]}`,
      author: `user_${Math.floor(Math.random() * 1000)}`,
      verified: Math.random() > 0.7
    });
  }
  
  return data;
};