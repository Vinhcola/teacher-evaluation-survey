# Teacher Evaluation Survey (Kindergarten)

A responsive web application for kindergarten teachers to evaluate students on autism-related behaviors using Google Sheets as the backend database.

## 🚀 Features

- **Secure Login**: Authentication against Google Sheets "Users" table
- **Dynamic Dashboard**: Load classes, students, and question groups from Google Sheets
- **Flexible Question Types**: Support for Yes/No, Multiple Choice, and Free Text questions
- **Mobile Responsive**: Optimized for both desktop and mobile devices
- **Real-time Data**: Direct integration with Google Sheets API v4

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + TailwindCSS
- **State Management**: TanStack React Query
- **Routing**: React Router DOM
- **Backend**: Google Sheets API v4
- **HTTP Client**: Axios
- **Deployment**: Vercel-ready

## 📋 Prerequisites

1. **Google Cloud Console Account**
2. **Google Sheet** with the required structure (see below)
3. **Node.js** (v16 or higher)
4. **npm** or **yarn**

## 🗂️ Google Sheet Structure

Create a Google Sheet with the following sheets and columns:

### 1. Users
| username | password | teacher_name | assigned_class_ids |
|----------|----------|--------------|-------------------|
| teacher1 | pass123  | John Smith   | class1,class2     |

### 2. Classes
| class_id | class_name |
|----------|------------|
| class1   | Room A     |
| class2   | Room B     |

### 3. Students
| student_id | student_name | class_id |
|------------|--------------|----------|
| student1   | Alice        | class1   |
| student2   | Bob          | class1   |

### 4. QuestionGroups
| group_id | group_name        |
|----------|-------------------|
| group1   | Communication     |
| group2   | Social Interaction|
| group3   | Attention         |
| group4   | Behavior          |
| group5   | Emotion           |
| group6   | Learning          |

### 5. Questions
| question_id | group_id | question_text                    | type           | options                    |
|-------------|----------|---------------------------------|----------------|----------------------------|
| q1          | group1   | Does the student respond to name?| Yes/No         |                            |
| q2          | group1   | How often does student speak?    | Multiple Choice| Daily,Weekly,Rarely,Never  |
| q3          | group1   | Additional comments              | Free Text      |                            |

### 6. Responses
| response_id | teacher | class_id | student_id | group_id | question_id | answer | timestamp |
|-------------|---------|----------|------------|----------|-------------|--------|-----------|
| (auto-generated) | teacher1 | class1 | student1 | group1 | q1 | Yes | 2024-01-01T10:00:00Z |

## ⚙️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd teacher-evaluation-survey
npm install
```

### 2. Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Google Sheets API**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy your API key

### 3. Google Sheet Setup

1. Create a new Google Sheet with the structure above
2. Share the sheet with your Google account (make sure you have edit access)
3. Copy the Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`

### 4. Environment Configuration

1. Copy `env.example` to `.env`:
```bash
cp env.example .env
```

2. Update `.env` with your credentials:
```env
VITE_GOOGLE_SHEET_ID=your_actual_sheet_id
VITE_GOOGLE_API_KEY=your_actual_api_key
```

### 5. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- **Desktop**: Full-width layout with sidebar
- **Tablet**: Stacked layout with touch-friendly controls
- **Mobile**: Single-column layout with large buttons

## 🔐 Authentication

- Teachers log in using credentials stored in the Google Sheet "Users" table
- Session is maintained using localStorage
- Automatic redirect to login if not authenticated

## 📊 Data Flow

1. **Login**: Validate against "Users" sheet
2. **Load Classes**: Fetch teacher's assigned classes
3. **Load Students**: Fetch students for selected class
4. **Load Questions**: Fetch questions for selected group
5. **Submit**: Save responses to "Responses" sheet

## 🚀 Deployment (Vercel)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `VITE_GOOGLE_SHEET_ID`
   - `VITE_GOOGLE_API_KEY`
4. Deploy!

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── components/
│   └── QuestionForm.jsx      # Dynamic question rendering
├── pages/
│   ├── Login.jsx            # Authentication page
│   └── Dashboard.jsx        # Main evaluation interface
├── services/
│   └── googleSheetService.js # Google Sheets API integration
├── App.jsx                  # Main app with routing
├── main.jsx                 # App entry point
└── index.css                # TailwindCSS styles
```

## 🔧 Customization

### Adding New Question Types

1. Update the `renderQuestionInput` function in `QuestionForm.jsx`
2. Add the new type to your Google Sheet "Questions" table
3. Update the `type` column values

### Styling

The app uses TailwindCSS with custom components:
- `.btn-primary` - Primary buttons
- `.btn-secondary` - Secondary buttons
- `.input-field` - Form inputs
- `.card` - Content containers

## 🐛 Troubleshooting

### Common Issues

1. **"Failed to fetch data"**: Check your Google API key and Sheet ID
2. **"Authentication failed"**: Verify user credentials in Google Sheet
3. **CORS errors**: Ensure your API key has proper permissions

### Debug Mode

Enable debug logging by adding to `.env`:
```env
VITE_DEBUG=true
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support, please create an issue in the GitHub repository or contact the development team.