import { useState, useEffect } from 'react';
import { getQuestionsByGroup } from '../services/googleSheetService';

const QuestionForm = ({ selectedGroup, onSubmit, isLoading }) => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  useEffect(() => {
    if (selectedGroup) {
      loadQuestions();
    }
  }, [selectedGroup]);

  const loadQuestions = async () => {
    setIsLoadingQuestions(true);
    try {
      const questionsData = await getQuestionsByGroup(selectedGroup.group_id);
      setQuestions(questionsData);
      
      // Initialize answers object
      const initialAnswers = {};
      questionsData.forEach(q => {
        initialAnswers[q.question_id] = '';
      });
      setAnswers(initialAnswers);
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if all questions are answered
    const unansweredQuestions = questions.filter(q => !answers[q.question_id]);
    if (unansweredQuestions.length > 0) {
      alert('Please answer all questions before submitting.');
      return;
    }

    onSubmit(answers);
  };

  const renderQuestionInput = (question) => {
    const { question_id, type, options } = question;
    const value = answers[question_id] || '';

    switch (type) {
      case 'Yes/No':
        return (
          <div className="radio-group">
            <div className="grid grid-cols-2 gap-3">
              <label className={`radio-item ${value === 'Yes' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name={question_id}
                  value="Yes"
                  checked={value === 'Yes'}
                  onChange={(e) => handleAnswerChange(question_id, e.target.value)}
                  className="radio-input"
                />
                <span className="radio-label">Yes</span>
              </label>
              <label className={`radio-item ${value === 'No' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name={question_id}
                  value="No"
                  checked={value === 'No'}
                  onChange={(e) => handleAnswerChange(question_id, e.target.value)}
                  className="radio-input"
                />
                <span className="radio-label">No</span>
              </label>
            </div>
          </div>
        );

      case 'Multiple Choice':
        const optionList = options ? options.split(',').map(opt => opt.trim()) : [];
        console.log(`Question ${question_id} options:`, options);
        console.log(`Parsed option list:`, optionList);
        return (
          <select
            value={value}
            onChange={(e) => handleAnswerChange(question_id, e.target.value)}
            className="input-field"
          >
            <option value="">Select an option...</option>
            {optionList.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'Free Text':
        return (
          <textarea
            value={value}
            onChange={(e) => handleAnswerChange(question_id, e.target.value)}
            className="input-field min-h-[120px] resize-y"
            placeholder="Enter your detailed response..."
            rows={5}
          />
        );

      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleAnswerChange(question_id, e.target.value)}
            className="input-field"
            placeholder="Enter your answer..."
          />
        );
    }
  };

  if (isLoadingQuestions) {
    return (
      <div className="card shadow-medium">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="spinner w-8 h-8 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading questions...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!selectedGroup || questions.length === 0) {
    return (
      <div className="card shadow-medium">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Questions Available</h3>
          <p className="text-gray-500">Please select a question group to view questions.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-medium fade-in">
      <div className="card-header">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h2 className="card-title">{selectedGroup.group_name}</h2>
            <p className="card-subtitle">Please answer all questions below</p>
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-blue-800 text-sm font-medium">
              Your responses will be saved for evaluation and analysis.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {questions.map((question, index) => (
          <div key={question.question_id} className="question-card">
            <div className="question-title">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-lg text-sm font-semibold mr-3">
                {index + 1}
              </span>
              {question.question_text}
            </div>
            <div className="question-description">
              {renderQuestionInput(question)}
            </div>
          </div>
        ))}

        <div className="pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="text-sm text-gray-500">
              <span className="font-medium">{questions.length}</span> questions to complete
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-success text-lg py-4 px-8 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="spinner w-5 h-5 mr-3"></div>
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Submit Evaluation
                </span>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default QuestionForm;
