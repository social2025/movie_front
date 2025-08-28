// Test script for OK.ru URL conversion
function convertToEmbeddableUrl(videoUrl) {
  if (!videoUrl || typeof videoUrl !== 'string') {
    console.warn('Invalid video URL provided:', videoUrl);
    return null;
  }
  
  try {
    // Validate URL format
    let validUrl;
    try {
      // Try to create URL object to validate format
      validUrl = videoUrl.startsWith('http') ? new URL(videoUrl) : new URL(`https://${videoUrl}`);
    } catch (urlError) {
      console.warn('Invalid URL format:', videoUrl);
      return null;
    }
    
    const urlString = validUrl.toString();
    
    // Handle OK.ru (Odnoklassniki) URLs
    if (urlString.includes('ok.ru/')) {
      // Handle direct video URLs like https://ok.ru/video/11131153877726
      const videoMatch = urlString.match(/ok\.ru\/video\/(\d+)/);
      if (videoMatch && videoMatch[1]) {
        const videoId = videoMatch[1];
        return `https://ok.ru/videoembed/${videoId}?nochat=1`;
      }
      
      // Handle already embedded URLs like https://ok.ru/videoembed/11131153877726
      const embedMatch = urlString.match(/ok\.ru\/videoembed\/(\d+)/);
      if (embedMatch && embedMatch[1]) {
        const videoId = embedMatch[1];
        // Ensure it has the nochat parameter
        if (!urlString.includes('nochat=1')) {
          return `https://ok.ru/videoembed/${videoId}?nochat=1`;
        }
        return urlString; // Already properly formatted
      }
      
      // Handle URLs with just the video ID
      const idMatch = urlString.match(/(\d{11,})/); // OK.ru video IDs are typically 11+ digits
      if (idMatch && idMatch[1]) {
        const videoId = idMatch[1];
        return `https://ok.ru/videoembed/${videoId}?nochat=1`;
      }
    }
    
    return urlString; // Return original URL as fallback
  } catch (error) {
    console.error('Error converting video URL:', error);
    return videoUrl; // Return original URL as fallback
  }
}

// Test cases
const testUrls = [
  'https://ok.ru/video/11131153877726',
  'https://ok.ru/videoembed/11131153877726',
  'https://ok.ru/videoembed/11131153877726?nochat=1',
  'ok.ru/video/11131153877726',
  '11131153877726',
  '//ok.ru/videoembed/11131153877726?nochat=1'
];

console.log('Testing OK.ru URL conversion:');
testUrls.forEach(url => {
  const result = convertToEmbeddableUrl(url);
  console.log(`Input: ${url}`);
  console.log(`Output: ${result}`);
  console.log('---');
});
