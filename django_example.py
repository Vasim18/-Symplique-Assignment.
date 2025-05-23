"""
This is an example implementation of the reminder API using Django.

To use this in a Django project:
1. Create a Django project if you don't have one
2. Create a new app (e.g., 'reminders')
3. Add these models and views to your app
4. Configure URLs
5. Run migrations to create the database tables
"""

# models.py
from django.db import models

class Reminder(models.Model):
    NOTIFICATION_CHOICES = [
        ('sms', 'SMS'),
        ('email', 'Email'),
    ]
    
    date = models.DateField()
    time = models.TimeField()
    message = models.TextField()
    notification_type = models.CharField(max_length=10, choices=NOTIFICATION_CHOICES)
    contact_info = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Reminder on {self.date} at {self.time}"

# serializers.py
from rest_framework import serializers
from .models import Reminder

class ReminderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reminder
        fields = ['id', 'date', 'time', 'message', 'notification_type', 'contact_info', 'created_at']
        read_only_fields = ['id', 'created_at']

# views.py
from rest_framework import viewsets
from rest_framework.response import Response
from .models import Reminder
from .serializers import ReminderSerializer

class ReminderViewSet(viewsets.ModelViewSet):
    queryset = Reminder.objects.all().order_by('date', 'time')
    serializer_class = ReminderSerializer

# urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ReminderViewSet

router = DefaultRouter()
router.register(r'reminders', ReminderViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
]