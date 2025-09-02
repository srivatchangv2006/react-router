# ⏰ Countdown Timer App

A simple, clean, and functional countdown timer web application built with React.

## 🌐 Live Demo
**Try it out:** [https://countdown-timer-ecru-pi.vercel.app/](https://countdown-timer-ecru-pi.vercel.app/)

## ✨ Features

- **Set Custom Time**: Input hours, minutes, and seconds
- **Start/Stop Control**: Start, pause, and reset the timer
- **Real-time Display**: Live countdown with HH:MM:SS format
- **Clean Interface**: Minimal, user-friendly design
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Status Indicators**: Shows timer state (running, paused, finished)

## 🛠️ Technologies Used

- **React 19** - Modern React with hooks
- **JavaScript (ES6+)** - Modern JavaScript features
- **CSS3** - Clean, minimal styling
- **Vite** - Fast build tool and development server

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/srivatchangv2006/countdown-timer.git
   cd countdown-timer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📱 How to Use

1. **Set Timer**: Enter the desired hours, minutes, and seconds
2. **Click "Set Timer"**: Confirm your time selection
3. **Start Countdown**: Click the "▶️ Start" button
4. **Control**: Use "⏸️ Stop" to pause or "🔄 Reset" to restart
5. **Monitor**: Watch the countdown in real-time

## 🏗️ Project Structure

```
countdown-timer/
├── src/
│   ├── components/
│   │   ├── TimeSetter.jsx      # Time input component
│   │   ├── TimerDisplay.jsx    # Countdown display
│   │   └── ControlButtons.jsx  # Control buttons
│   ├── App.jsx                 # Main application
│   ├── App.css                 # Styling
│   └── main.jsx                # Entry point
├── public/
├── package.json
└── README.md
```

## 🔧 Key Components

- **TimeSetter**: Handles time input and validation
- **TimerDisplay**: Shows countdown and status
- **ControlButtons**: Manages timer controls
- **App**: Main component with timer logic and state management

## 🌟 Features in Detail

### Time Input
- Hours: 0-99
- Minutes: 0-59
- Seconds: 0-59
- Input validation and formatting

### Timer Controls
- Start: Begins countdown
- Stop: Pauses countdown
- Reset: Returns to original time
- Smart button states (disabled when appropriate)

### Display
- Large, readable time format (HH:MM:SS)
- Status messages with emojis
- Visual feedback for different states

## 🚀 Deployment

This app is deployed on:
- **Vercel**: [https://countdown-timer-ecru-pi.vercel.app/](https://countdown-timer-ecru-pi.vercel.app/)
- **GitHub Pages**: [https://srivatchangv2006.github.io/countdown-timer/](https://srivatchangv2006.github.io/countdown-timer/)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Sudharsan** - [GitHub Profile](https://github.com/srivatchangv2006)

---

⭐ **Star this repository if you found it helpful!**
