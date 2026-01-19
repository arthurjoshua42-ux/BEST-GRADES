# BEST GRADES PHONICS APP - Complete Setup Guide

## ✅ What's Been Completed

### 1. Admin UID
- **Changed from:** `guest-uid-demo`
- **Changed to:** `admin`
- **Effect:** Full content editing permissions enabled

### 2. Sir Joshua Voice Configuration
- **Voice Type:** Male, soft-spoken
- **Accent:** Ghanaian English (en-GH)
- **Speech Rate:** 0.7 (slower for clarity)
- **Pitch:** 1.1 (gentle, soft tone)
- **File:** `index.html` lines 2350-2365

### 3. ChatGPT Integration
- **Mode:** Hybrid (tries ChatGPT, falls back to local AI)
- **Default Behavior:** Works immediately without setup
- **OpenAI Support:** Ready for API key configuration
- **Server Proxy:** Configured at `/api/openai`

---

## 📋 How to Use Right Now

The app is **fully functional** in Hybrid Mode without any additional setup:

1. **Open the app** in your browser
2. **Admin Settings** will use Hybrid Mode by default
3. **Sir Joshua** will provide smart responses
4. **Voice** will be male, soft-spoken, with Ghanaian accent

---

## 🚀 Optional: Enable Full ChatGPT (Server-Side)

### Prerequisites
- Node.js 14+ ([Download](https://nodejs.org/))
- OpenAI API Key ([Get one](https://platform.openai.com/api-keys))

### Steps

1. **Install Node.js**
   - Download and install from https://nodejs.org/
   - Restart PowerShell after installation

2. **Configure OpenAI API Key**
   - Open `server/.env`
   - Replace `sk-your-api-key-here` with your actual API key:
     ```
     OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
     PORT=5173
     ```

3. **Install Dependencies**
   ```powershell
   cd "c:\Users\JOSHUA CATALYST CONT\OneDrive\Desktop\AJ'S GIFT FOR CATALYST\BEST GRADES\APP\server"
   npm install
   ```

4. **Start the Server**
   ```powershell
   npm start
   ```
   Expected output:
   ```
   OpenAI proxy server listening on http://localhost:5173
   ```

5. **Test the App**
   - Open the app in browser
   - Go to Admin Settings
   - Sir Joshua will now use ChatGPT for all responses

---

## 🔧 Alternative: Client-Side API Key (Simpler)

If you don't want to run a server:

1. **Open the app**
2. **Go to Admin Settings** (bottom right)
3. **Find "OpenAI API Key" field**
4. **Paste your API key** (sk-...)
5. **Click "Save Key"**
6. **Switch mode to "OpenAI Only"** for best results

---

## 📁 Key Files Modified

| File | Change |
|------|--------|
| `index.html` (line 791) | UID: `admin` |
| `index.html` (line 2092) | Default mode: `hybrid` |
| `index.html` (line 2350-2365) | Voice: Ghanaian male, soft-spoken |
| `server/.env` | OpenAI API key placeholder |

---

## 🎯 Current Features

✅ Admin access for content editing
✅ Sir Joshua with male Ghanaian accent voice
✅ Hybrid AI mode (ChatGPT + Local fallback)
✅ Voice input/output (Web Speech API)
✅ Tutor mode with lesson context
✅ Persistent conversation history
✅ Settings persistence (localStorage)

---

## 🐛 Troubleshooting

**Sir Joshua not responding?**
- Check mode in Admin Settings (should be Hybrid or OpenAI)
- Ensure browser allows microphone/speaker access

**Error: "I couldn't reach the AI service"?**
- Switch to Hybrid or Local mode in Admin Settings
- This is normal without a server or client API key

**Server won't start?**
- Ensure Node.js is installed: `node --version`
- Check .env file has valid OPENAI_API_KEY
- Verify port 5173 is not in use

---

**Setup Date:** January 13, 2026
**App Status:** ✅ Ready to Use
