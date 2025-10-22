// Test script để kiểm tra dữ liệu từ Google Sheets
import { getData } from './src/services/googleSheetService.js';

async function testGoogleSheetsData() {
  try {
    console.log('Testing Google Sheets data...');
    
    // Test Questions data
    const questions = await getData('Questions');
    console.log('Questions data:', questions);
    
    // Test specific Multiple Choice question
    const multipleChoiceQuestions = questions.filter(q => q.type === 'Multiple Choice');
    console.log('Multiple Choice questions:', multipleChoiceQuestions);
    
    // Test options parsing
    multipleChoiceQuestions.forEach(q => {
      console.log(`Question ${q.question_id}:`);
      console.log(`  Raw options: "${q.options}"`);
      console.log(`  Parsed options:`, q.options ? q.options.split(',').map(opt => opt.trim()) : []);
    });
    
  } catch (error) {
    console.error('Error testing Google Sheets:', error);
  }
}

testGoogleSheetsData();
