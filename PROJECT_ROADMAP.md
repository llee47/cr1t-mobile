# Cr1t - Development Roadmap

## Project Overview
Cr1t is a gamified short-form video app combining TikTok's FYP with Twitch's community features and Discord-like Cr1bs (communities).

## Core Features

### 📱 Pages/Tabs
1. **Home Tab**
   - FYP (For You Page) - infinite scroll of videos
   - Following - videos from followed creators
   - Top 10 - highest level videos from the week
   - Tip jars on all videos

2. **Cr1bs Tab** (Communities)
   - Create/join communities
   - Post updates and discussions
   - Community feed
   - Member management

3. **Upload Tab**
   - Basic video editing
   - Upload and publish videos

4. **Inbox Tab** (Notifications)
   - Likes, comments, tips
   - Follow notifications
   - Community alerts

5. **Profile Tab**
   - Stream schedule
   - Top games played
   - Cr1bs joined
   - Followers/Following
   - User stats and level

### 🎮 Gamification System
- **Video XP**: Earned from likes (+1), comments (+2), tips (+variable)
- **Video Level**: Increases as XP accumulates (e.g., every 10 XP = +1 level)
- **Top 10 Weekly**: Highest level videos featured
- **Profile Level**: Sum of all video XP
- **Leaderboards**: Global and community-based

### 💰 Monetization
- **Tip Jars**: Support creators with variable tips
- **XP Tracking**: Real-time progress visibility

## Tech Stack
- **Frontend**: React Native + Expo
- **State Management**: Context API / Redux (TBD)
- **Backend**: Firebase
- **Database**: Firestore
- **Authentication**: Firebase Auth
- **Storage**: Firebase Storage (for videos)

## Development Phases

### Phase 1: Core UI & Navigation ✅
- [x] Set up React Native + Expo
- [x] Configure bottom tab navigation
- [ ] Create all screen components
- [ ] Basic styling and layout

### Phase 2: User Authentication
- [ ] Firebase setup
- [ ] Sign up / Login screens
- [ ] User profile creation

### Phase 3: Video Upload & Storage
- [ ] Video picker/camera integration
- [ ] Basic video editing UI
- [ ] Firebase Storage integration
- [ ] Upload progress tracking

### Phase 4: Home Feed
- [ ] FYP infinite scroll
- [ ] Following feed
- [ ] Video components with players
- [ ] Like/comment buttons

### Phase 5: Gamification System
- [ ] XP calculation logic
- [ ] Video leveling system
- [ ] Profile leveling
- [ ] Leaderboards

### Phase 6: Tip System
- [ ] Tip jar UI
- [ ] Payment integration (Stripe/PayPal)
- [ ] Tip notifications

### Phase 7: Cr1bs (Communities)
- [ ] Create/join communities
- [ ] Community feed
- [ ] Posts and discussions
- [ ] Member management

### Phase 8: Profile & User Features
- [ ] Complete profile UI
- [ ] Stream schedule management
- [ ] Follow/unfollow system
- [ ] User stats dashboard

### Phase 9: Inbox/Notifications
- [ ] Real-time notifications
- [ ] Notification types
- [ ] Push notifications

### Phase 10: Polish & Launch
- [ ] Testing
- [ ] Performance optimization
- [ ] Bug fixes
- [ ] App store preparation

## Database Structure (Firestore)
```
users/
  - {userId}
    - email, username, avatar
    - profileLevel, totalXP
    - followers, following
    - streamSchedule, topGames
    - cr1bsJoined

videos/
  - {videoId}
    - creatorId, title, description
    - videoUrl, thumbnail
    - level, xp
    - likes, comments, tips
    - createdAt, topRanking

cr1bs/
  - {cr1bId}
    - name, description, members
    - posts, discussions
    - createdBy, createdAt

leaderboards/
  - weekly/
    - {videoId}: level
  - global/
    - {userId}: profileLevel
```

## Getting Started Checklist
- [ ] Install dependencies: `npm install`
- [ ] Set up Firebase project
- [ ] Create screen components
- [ ] Implement navigation
- [ ] Start building features phase by phase
