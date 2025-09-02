from flask import Flask, render_template, request, jsonify, send_from_directory, session, redirect, url_for
import os
import json
from werkzeug.utils import secure_filename
from werkzeug.security import check_password_hash, generate_password_hash
from datetime import datetime
from functools import wraps

app = Flask(__name__)
app.config['SECRET_KEY'] = 'vikram-portfolio-secret-key-2025'
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Admin credentials (you can change these)
ADMIN_USERNAME = 'admin'
ADMIN_PASSWORD_HASH = generate_password_hash('admin123')  # Change this password

# Create uploads directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs('data', exist_ok=True)

ALLOWED_EXTENSIONS = {'pdf', 'doc', 'docx'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Authentication decorator
def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin_logged_in' not in session:
            return jsonify({'error': 'Authentication required', 'redirect': '/admin-login'}), 401
        return f(*args, **kwargs)
    return decorated_function

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not session.get('admin_logged_in'):
            return jsonify({'error': 'Admin access required'}), 403
        return f(*args, **kwargs)
    return decorated_function

# Load portfolio data
def load_portfolio_data():
    try:
        with open('data/portfolio.json', 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return {
            "about": {
                "name": "Kunwar Vikram Singh",
                "title": "Full Stack Developer",
                "description": "Passionate developer with expertise in modern web technologies and 3D graphics.",
                "email": "your.email@example.com",
                "phone": "+1234567890",
                "location": "Your City, Country"
            },
            "experience": [],
            "skills": [],
            "projects": [],
            "resume_file": None
        }

def save_portfolio_data(data):
    with open('data/portfolio.json', 'w') as f:
        json.dump(data, f, indent=2)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/check-auth')
def check_auth():
    """Check if user is authenticated as admin"""
    return jsonify({
        'is_admin': session.get('admin_logged_in', False)
    })

@app.route('/admin-login')
def admin_login():
    return render_template('admin_login.html')

@app.route('/api/login', methods=['POST'])
def login():
    username = request.json.get('username')
    password = request.json.get('password')
    
    print(f"Login attempt - Username: {username}, Password provided: {'Yes' if password else 'No'}")
    print(f"Expected username: {ADMIN_USERNAME}")
    
    if username == ADMIN_USERNAME and check_password_hash(ADMIN_PASSWORD_HASH, password):
        session['admin_logged_in'] = True
        session['admin_username'] = username
        print("Login successful")
        return jsonify({'success': True, 'message': 'Login successful'})
    else:
        print("Login failed - Invalid credentials")
        return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully'})

@app.route('/api/portfolio')
def get_portfolio():
    data = load_portfolio_data()
    # Hide sensitive info for non-admin users
    if not session.get('admin_logged_in'):
        # Remove file info for public view
        data_copy = data.copy()
        data_copy['resume_file'] = None
        return jsonify(data_copy)
    return jsonify(data)

@app.route('/api/upload-resume', methods=['POST'])
@admin_required
def upload_resume():
    if 'resume' not in request.files:
        return jsonify({'error': 'No file selected'}), 400
    
    file = request.files['resume']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
        filename = timestamp + filename
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Update portfolio data
        data = load_portfolio_data()
        data['resume_file'] = filename
        save_portfolio_data(data)
        
        return jsonify({'message': 'Resume uploaded successfully', 'filename': filename})
    
    return jsonify({'error': 'Invalid file type'}), 400

@app.route('/api/update-section', methods=['POST'])
@admin_required
def update_section():
    section = request.json.get('section')
    content = request.json.get('content')
    
    if not section or not content:
        return jsonify({'error': 'Section and content are required'}), 400
    
    data = load_portfolio_data()
    
    if section in ['about', 'experience', 'skills', 'projects']:
        data[section] = content
        save_portfolio_data(data)
        return jsonify({'message': f'{section.title()} updated successfully'})
    
    return jsonify({'error': 'Invalid section'}), 400

@app.route('/downloads/<filename>')
@admin_required
def download_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
