# AI-Powered Communication Assistant

An intelligent email management system that automatically processes, categorizes, and generates responses to support emails using AI and machine learning.

## Features

- **Email Retrieval & Filtering**: Automatically fetches and filters support-related emails from Gmail
- **AI-Powered Analysis**: Sentiment analysis, priority ranking, and categorization
- **Context-Aware Responses**: Generates professional responses using RAG (Retrieval-Augmented Generation)
- **Interactive Dashboard**: Real-time analytics and email management interface
- **Priority Queue**: Urgent emails are processed first
- **Knowledge Base**: Built-in knowledge base for contextual responses

## Tech Stack

### Backend
- Node.js with Express
- SQLite database
- Gmail API for email retrieval
- OpenAI GPT for response generation
- Natural language processing libraries

### Frontend
- React with TypeScript
- Material-UI for components
- Recharts for analytics visualization
- Axios for API communication

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Gmail account with API access
- OpenAI API key

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Gmail API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Gmail API
4. Create OAuth 2.0 credentials
5. Download the credentials JSON file

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Server Configuration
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
```

### 4. Database Setup

The SQLite database will be automatically created when you first run the application.

### 5. Running the Application

```bash
# Start both backend and frontend
npm run dev

# Or run separately:
# Backend only
npm run server

# Frontend only
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage

### 1. Dashboard
- View real-time analytics
- Monitor email processing statistics
- Track sentiment analysis trends

### 2. Email Management
- View filtered support emails
- Analyze emails for sentiment and priority
- Generate AI responses
- Send responses directly

### 3. Analytics
- Detailed analytics and charts
- Performance metrics
- Category and sentiment distributions

## API Endpoints

- `GET /api/emails` - Get filtered emails
- `POST /api/emails/analyze` - Analyze specific email
- `POST /api/emails/generate-response` - Generate AI response
- `POST /api/emails/send` - Send email response
- `GET /api/analytics` - Get analytics data
- `GET /api/emails/priority-queue` - Get urgent emails

## Architecture

### Backend Services
- **EmailService**: Handles Gmail API integration and email processing
- **AIService**: Manages sentiment analysis and response generation
- **DatabaseService**: SQLite database operations
- **AnalyticsService**: Analytics and reporting

### Frontend Components
- **Dashboard**: Overview and key metrics
- **EmailList**: Email management interface
- **Analytics**: Detailed analytics and charts
- **Layout**: Navigation and app structure

## Key Features Implementation

### Email Filtering
- Filters emails with subjects containing: "Support", "Query", "Request", "Help"
- Extracts sender, subject, body, and timestamp

### Sentiment Analysis
- Uses Natural.js sentiment analysis
- Categorizes as: Positive, Negative, Neutral

### Priority Ranking
- Identifies urgent keywords: "urgent", "critical", "immediately", "asap"
- Implements priority queue for urgent emails

### AI Response Generation
- Uses OpenAI GPT-3.5-turbo
- Implements RAG with knowledge base
- Context-aware responses based on email content

### Knowledge Base
- Pre-populated with common support scenarios
- Expandable through admin interface
- Used for contextual response generation

## Customization

### Adding New Email Filters
Modify the filter query in `server/services/emailService.js`:

```javascript
const response = await this.gmail.users.messages.list({
  userId: 'me',
  q: 'subject:(support OR query OR request OR help OR your_new_keyword)',
  maxResults: 50
});
```

### Extending Knowledge Base
Add entries to the database:

```javascript
await databaseService.insertKnowledgeBase(
  'Your question',
  'Your answer',
  'category',
  ['keyword1', 'keyword2']
);
```

### Customizing AI Prompts
Modify the system prompt in `server/services/aiService.js`:

```javascript
const systemPrompt = `Your custom prompt here...`;
```

## Troubleshooting

### Common Issues

1. **Gmail API Authentication**
   - Ensure OAuth credentials are correctly configured
   - Check refresh token validity

2. **OpenAI API Errors**
   - Verify API key is valid
   - Check rate limits

3. **Email Sending Issues**
   - Use app-specific password for Gmail
   - Enable 2-factor authentication

### Logs
Check console logs for detailed error messages and debugging information.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please create an issue in the repository or contact the development team.

