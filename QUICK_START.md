# ⚡ Quick Start Guide - SwadeshiLedger

## 🚀 Get Running in 5 Minutes

### Prerequisites:
- Node.js installed
- MongoDB running locally
- Terminal/PowerShell access

---

## Step 1: Start Backend (Terminal 1)

```bash
cd "c:\Users\Sreec\Downloads\main ca\swadeshi-backend"
npm run seed
npm run dev
```

✅ You should see:
```
Swadeshi Node running on port 5000
✅ Connected to Local MongoDB via Compass
```

---

## Step 2: Start Frontend (Terminal 2)

```bash
cd "c:\Users\Sreec\Downloads\main ca\swadeshi-frontend"
npm start
```

✅ Browser will open to: `http://localhost:3000`

---

## Step 3: Test the Application

### Option A: Login with Demo Account
1. Click "Login" button
2. Enter: `demo@example.com` / `Demo123`
3. ✅ Redirected to Dashboard

### Option B: Create New Account
1. Click "Sign Up" button
2. Fill in: Full Name, Email, Password, Phone (optional)
3. Submit
4. ✅ Automatically logged in to Dashboard

---

## Step 4: Explore Features

### On Dashboard:
- 📊 View blockchain stats
- ⛏️ Click "Mine New Block" to add innovation
- 👤 Click "Profile" to edit account
- 🚪 Click "Logout" to sign out

### On Profile:
- 📋 View account information
- ✏️ Edit personal details
- 🔐 Change password (with current password verification)

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| User | demo@example.com | Demo123 |
| Admin | admin@example.com | Admin123 |
| Auditor | auditor@example.com | Auditor123 |

---

## 🎯 Key Features

✅ **Login/Register** - With validation  
✅ **Protected Dashboard** - Real-time blockchain data  
✅ **Mine Blocks** - Register new innovations  
✅ **Profile Management** - Edit info & change password  
✅ **Responsive Design** - Works on mobile, tablet, desktop  
✅ **Real-time Updates** - Auto-refresh every 10 seconds  

---

## 📱 Test Scenarios

### Scenario 1: New User Registration
1. Go to http://localhost:3000/register
2. Fill all fields and submit
3. ✅ Should login automatically

### Scenario 2: Mine a Block
1. Login to dashboard
2. Click "Mine New Block"
3. Enter: Innovation: "Organic Farming" | Owner: "John Doe"
4. Click "Mine Block"
5. ✅ New block appears in list

### Scenario 3: Change Password
1. Go to Profile
2. Click "Change Password" tab
3. Enter current password and new password
4. ✅ Password changed successfully

### Scenario 4: Session Persistence
1. Login to dashboard
2. Refresh the page
3. ✅ Still logged in (token in localStorage)

---

## 🐛 If Something Goes Wrong

### Backend won't start:
```bash
# Make sure MongoDB is running
# Check if port 5000 is available
netstat -ano | findstr :5000
```

### Frontend won't start:
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm start
```

### Login fails:
```bash
# Reseed the database
cd swadeshi-backend
npm run seed
```

---

## 📝 What Was Built

### Backend (Node.js + Express):
- ✅ User authentication system
- ✅ JWT token generation
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ MongoDB database integration

### Frontend (React):
- ✅ Login & registration pages
- ✅ Protected dashboard
- ✅ User profile management
- ✅ Blockchain data display
- ✅ Block mining interface
- ✅ Responsive UI design

---

## 🎨 Customization Ideas

### Change Colors:
Edit [App.css](swadeshi-frontend/src/App.css) (root variables):
```css
:root {
  --primary: #002366;    /* Change to your color */
  --accent: #FF9933;     /* Change to your color */
  --green: #138808;      /* Change to your color */
}
```

### Add More Fields:
Edit [UserModel.js](swadeshi-backend/models/UserModel.js) and [Register.js](swadeshi-frontend/src/pages/Register.js)

### Change Password Requirements:
Edit [UserModel.js](swadeshi-backend/models/UserModel.js) password validation

---

## 📊 API Endpoints Reference

### Authentication:
```
POST   /api/auth/register       - Create account
POST   /api/auth/login          - Login user
GET    /api/auth/profile        - Get user profile (protected)
PUT    /api/auth/profile        - Update profile (protected)
POST   /api/auth/change-password - Change password (protected)
```

### Blockchain:
```
GET    /chain                   - Get all blocks
POST   /mine                    - Create new block (protected)
GET    /validate                - Check chain integrity
```

---

## ✨ Next Steps

1. **Explore the code** - Understand how auth works
2. **Add features** - See FEATURES_SUMMARY.md for ideas
3. **Deploy** - Use Vercel (frontend) + Railway/Heroku (backend)
4. **Customize** - Modify colors, text, and branding
5. **Extend** - Add more features like email verification

---

## 🎓 Learning Resources

- [JWT Explanation](https://jwt.io/introduction)
- [React Hooks](https://react.dev/reference/react/hooks)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/)

---

## 📞 Troubleshooting Checklist

- [ ] MongoDB is running
- [ ] Port 5000 is available
- [ ] Port 3000 is available
- [ ] Node.js v14+ installed
- [ ] npm dependencies installed
- [ ] Backend server showing "Connected to MongoDB"
- [ ] Frontend showing "Compiled successfully"

---

## 🎉 Ready to Go!

Your SwadeshiLedger application is now fully operational with:
- Complete authentication system
- Blockchain dashboard
- User profile management
- Professional UI/UX

**Start building! 🚀**

---

**Last Updated**: December 12, 2025  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
