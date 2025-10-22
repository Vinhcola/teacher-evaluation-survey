import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import QuestionForm from '../components/QuestionForm';
import { 
  getTeacherClasses, 
  getStudentsByClass, 
  getData, 
  submitResponses 
} from '../services/googleSheetService';

const Dashboard = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [user, setUser] = useState(null);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load user from localStorage on component mount
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  // Fetch teacher's classes
  const { data: teacherClasses = [], isLoading: classesLoading } = useQuery({
    queryKey: ['teacherClasses', user?.assigned_class_ids],
    queryFn: () => getTeacherClasses(user?.assigned_class_ids || ''),
    enabled: !!user?.assigned_class_ids,
  });

  // Fetch students for selected class
  const { data: students = [], isLoading: studentsLoading } = useQuery({
    queryKey: ['students', selectedClass],
    queryFn: () => getStudentsByClass(selectedClass),
    enabled: !!selectedClass,
  });

  // Fetch question groups
  const { data: questionGroups = [], isLoading: groupsLoading } = useQuery({
    queryKey: ['questionGroups'],
    queryFn: () => getData('QuestionGroups'),
  });

  // Reset dependent selections when parent selection changes
  useEffect(() => {
    setSelectedStudent('');
    setSelectedGroup('');
  }, [selectedClass]);

  useEffect(() => {
    setSelectedGroup('');
  }, [selectedStudent]);

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
  };

  const handleStudentChange = (e) => {
    setSelectedStudent(e.target.value);
  };

  const handleGroupChange = (e) => {
    setSelectedGroup(e.target.value);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleSubmitAnswers = async (answers) => {
    if (!user || !selectedClass || !selectedStudent || !selectedGroup) {
      alert('Please make sure all selections are made.');
      return;
    }

    setIsSubmitting(true);
    try {
      const student = students.find(s => s.student_id === selectedStudent);
      const group = questionGroups.find(g => g.group_id === selectedGroup);
      
      const responses = Object.entries(answers).map(([questionId, answer]) => ({
        teacher: user.username,
        class_id: selectedClass,
        student_id: selectedStudent,
        group_id: selectedGroup,
        question_id: questionId,
        answer: answer,
      }));

      await submitResponses(responses);
      
      // Show success message
      alert(`Evaluation submitted successfully for ${student?.student_name} in ${group?.group_name}!`);
      
      // Reset form
      setSelectedGroup('');
      setSelectedStudent('');
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries(['students']);
      
    } catch (error) {
      console.error('Error submitting answers:', error);
      alert('Failed to submit evaluation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 text-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const selectedStudentData = students.find(s => s.student_id === selectedStudent);
  const selectedGroupData = questionGroups.find(g => g.group_id === selectedGroup);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-soft border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-glow">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Teacher Evaluation Dashboard
                </h1>
                <p className="text-gray-600 font-medium">
                  Welcome back, {user.teacher_name}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Logged in as</p>
                <p className="text-sm font-medium text-gray-900">{user.username}</p>
              </div>
              <button
                onClick={handleLogout}
                className="btn-secondary flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Selection Panel */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8 shadow-medium">
              <div className="card-header">
                <h2 className="card-title">Evaluation Setup</h2>
                <p className="card-subtitle">Configure your assessment</p>
              </div>
              
              <div className="space-y-6">
                {/* Class Selection */}
                <div className="form-group">
                  <label className="form-label">
                    Select Class
                  </label>
                  <select
                    value={selectedClass}
                    onChange={handleClassChange}
                    className="input-field"
                    disabled={classesLoading}
                  >
                    <option value="">Choose a class...</option>
                    {teacherClasses.map((cls) => (
                      <option key={cls.class_id} value={cls.class_id}>
                        {cls.class_name}
                      </option>
                    ))}
                  </select>
                  {classesLoading && (
                    <p className="text-sm text-gray-500 mt-2 flex items-center">
                      <div className="spinner w-4 h-4 mr-2"></div>
                      Loading classes...
                    </p>
                  )}
                </div>

                {/* Student Selection */}
                <div className="form-group">
                  <label className="form-label">
                    Select Student
                  </label>
                  <select
                    value={selectedStudent}
                    onChange={handleStudentChange}
                    className="input-field"
                    disabled={!selectedClass || studentsLoading}
                  >
                    <option value="">Choose a student...</option>
                    {students.map((student) => (
                      <option key={student.student_id} value={student.student_id}>
                        {student.student_name}
                      </option>
                    ))}
                  </select>
                  {studentsLoading && selectedClass && (
                    <p className="text-sm text-gray-500 mt-2 flex items-center">
                      <div className="spinner w-4 h-4 mr-2"></div>
                      Loading students...
                    </p>
                  )}
                </div>

                {/* Question Group Selection */}
                <div className="form-group">
                  <label className="form-label">
                    Select Question Group
                  </label>
                  <select
                    value={selectedGroup}
                    onChange={handleGroupChange}
                    className="input-field"
                    disabled={!selectedStudent || groupsLoading}
                  >
                    <option value="">Choose a group...</option>
                    {questionGroups.map((group) => (
                      <option key={group.group_id} value={group.group_id}>
                        {group.group_name}
                      </option>
                    ))}
                  </select>
                  {groupsLoading && (
                    <p className="text-sm text-gray-500 mt-2 flex items-center">
                      <div className="spinner w-4 h-4 mr-2"></div>
                      Loading question groups...
                    </p>
                  )}
                </div>

                {/* Selection Summary */}
                {selectedStudentData && selectedGroupData && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 shadow-soft">
                    <div className="flex items-center mb-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-green-900">Ready to Evaluate</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-green-800">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">Student:</span>
                        <span className="ml-2">{selectedStudentData.student_name}</span>
                      </div>
                      <div className="flex items-center text-sm text-green-800">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">Group:</span>
                        <span className="ml-2">{selectedGroupData.group_name}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Question Form */}
          <div className="lg:col-span-2">
            <QuestionForm
              selectedGroup={selectedGroupData}
              onSubmit={handleSubmitAnswers}
              isLoading={isSubmitting}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
