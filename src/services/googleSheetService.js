import axios from 'axios';

// Google Sheets API configuration
const GOOGLE_SHEETS_API_URL = 'https://sheets.googleapis.com/v4/spreadsheets';
const SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID;
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

// Create axios instance with default config
const sheetsApi = axios.create({
  baseURL: GOOGLE_SHEETS_API_URL,
  params: {
    key: API_KEY,
  },
});

/**
 * Convert sheet data to array of objects
 * @param {Array} values - Raw sheet data
 * @returns {Array} Array of objects with headers as keys
 */
const convertSheetDataToObjects = (values) => {
  if (!values || values.length === 0) return [];
  
  const headers = values[0];
  const rows = values.slice(1);
  
  console.log('Headers from Google Sheets:', headers);
  console.log('First few rows:', rows.slice(0, 3));
  
  return rows.map(row => {
    const obj = {};
    headers.forEach((header, index) => {
      obj[header] = row[index] || '';
    });
    return obj;
  });
};

/**
 * Get data from a specific sheet
 * @param {string} sheetName - Name of the sheet
 * @returns {Promise<Array>} Array of objects representing sheet rows
 */
export const getData = async (sheetName) => {
  try {
    const response = await sheetsApi.get(
      `/${SPREADSHEET_ID}/values/${sheetName}!A:Z`
    );
    
    const values = response.data.values;
    return convertSheetDataToObjects(values);
  } catch (error) {
    console.error(`Error fetching data from ${sheetName}:`, error);
    throw new Error(`Failed to fetch data from ${sheetName}`);
  }
};

/**
 * Append data to a specific sheet
 * @param {string} sheetName - Name of the sheet
 * @param {Array} rowData - Array of values to append
 * @returns {Promise<Object>} Response from Google Sheets API
 */
export const appendData = async (sheetName, rowData) => {
  try {
    const response = await sheetsApi.post(
      `/${SPREADSHEET_ID}/values/${sheetName}!A:Z:append`,
      {
        values: [rowData],
      },
      {
        params: {
          valueInputOption: 'RAW',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error(`Error appending data to ${sheetName}:`, error);
    throw new Error(`Failed to append data to ${sheetName}`);
  }
};

/**
 * Authenticate user against Users sheet
 * @param {string} username - Username to authenticate
 * @param {string} password - Password to authenticate
 * @returns {Promise<Object|null>} User object if authenticated, null otherwise
 */
export const authenticateUser = async (username, password) => {
  try {
    const users = await getData('Users');
    const user = users.find(u => u.username === username && u.password === password);
    return user || null;
  } catch (error) {
    console.error('Authentication error:', error);
    throw new Error('Authentication failed');
  }
};

/**
 * Get classes assigned to a teacher
 * @param {string} assignedClassIds - Comma-separated class IDs
 * @returns {Promise<Array>} Array of class objects
 */
export const getTeacherClasses = async (assignedClassIds) => {
  try {
    const allClasses = await getData('Classes');
    const classIdArray = assignedClassIds.split(',').map(id => id.trim());
    return allClasses.filter(cls => classIdArray.includes(cls.class_id));
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw new Error('Failed to fetch teacher classes');
  }
};

/**
 * Get students from a specific class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Array of student objects
 */
export const getStudentsByClass = async (classId) => {
  try {
    const students = await getData('Students');
    return students.filter(student => student.class_id === classId);
  } catch (error) {
    console.error('Error fetching students:', error);
    throw new Error('Failed to fetch students');
  }
};

/**
 * Get questions for a specific group
 * @param {string} groupId - Question group ID
 * @returns {Promise<Array>} Array of question objects
 */
export const getQuestionsByGroup = async (groupId) => {
  try {
    const questions = await getData('Questions');
    console.log('All questions from Google Sheets:', questions);
    
    // Debug specific question q2
    const q2 = questions.find(q => q.question_id === 'q2');
    if (q2) {
      console.log('Question q2 details:', q2);
      console.log('q2 options raw:', JSON.stringify(q2.options));
    }
    
    const filteredQuestions = questions.filter(question => question.group_id === groupId);
    console.log(`Filtered questions for group ${groupId}:`, filteredQuestions);
    return filteredQuestions;
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw new Error('Failed to fetch questions');
  }
};

/**
 * Submit survey responses
 * @param {Object} responses - Response data to submit
 * @returns {Promise<Object>} Response from Google Sheets API
 */
export const submitResponses = async (responses) => {
  try {
    const timestamp = new Date().toISOString();
    const responseRows = responses.map(response => [
      `response_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, // response_id
      response.teacher,
      response.class_id,
      response.student_id,
      response.group_id,
      response.question_id,
      response.answer,
      timestamp
    ]);
    
    // Submit all responses
    const promises = responseRows.map(row => appendData('Responses', row));
    await Promise.all(promises);
    
    return { success: true, timestamp };
  } catch (error) {
    console.error('Error submitting responses:', error);
    throw new Error('Failed to submit responses');
  }
};
