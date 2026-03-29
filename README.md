# Digital Credit Record System (CrediLedger)

A comprehensive web-based application designed to streamline credit management between Money Lenders and Borrowers. This system digitizes the traditional ledger process, providing real-time updates, transparency, and efficient record-keeping.

## Features

### 🏦 For Money Lenders
- **Dashboard**: Overview of total loans, active borrowers, and daily collection stats.
- **Borrower Management**: Add, edit, and view borrower profiles.
- **Loan Management**: Create new loans and renew existing ones (Reloan).
- **Daily Collection**: "Money Entry" interface for quick recording of daily repayments.
- **Reports**: Generate and view transaction reports.
- **Real-time Notifications**: Automatically notify borrowers upon payment recording.

### 👤 For Borrowers
- **Personal Dashboard**: View remaining balance, total loan amount, and progress bar.
- **Transaction History**: Access detailed records of all payments and loans.
- **Notifications**: Receive real-time alerts for payments and system messages.
- **Mobile-First Design**: Optimized for easy access on mobile devices.

## Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend/Database**: Firebase Firestore (NoSQL)
- **Authentication**: Firebase Authentication
- **Hosting**: Firebase Hosting

## Project Structure
- `auth/`: Login and authentication pages.
- `ml/`: Money Lender interface (Dashboard, Money Entry, Reports, etc.).
- `borrower/`: Borrower interface (Home, Payments, Notifications).
- `js/`: Shared JavaScript logic and Firebase configuration.
- `css/`: Global styles.

## Setup & Deployment

### Prerequisites
- Node.js and npm installed.
- Firebase CLI installed globally (`npm install -g firebase-tools`).

### Local Development
1. Clone the repository.
2. Ensure you have a valid `firebase.js` configuration in `js/firebase.js`.
3. Open `auth/login.html` in your browser or serve using a local server (e.g., Live Server).

### Deployment (Firebase Hosting)
1. Initialize Firebase in the project root:
   ```bash
   firebase login
   firebase init hosting
   ```
2. Deploy to live site:
   ```bash
   firebase deploy
   ```
