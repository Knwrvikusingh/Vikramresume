# 3D Portfolio Website

A stunning 3D portfolio website built with Python Flask backend and Three.js frontend. This website allows you to showcase your resume, experience, skills, and projects with immersive 3D visual effects.

## Features

- **3D Interactive Background**: Beautiful particle systems and floating geometric shapes
- **Resume Upload**: Upload and manage your resume files (PDF, DOC, DOCX)
- **Dynamic Sections**: 
  - About Me
  - Experience Timeline
  - Skills with Proficiency Levels
  - Projects Showcase
  - Contact Information
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Real-time Editing**: Add, edit, and delete content through intuitive modals
- **Smooth Animations**: CSS and JavaScript animations for enhanced user experience
- **Modern UI/UX**: Glass morphism effects and gradient designs

## Technologies Used

### Backend
- **Python Flask**: Web framework
- **JSON**: Data storage
- **File Upload**: Resume management system

### Frontend
- **HTML5**: Structure and semantics
- **CSS3**: Styling with modern features
- **JavaScript ES6+**: Interactive functionality
- **Three.js**: 3D graphics and animations
- **Font Awesome**: Icons
- **Google Fonts**: Typography

## Installation and Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Steps

1. **Clone or download the project**
   ```bash
   cd "c:\Users\KUNWAR VIKRAM SINGH\OneDrive\Desktop\VikramResumeonporject"
   ```

2. **Create a virtual environment** (recommended)
   ```bash
   python -m venv portfolio_env
   ```

3. **Activate the virtual environment**
   ```bash
   # On Windows
   portfolio_env\Scripts\activate
   
   # On macOS/Linux
   source portfolio_env/bin/activate
   ```

4. **Install required packages**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the application**
   ```bash
   python app.py
   ```

6. **Open your browser**
   Navigate to `http://localhost:5000`

## Project Structure

```
VikramResumeonporject/
│
├── app.py                  # Flask application
├── requirements.txt        # Python dependencies
├── README.md              # Project documentation
│
├── data/
│   └── portfolio.json     # Portfolio data storage
│
├── static/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   └── js/
│       ├── main.js        # Main application logic
│       ├── portfolio.js   # Portfolio data management
│       └── three-scene.js # 3D scene setup
│
├── templates/
│   └── index.html         # Main HTML template
│
└── uploads/               # Resume file storage (created automatically)
```

## Usage Guide

### Managing Content

1. **About Section**: Click "Edit About" to update your personal information
2. **Experience**: Add your work experience with position, company, duration, and description
3. **Skills**: Add skills with proficiency levels and FontAwesome icons
4. **Projects**: Showcase your projects with descriptions, technologies, and links
5. **Resume Upload**: Upload your resume in PDF, DOC, or DOCX format

### Customization

#### Updating Personal Information
Edit the `data/portfolio.json` file or use the web interface to update your information.

#### Changing Colors and Themes
Modify the CSS variables in `static/css/style.css`:
```css
:root {
    --primary-color: #6c5ce7;
    --secondary-color: #a29bfe;
    --accent-color: #fd79a8;
    /* ... other variables */
}
```

#### Adding New 3D Effects
Modify `static/js/three-scene.js` to add new particle systems or 3D objects.

## API Endpoints

- `GET /` - Main portfolio page
- `GET /api/portfolio` - Get portfolio data
- `POST /api/upload-resume` - Upload resume file
- `POST /api/update-section` - Update portfolio section
- `GET /downloads/<filename>` - Download uploaded files

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

**Note**: Three.js requires WebGL support for 3D features.

## Performance Considerations

- 3D effects are optimized for performance
- Responsive images and lazy loading
- Minimal JavaScript bundle size
- CSS animations for smooth performance

## Deployment

### Local Development
The application runs on `http://localhost:5000` by default.

### Production Deployment
1. Set `app.run(debug=False)` in `app.py`
2. Use a production WSGI server like Gunicorn
3. Configure environment variables for security
4. Set up proper file permissions for uploads

### Environment Variables (Optional)
```bash
export FLASK_ENV=production
export SECRET_KEY=your-secret-key-here
export UPLOAD_FOLDER=uploads
```

## Security Features

- File type validation for uploads
- Secure filename handling
- CSRF protection (can be enhanced)
- File size limits

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source. Feel free to use and modify for your personal portfolio.

## Support

If you encounter any issues:
1. Check the browser console for JavaScript errors
2. Ensure all dependencies are installed
3. Verify Python version compatibility
4. Check file permissions for the uploads directory

## Future Enhancements

- User authentication system
- Multiple theme options
- Blog integration
- Contact form with email functionality
- Analytics integration
- SEO optimization
- PWA (Progressive Web App) features

---

**Created by Kunwar Vikram Singh**  
*Full Stack Developer passionate about 3D web experiences*
