# 📸 Photo Share App

אפליקציית שיתוף תמונות חברתית חינמית!

## ✨ תכונות

- 📤 **העלאת תמונות** - העלה תמונות עם Cloudinary
- ❤️ **לייקים** - תן לייקים לתמונות שמעניינות אותך
- 🔐 **אימות** - התחברות וההרשמה עם Firebase
- 🚀 **מהיר וחינמי** - מבנה עם טכנולוגיות חינמיות

## 🛠️ טכנולוגיות

- **Frontend**: React 18 + Vite
- **Backend**: Firebase (Database + Authentication)
- **Storage**: Cloudinary
- **Styling**: CSS3

## 🚀 התחלה מהירה

### דרישות מוקדמות

- Node.js 16+ ו-npm
- חשבון Cloudinary (חינמי)
- פרויקט Firebase (חינמי)

### התקנה

```bash
# clone הריפו
git clone https://github.com/doctorvuxcoming-stack/photo-share-app.git
cd photo-share-app

# התקנת תלויות
npm install
```

### הגדרות

#### 1. Firebase

1. עבור ל-[firebase.google.com](https://firebase.google.com)
2. צור פרויקט חדש
3. הפעל **Realtime Database** בגרסה test
4. עבור ל-**Project Settings** → **General**
5. אתן את הערכים לקובץ `src/firebase.js`

#### 2. Cloudinary

1. עבור ל-[cloudinary.com](https://cloudinary.com)
2. התחבר/הרשמה (חינם!)
3. עבור ל-**Dashboard** → תשמור את ה-Cloud Name
4. עבור ל-**Settings** → **Upload** → צור **Upload Preset** (Unsigned)
5. עדכן את `src/components/UploadPhoto.jsx` עם ה-Cloud Name והPreset

### הפעלה

```bash
npm run dev
```

פתח את `http://localhost:5173`

## 📝 רישיון

MIT

## 👨‍💻 יצר

@doctorvuxcoming-stack
