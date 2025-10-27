# Hospital Immunization Tracking System

A comprehensive web application for tracking patient immunizations in a hospital setting. Built with React and featuring an attractive, responsive design.

## Features

### 🏥 Dashboard
- Real-time statistics and metrics
- Patient count, immunization tracking
- Recent activity feed
- Quick action buttons

### 👤 Patient Management
- Patient registration with comprehensive details
- Patient directory with search functionality
- Detailed patient profiles
- Contact information and medical history

### 💉 Immunization Tracking
- Complete immunization records
- Vaccine scheduling and tracking
- Due date monitoring
- Status tracking (Complete, Due Soon, Overdue)

### 🎨 Design Features
- Modern, attractive UI with gradient backgrounds
- Responsive design for all devices
- Smooth animations and transitions
- Font Awesome icons throughout
- Glass morphism effects
- Interactive cards and modals

## Components

1. **Dashboard** - Overview with statistics and recent activity
2. **Patient Registration** - Form to register new patients
3. **Patient List** - Directory of all patients with search
4. **Immunization Records** - Track and manage immunizations

## Technology Stack

- **Frontend**: React 19.2.0
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Font Awesome 6.0.0
- **Fonts**: Inter from Google Fonts

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

## Usage

### Adding a New Patient
1. Click on "Register Patient" tab
2. Fill in all required fields (marked with *)
3. Add optional information like emergency contact and medical history
4. Click "Register Patient" to save

### Viewing Patients
1. Go to "Patients" tab
2. Use the search box to find specific patients
3. Click "View Details" to see complete patient information
4. Use action buttons to edit or add immunizations

### Managing Immunizations
1. Navigate to "Immunizations" tab
2. Click "Add Immunization" to record new vaccines
3. Select patient and vaccine type
4. Set dates and status
5. View upcoming immunizations in the dashboard

## File Structure

```
client/
├── public/
│   ├── index.html          # Main HTML template
│   └── ...
├── src/
│   ├── components/
│   │   ├── Dashboard.js           # Dashboard component
│   │   ├── PatientRegistration.js # Patient registration form
│   │   ├── PatientList.js         # Patient directory
│   │   └── ImmunizationRecords.js # Immunization tracking
│   ├── App.js              # Main application component
│   ├── App.css             # Comprehensive styling
│   └── index.js            # Application entry point
└── package.json            # Dependencies and scripts
```

## Features in Detail

### Dashboard Statistics
- Total patients registered
- Total immunizations given
- Completed immunizations
- Immunizations due soon

### Patient Registration
- Full name, age, contact information
- Address and emergency contact
- Medical history and allergies
- Form validation and error handling

### Patient Directory
- Search by name, email, or phone
- Patient cards with immunization summary
- Modal for detailed patient view
- Action buttons for quick access

### Immunization Management
- Comprehensive vaccine list
- Date tracking (given and due dates)
- Status management
- Upcoming immunization alerts

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team.