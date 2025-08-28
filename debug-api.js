// Test your API in the browser console by copying and pasting this:

// Test 1: Check if API is accessible
fetch('http://localhost:8080/api/movies')
  .then(response => response.json())
  .then(data => {
    console.log('API Movies Response:', data);
    console.log('First movie videoUrl:', data.data?.[0]?.videoUrl);
  })
  .catch(error => console.error('API Error:', error));

// Test 2: Test URL conversion
const testUrl = 'https://dai.ly/x9othj6';
const convertToEmbeddableUrl = (videoUrl) => {
  if (!videoUrl || typeof videoUrl !== 'string') {
    console.warn('Invalid video URL provided:', videoUrl);
    return null;
  }
  
  if (videoUrl.includes('dai.ly/')) {
    const videoId = videoUrl.split('/').pop()?.split('?')[0];
    if (videoId) {
      return `https://www.dailymotion.com/embed/video/${videoId}?autoplay=1`;
    }
  }
  
  return videoUrl;
};

console.log('URL Conversion Test:');
console.log('Original:', testUrl);
console.log('Converted:', convertToEmbeddableUrl(testUrl));
