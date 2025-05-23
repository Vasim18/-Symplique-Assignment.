import React, { useState } from 'react';
import { Check, Clock, Mail, MessageSquare, Send, Smartphone } from 'lucide-react';
import axios from 'axios';
import { addDays, format } from 'date-fns';
import { NotificationType, Reminder } from '../types';

const ReminderForm: React.FC = () => {
  const tomorrow = addDays(new Date(), 1);
  const defaultTime = format(new Date().setHours(9, 0, 0, 0), 'HH:mm');
  
  const [date, setDate] = useState(format(tomorrow, 'yyyy-MM-dd'));
  const [time, setTime] = useState(defaultTime);
  const [message, setMessage] = useState('');
  const [notificationType, setNotificationType] = useState<NotificationType>('sms');
  const [contactInfo, setContactInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    const reminderData: Reminder = {
      date,
      time,
      message,
      notificationType,
      contactInfo
    };
    
    try {
      await axios.post('http://localhost:3001/api/reminders', reminderData);
      setSuccess(true);
      // Reset form after success
      setTimeout(() => {
        setMessage('');
        setContactInfo('');
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Failed to create reminder. Please try again.');
      console.error('Error creating reminder:', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const isFormValid = date && time && message && contactInfo;
  
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create a Reminder</h2>
      
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center animate-fade-in">
          <Check className="mr-2 flex-shrink-0" size={20} />
          <span>Your reminder has been successfully scheduled!</span>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Clock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="date"
                id="date"
                name="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={format(new Date(), 'yyyy-MM-dd')}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
              Time
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Clock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="time"
                id="time"
                name="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>
          </div>
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Reminder Message
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-start pt-2 pointer-events-none">
              <MessageSquare className="h-5 w-5 text-gray-400" />
            </div>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your reminder message here..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
              required
            />
          </div>
        </div>
        
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">
            How would you like to be reminded?
          </span>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setNotificationType('sms')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 border rounded-md transition-all ${
                notificationType === 'sms'
                  ? 'bg-purple-50 border-purple-300 text-purple-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Smartphone size={20} />
              <span>SMS</span>
            </button>
            <button
              type="button"
              onClick={() => setNotificationType('email')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 border rounded-md transition-all ${
                notificationType === 'email'
                  ? 'bg-purple-50 border-purple-300 text-purple-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Mail size={20} />
              <span>Email</span>
            </button>
          </div>
        </div>
        
        <div>
          <label htmlFor="contactInfo" className="block text-sm font-medium text-gray-700 mb-1">
            {notificationType === 'sms' ? 'Phone Number' : 'Email Address'}
          </label>
          <input
            type={notificationType === 'sms' ? 'tel' : 'email'}
            id="contactInfo"
            name="contactInfo"
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            placeholder={notificationType === 'sms' ? 'Enter your phone number' : 'Enter your email address'}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={!isFormValid || isSubmitting}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 border border-transparent rounded-md shadow-sm text-white bg-purple-600 ${
            isFormValid && !isSubmitting
              ? 'hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500'
              : 'opacity-70 cursor-not-allowed'
          } transition-all duration-200`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            <>
              <Send size={20} />
              Schedule Reminder
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ReminderForm;