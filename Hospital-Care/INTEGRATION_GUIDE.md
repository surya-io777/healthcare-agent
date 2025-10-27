# Healthcare Frontend-Backend Integration Guide

## Overview
Your React frontend is now integrated with the AWS healthcare backend using:
- **API Gateway**: `https://0irrugn2s5.execute-api.us-east-1.amazonaws.com/dev`
- **Cognito Authentication**: OAuth2 client credentials flow
- **HealthLake**: FHIR-compliant patient data storage

## Backend Integration Components

### 1. API Service (`src/services/api.js`)
- Handles Cognito authentication automatically
- Manages access tokens with refresh logic
- Provides methods for all backend endpoints:
  - `getPatient(patientId)` - Get patient details
  - `searchImmunization(patientId)` - Get immunization records
  - `getAvailableSlots(date)` - Check appointment availability
  - `bookAppointment(dateTime)` - Book appointments

### 2. Patient Search Component (`src/components/PatientSearch.js`)
- Search and display patient information
- View immunization records
- Test backend connectivity

### 3. Appointment Booking (`src/components/AppointmentBooking.js`)
- Check available appointment slots
- Book appointments for specific dates/times
- Real-time backend integration

### 4. Enhanced Chatbot (`src/components/Chatbot.js`)
- Interactive healthcare assistant
- Real-time patient data queries
- Appointment booking through chat

## Available Patients
- **Surya Prakash** (pediatric-patient-001) - Bangalore
- **Karan Kumar** (adult-patient-001) - New Delhi  
- **Sandhiya Raman** (adult-patient-002) - Mumbai
- **Abi Nath** (pediatric-patient-002) - Kolkata

## How to Use

### 1. Start the Frontend
```bash
cd Hospital-Care/client
npm start
```

### 2. Navigate Through Features
- **Home**: Original hospital website
- **Patients**: Search patient records and immunizations
- **Appointments**: Book appointments and check availability
- **Chatbot**: Interactive assistant with backend integration

### 3. Test Backend Integration

#### Via Patient Search:
1. Go to "Patients" tab
2. Select a patient from dropdown
3. Click "Search Patient"
4. View real patient data from HealthLake

#### Via Appointment Booking:
1. Go to "Appointments" tab
2. Select a future date
3. Click "Check Availability"
4. Select time slot and book

#### Via Chatbot:
1. Click chatbot icon (bottom right)
2. Try quick replies:
   - "Search patient: pediatric-patient-001"
   - "Check slots for tomorrow"
   - "Show all patients"

## Authentication Flow
1. Frontend requests access token from Cognito
2. Token automatically included in all API calls
3. API Gateway validates token
4. Lambda functions process requests
5. Data retrieved from HealthLake

## Error Handling
- Network errors are caught and displayed
- Invalid patient IDs show appropriate messages
- Token refresh happens automatically
- CORS is configured for frontend domain

## Next Steps
1. **Add patient registration form**
2. **Implement appointment history**
3. **Add doctor availability management**
4. **Integrate with payment systems**
5. **Add real-time notifications**

## Troubleshooting
- Check browser console for API errors
- Verify backend is running (CloudFormation stack active)
- Ensure patient IDs match exactly
- Check network connectivity to AWS endpoints