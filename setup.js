const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up AI Communication Assistant...\n');

// Create necessary directories
const directories = [
  'data',
  'client/src/components',
  'client/src/services',
  'server/services'
];

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Create .env file if it doesn't exist
if (!fs.existsSync('.env')) {
  const envContent = `# Server Configuration
PORT=5000

# Gmail API Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback
GOOGLE_REFRESH_TOKEN=your_google_refresh_token

# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_APP_PASSWORD=your_app_password

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# React App Configuration
REACT_APP_API_URL=http://localhost:5000/api
`;

  fs.writeFileSync('.env', envContent);
  console.log('✅ Created .env file');
}

// Create client .env file
const clientEnvPath = 'client/.env';
if (!fs.existsSync(clientEnvPath)) {
  const clientEnvContent = `REACT_APP_API_URL=http://localhost:5000/api
`;
  fs.writeFileSync(clientEnvPath, clientEnvContent);
  console.log('✅ Created client/.env file');
}

console.log('\n📋 Setup Instructions:');
console.log('1. Install dependencies: npm run install-all');
console.log('2. Configure your .env file with your API keys');
console.log('3. Start the application: npm run dev');
console.log('\n🎉 Setup complete! Check the README.md for detailed instructions.');

