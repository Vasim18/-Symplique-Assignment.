"""
This is an example implementation of the reminder API using Flask and SQLAlchemy.

To use this:
1. Install dependencies: flask, flask-sqlalchemy, flask-cors
2. Run this file directly
"""

from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Configure SQLite database
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'reminders.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Define Reminder model
class Reminder(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    time = db.Column(db.String(5), nullable=False)
    message = db.Column(db.Text, nullable=False)
    notification_type = db.Column(db.String(10), nullable=False)
    contact_info = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'date': self.date,
            'time': self.time,
            'message': self.message,
            'notificationType': self.notification_type,
            'contactInfo': self.contact_info,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

# Create database tables
with app.app_context():
    db.create_all()

# Routes
@app.route('/api/reminders', methods=['POST'])
def create_reminder():
    data = request.json
    
    # Validate required fields
    required_fields = ['date', 'time', 'message', 'notificationType', 'contactInfo']
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'{field} is required'}), 400
    
    # Create new reminder
    reminder = Reminder(
        date=data['date'],
        time=data['time'],
        message=data['message'],
        notification_type=data['notificationType'],
        contact_info=data['contactInfo']
    )
    
    db.session.add(reminder)
    db.session.commit()
    
    return jsonify(reminder.to_dict()), 201

@app.route('/api/reminders', methods=['GET'])
def get_reminders():
    reminders = Reminder.query.order_by(Reminder.date, Reminder.time).all()
    return jsonify([reminder.to_dict() for reminder in reminders])

if __name__ == '__main__':
    app.run(debug=True, port=3001)