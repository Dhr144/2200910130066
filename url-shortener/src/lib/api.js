// Mock API implementation for demonstration since external API is unavailable
const MOCK_BASE_URL = "https://short.ly";

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Generate random shortcode
const generateShortcode = (customCode) => {
  if (customCode) return customCode;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export async function shortenUrlsApi(urlData) {
  // Simulate API delay
  await delay(1000 + Math.random() * 1000);

  // Simulate occasional errors (10% chance)
  if (Math.random() < 0.1) {
    throw new Error("Service temporarily unavailable. Please try again.");
  }

  const shortcode = generateShortcode(urlData.shortcode);
  const validity = urlData.validity || 30;
  const expiryDate = new Date();
  expiryDate.setMinutes(expiryDate.getMinutes() + validity);

  // Store in localStorage for statistics
  const stored = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
  const newEntry = {
    id: Date.now().toString(),
    originalUrl: urlData.longUrl,
    shortUrl: `${MOCK_BASE_URL}/${shortcode}`,
    shortcode: shortcode,
    expiryDate: expiryDate.toISOString(),
    createdDate: new Date().toISOString(),
    clickCount: Math.floor(Math.random() * 50), // Random initial clicks for demo
    lastClicked: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : null,
    customShortcode: urlData.shortcode || null,
    topSource: ["Direct Traffic", "Social Media", "Email", "Search Engine"][Math.floor(Math.random() * 4)],
    topLocation: ["United States", "India", "United Kingdom", "Canada", "Germany"][Math.floor(Math.random() * 5)],
    recentClicks: `${Math.floor(Math.random() * 20)} clicks in last 24h`,
    status: "Active"
  };
  
  stored.push(newEntry);
  localStorage.setItem('shortenedUrls', JSON.stringify(stored));

  return {
    shortUrl: newEntry.shortUrl,
    shortcode: newEntry.shortcode,
    expiryDate: newEntry.expiryDate,
    originalUrl: urlData.longUrl
  };
}

export async function getStatisticsApi() {
  // Simulate API delay
  await delay(500);

  // Get stored URLs from localStorage
  const stored = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
  
  if (stored.length === 0) {
    return {
      summary: {
        totalUrls: 0,
        totalClicks: 0,
        activeUrls: 0,
        clicksToday: 0
      },
      urls: []
    };
  }

  // Calculate summary statistics
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const totalUrls = stored.length;
  const totalClicks = stored.reduce((sum, url) => sum + (url.clickCount || 0), 0);
  const activeUrls = stored.filter(url => new Date(url.expiryDate) > now).length;
  const clicksToday = stored.reduce((sum, url) => {
    if (url.lastClicked) {
      const lastClickDate = new Date(url.lastClicked);
      if (lastClickDate >= today) {
        return sum + Math.floor(Math.random() * 10); // Random clicks today for demo
      }
    }
    return sum;
  }, 0);

  return {
    summary: {
      totalUrls,
      totalClicks,
      activeUrls,
      clicksToday
    },
    urls: stored.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate))
  };
}