# 🚀 Quick Reference Guide

## Project Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 📂 File Locations

| File | Location | Purpose |
|------|----------|---------|
| Player Component | `src/components/Player.js` | Individual player card |
| PlayersList Component | `src/components/PlayersList.js` | List of all players |
| Players Data | `src/data/players.js` | Player information array |
| Main App | `src/App.js` | Root component |
| Player Styles | `src/components/Player.css` | Player card CSS |

## 🎯 Key Features

### 1. Component Structure
```
App.js (Root)
  └── PlayersList.js
       └── Player.js (repeated for each player)
```

### 2. Data Flow
```
players.js (data) → PlayersList.js → Player.js (props)
```

### 3. Props Used
- `name`: Player's name
- `team`: Current team
- `nationality`: Player's country
- `jerseyNumber`: Jersey number
- `age`: Player's age
- `imageUrl`: Player's photo URL

## 🔧 How to Customize

### Add a New Player
Edit `src/data/players.js`:
```javascript
{
  name: "New Player",
  team: "Team Name",
  nationality: "Country",
  jerseyNumber: 10,
  age: 25,
  imageUrl: "url-here"
}
```

### Change Styles
Edit `src/components/Player.js` (inline styles)
or `src/components/Player.css` (CSS styles)

### Modify Layout
Edit `src/components/PlayersList.js` - change the container styles

## 📚 React Concepts Used

1. ✅ **Functional Components**
2. ✅ **Props Destructuring**
3. ✅ **Array.map()**
4. ✅ **Spread Operator (...)**
5. ✅ **Default Props**
6. ✅ **React Bootstrap**
7. ✅ **Inline Styling**
8. ✅ **Component Organization**

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Images not showing | Check internet connection or use local images |
| Cards not styled | Ensure Bootstrap is imported in App.js |
| Can't start app | Run `npm install` first |
| Port 3000 in use | Close other apps or change port |

## 📞 Need Help?

Check `README.md` for detailed documentation!
