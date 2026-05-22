# Cr1t - The Ultimate Gaming Content Platform

Cr1t is a gamified short-form video app that combines the best of TikTok and Twitch. Build your community, share epic moments, and compete for the top spot!

## Features

### 📱 Core Pages
- **Home** - FYP (For You Page), Following, Top 10 trending videos
- **Cr1bs** - Community hub for creators and friends to post, discuss, and share
- **Upload** - Advanced video editing and upload capabilities
- **Inbox** - Notifications and messages from your community
- **Profile** - Showcase your stats, stream schedule, top games, and communities

### 🎮 Gamification System
- **Video XP** - Gain XP from likes, comments, and tips
- **Video Levels** - Videos level up as they gain XP
- **Top 10 Weekly** - Highest level videos get featured visibility
- **Profile Level** - Accumulated XP from all your videos

### 💰 Monetization
- **Tip Jars** - Support creators with tips on any video
- **XP Tracking** - See your progress in real-time

## Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: React Navigation
- **Icons**: Expo Vector Icons
- **Backend**: Firebase (to be configured)
- **Database**: Firebase Firestore (to be configured)

## Getting Started

### Prerequisites
- Node.js and npm installed
- Expo Go app on your phone
- VS Code or preferred code editor

### Installation

1. Clone this repository:
```bash
git clone https://github.com/llee47/cr1t-mobile.git
cd cr1t-mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open Expo Go on your phone and scan the QR code to test the app

## Project Structure

```
cr1t-mobile/
├── src/
│   └── screens/
│       ├── HomeScreen.js
│       ├── Cr1bsScreen.js
│       ├── UploadScreen.js
│       ├── InboxScreen.js
│       └── ProfileScreen.js
├── App.js
├── app.json
├── package.json
└── README.md
```

## Next Steps

- [ ] Set up Firebase authentication
- [ ] Create backend API for video upload
- [ ] Implement XP system and leaderboards
- [ ] Add real video playback
- [ ] Build community/Cr1bs features
- [ ] Implement tipping system
- [ ] Add user profiles and follow system
- [ ] Create notification system

## Contributing

This is a personal project. Feel free to fork and customize!

## License

MIT License - feel free to use this project however you'd like.
