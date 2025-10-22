# Google Sheet Setup Guide

## Required Sheet Structure

Create a Google Sheet with exactly these sheet names and column structures:

### Sheet 1: "Users"
| A: username | B: password | C: teacher_name | D: assigned_class_ids |
|-------------|-------------|-----------------|----------------------|
| teacher1    | pass123     | John Smith      | class1,class2        |
| teacher2    | pass456     | Jane Doe        | class2,class3        |

### Sheet 2: "Classes"
| A: class_id | B: class_name |
|-------------|---------------|
| class1      | Room A        |
| class2      | Room B        |
| class3      | Room C        |

### Sheet 3: "Students"
| A: student_id | B: student_name | C: class_id |
|---------------|----------------|-------------|
| student1      | Alice Johnson  | class1      |
| student2      | Bob Smith      | class1      |
| student3      | Carol Davis    | class2      |
| student4      | David Wilson   | class2      |

### Sheet 4: "QuestionGroups"
| A: group_id | B: group_name        |
|-------------|----------------------|
| group1      | Communication        |
| group2      | Social Interaction   |
| group3      | Attention            |
| group4      | Behavior             |
| group5      | Emotion              |
| group6      | Learning             |

### Sheet 5: "Questions"
| A: question_id | B: group_id | C: question_text | D: type | E: options |
|----------------|-------------|-----------------|---------|------------|
| q1             | group1      | Does the student respond when called by name? | Yes/No | |
| q2             | group1      | How often does the student initiate conversation? | Multiple Choice | Daily,Weekly,Rarely,Never |
| q3             | group1      | Additional communication observations | Free Text | |
| q4             | group2      | Does the student make eye contact during interactions? | Yes/No | |
| q5             | group2      | How does the student interact with peers? | Multiple Choice | Actively,Passively,Avoids,Variable |
| q6             | group2      | Social interaction notes | Free Text | |
| q7             | group3      | Can the student focus on tasks for 5+ minutes? | Yes/No | |
| q8             | group3      | What distracts the student most? | Multiple Choice | Noise,Visual,Social,Other |
| q9             | group3      | Attention-related observations | Free Text | |
| q10            | group4      | Does the student follow classroom rules? | Yes/No | |
| q11            | group4      | How does the student handle transitions? | Multiple Choice | Smoothly,With difficulty,Resists,Variable |
| q12            | group4      | Behavior management notes | Free Text | |
| q13            | group5      | Does the student express emotions appropriately? | Yes/No | |
| q14            | group5      | What triggers emotional responses? | Multiple Choice | Changes,Frustration,Social situations,Other |
| q15            | group5      | Emotional regulation observations | Free Text | |
| q16            | group6      | Does the student participate in learning activities? | Yes/No | |
| q17            | group6      | What learning style works best? | Multiple Choice | Visual,Auditory,Kinesthetic,Mixed |
| q18            | group6      | Learning progress notes | Free Text | |

### Sheet 6: "Responses"
| A: response_id | B: teacher | C: class_id | D: student_id | E: group_id | F: question_id | G: answer | H: timestamp |
|----------------|------------|-------------|--------------|-------------|---------------|-----------|--------------|
| (Leave empty - will be auto-generated) | | | | | | | |

## Important Notes:

1. **Sheet Names**: Must match exactly (case-sensitive)
2. **Column Headers**: Must be in row 1
3. **Data Types**: 
   - Yes/No questions: Answer with "Yes" or "No"
   - Multiple Choice: Use exact options from the options column
   - Free Text: Any text response
4. **Permissions**: Make sure the Google account with the API key has edit access to the sheet
5. **API Access**: Enable Google Sheets API in Google Cloud Console

## Sample Data for Testing:

You can copy the sample data above to test the application. Make sure to:
- Replace "teacher1" and "pass123" with your test credentials
- Update assigned_class_ids to match your class IDs
- Add more students and questions as needed
