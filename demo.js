const databaseService = require('./server/services/databaseService');
const aiService = require('./server/services/aiService');

async function runDemo() {
  console.log('🎯 AI Communication Assistant Demo\n');
  
  // Initialize database
  databaseService.initializeDatabase();
  
  // Wait a moment for database to initialize
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  console.log('📧 Processing sample emails...\n');
  
  // Sample emails for demonstration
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

  // Process each email
  for (const email of sampleEmails) {
    console.log(`Processing: ${email.subject}`);
    
    // Insert email
    const emailId = await databaseService.insertEmail(email);
    
    // Analyze email
    const analysis = await aiService.analyzeEmail(emailId);
    await databaseService.updateEmailAnalysis(emailId, analysis);
    
    console.log(`  ✅ Priority: ${analysis.priority}`);
    console.log(`  ✅ Sentiment: ${analysis.sentiment}`);
    console.log(`  ✅ Category: ${analysis.category}`);
    console.log(`  ✅ Extracted Info: ${JSON.stringify(analysis.extractedInfo, null, 2)}`);
    
    // Generate response
    const response = await aiService.generateResponse(emailId);
    console.log(`  ✅ Generated Response:\n${response}\n`);
    
    console.log('─'.repeat(80));
  }
  
  // Show analytics
  console.log('\n📊 Analytics Summary:');
  const analytics = await databaseService.getAnalytics();
  console.log(`Total Emails: ${analytics.totalEmails}`);
  console.log(`Processed: ${analytics.processedEmails}`);
  console.log(`Urgent: ${analytics.urgentEmails}`);
  console.log(`Positive Sentiment: ${analytics.positiveSentiment}`);
  console.log(`Negative Sentiment: ${analytics.negativeSentiment}`);
  console.log(`Neutral Sentiment: ${analytics.neutralSentiment}`);
  
  console.log('\n🎉 Demo completed! The AI Communication Assistant is working correctly.');
  console.log('💡 Start the full application with: npm run dev');
}

runDemo().catch(console.error);
// Something specisl Comming
// added for test