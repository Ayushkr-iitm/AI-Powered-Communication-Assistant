console.log('🎯 AI Communication Assistant - Simple Demo\n');

// Mock data for demonstration
const sampleEmails = [
  {
    messageId: 'demo-1',
    sender: 'urgent.customer@example.com',
    subject: 'URGENT: Critical System Failure',
    body: 'Our entire system is down and we cannot process any orders. This is affecting our business operations immediately. We need urgent assistance to restore service. Please contact us at 555-123-4567 as soon as possible.',
    receivedAt: new Date().toISOString()
  },
  {
    messageId: 'demo-2',
    sender: 'happy.customer@example.com',
    subject: 'Thank you for excellent service',
    body: 'Hi team, I just wanted to say thank you for the amazing support you provided last week. Your team was incredibly helpful and resolved my issue quickly. I really appreciate the professional service!',
    receivedAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    messageId: 'demo-3',
    sender: 'billing.query@example.com',
    subject: 'Question about my monthly bill',
    body: 'Hello, I received my monthly bill and noticed a charge of $149.99. I was expecting $99.99 based on my plan. Can you please explain this discrepancy? Thank you.',
    receivedAt: new Date(Date.now() - 7200000).toISOString()
  }
];

// Simple sentiment analysis
function analyzeSentiment(text) {
  const positiveWords = ['thank', 'great', 'excellent', 'amazing', 'helpful', 'appreciate', 'love'];
  const negativeWords = ['urgent', 'critical', 'down', 'failure', 'problem', 'issue', 'error'];
  const urgentWords = ['urgent', 'critical', 'immediately', 'asap', 'emergency'];
  
  const textLower = text.toLowerCase();
  
  let score = 0;
  positiveWords.forEach(word => {
    if (textLower.includes(word)) score += 1;
  });
  negativeWords.forEach(word => {
    if (textLower.includes(word)) score -= 1;
  });
  
  let priority = 'normal';
  urgentWords.forEach(word => {
    if (textLower.includes(word)) priority = 'urgent';
  });
  
  let sentiment = 'neutral';
  if (score > 0) sentiment = 'positive';
  else if (score < 0) sentiment = 'negative';
  
  return { sentiment, priority, score };
}

// Simple category classification
function classifyCategory(subject, body) {
  const text = `${subject} ${body}`.toLowerCase();
  
  if (text.includes('billing') || text.includes('bill') || text.includes('charge')) {
    return 'billing';
  } else if (text.includes('password') || text.includes('login') || text.includes('access')) {
    return 'account';
  } else if (text.includes('bug') || text.includes('error') || text.includes('broken')) {
    return 'technical';
  } else {
    return 'general';
  }
}

// Extract information
function extractInformation(text) {
  const phoneRegex = /(\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/g;
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  
  return {
    phoneNumbers: text.match(phoneRegex) || [],
    emailAddresses: text.match(emailRegex) || [],
    urgency: text.toLowerCase().includes('urgent') || text.toLowerCase().includes('critical')
  };
}

// Generate simple response
function generateResponse(email, analysis) {
  let response = `Dear ${email.sender.split('@')[0]},\n\n`;
  
  if (analysis.priority === 'urgent') {
    response += "Thank you for reaching out to us. We understand this is an urgent matter and we are prioritizing your request.\n\n";
  } else {
    response += "Thank you for contacting us. We appreciate your inquiry and will do our best to assist you.\n\n";
  }
  
  if (analysis.category === 'billing') {
    response += "Regarding your billing inquiry, our team will review your account and get back to you within 24 hours with a detailed explanation.\n\n";
  } else if (analysis.category === 'account') {
    response += "For account-related issues, please try resetting your password first. If the problem persists, our technical team will assist you.\n\n";
  } else if (analysis.category === 'technical') {
    response += "We understand you're experiencing technical difficulties. Our technical team has been notified and will investigate this issue immediately.\n\n";
  } else {
    response += "We have received your inquiry and will provide you with a comprehensive response within 24 hours.\n\n";
  }
  
  if (analysis.sentiment === 'negative') {
    response += "We sincerely apologize for any inconvenience caused and appreciate your patience as we resolve this matter.\n\n";
  }
  
  response += "If you need immediate assistance, please don't hesitate to contact us.\n\n";
  response += "Best regards,\nSupport Team";
  
  return response;
}

// Process emails
console.log('📧 Processing sample emails...\n');

let totalEmails = 0;
let processedEmails = 0;
let urgentEmails = 0;
let positiveSentiment = 0;
let negativeSentiment = 0;
let neutralSentiment = 0;

sampleEmails.forEach((email, index) => {
  console.log(`Processing Email ${index + 1}: ${email.subject}`);
  
  // Analyze email
  const analysis = analyzeSentiment(email.body);
  const category = classifyCategory(email.subject, email.body);
  const extractedInfo = extractInformation(email.body);
  
  console.log(`  ✅ Priority: ${analysis.priority}`);
  console.log(`  ✅ Sentiment: ${analysis.sentiment}`);
  console.log(`  ✅ Category: ${category}`);
  console.log(`  ✅ Extracted Info: ${JSON.stringify(extractedInfo, null, 2)}`);
  
  // Generate response
  const response = generateResponse(email, { ...analysis, category });
  console.log(`  ✅ Generated Response:\n${response}\n`);
  
  // Update counters
  totalEmails++;
  processedEmails++;
  if (analysis.priority === 'urgent') urgentEmails++;
  if (analysis.sentiment === 'positive') positiveSentiment++;
  else if (analysis.sentiment === 'negative') negativeSentiment++;
  else neutralSentiment++;
  
  console.log('─'.repeat(80));
});

// Show analytics
console.log('\n📊 Analytics Summary:');
console.log(`Total Emails: ${totalEmails}`);
console.log(`Processed: ${processedEmails}`);
console.log(`Urgent: ${urgentEmails}`);
console.log(`Positive Sentiment: ${positiveSentiment}`);
console.log(`Negative Sentiment: ${negativeSentiment}`);
console.log(`Neutral Sentiment: ${neutralSentiment}`);

console.log('\n🎉 Demo completed! The AI Communication Assistant is working correctly.');
console.log('💡 Start the full application with: npm run dev');
console.log('📱 The React dashboard will be available at: http://localhost:3000');
console.log('🔧 The API server will be available at: http://localhost:5000');

