// فایل تست برای چک کردن API Key

console.log('🔍 Testing API Key Configuration...\n');

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

console.log('1. Environment Variable Name: VITE_GEMINI_API_KEY');
console.log('2. API Key Loaded:', apiKey ? '✅ YES' : '❌ NO');
console.log('3. API Key Length:', apiKey?.length || 0, 'characters');
console.log('4. API Key Starts with AIzaSy:', apiKey?.startsWith('AIzaSy') ? '✅ YES' : '❌ NO');
console.log('5. API Key Preview:', apiKey ? `${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}` : 'NOT FOUND');

if (!apiKey || apiKey === 'YOUR_ACTUAL_API_KEY_HERE') {
  console.error('\n❌ ERROR: API Key not configured!');
  console.log('\n📝 Follow these steps:');
  console.log('1. Go to: https://aistudio.google.com/app/apikey');
  console.log('2. Create a new API Key');
  console.log('3. Copy the key (starts with AIzaSy)');
  console.log('4. Open .env.local file');
  console.log('5. Replace YOUR_ACTUAL_API_KEY_HERE with your actual key');
  console.log('6. Restart the dev server (Ctrl+C then npm run dev)');
} else if (apiKey.length < 30) {
  console.error('\n⚠️ WARNING: API Key seems too short!');
  console.log('A valid Gemini API Key is usually 39 characters long.');
} else {
  console.log('\n✅ API Key looks valid! If you still get errors:');
  console.log('- Make sure the API Key is active in Google AI Studio');
  console.log('- Check if Gemini API is enabled for your project');
  console.log('- Try creating a new API Key');
}

console.log('\n' + '='.repeat(50));
