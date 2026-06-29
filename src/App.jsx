import { useState, useEffect } from 'react'
import { auth, database } from './firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { ref, push, onValue, update } from 'firebase/database'
import PhotoFeed from './components/PhotoFeed'
import UploadPhoto from './components/UploadPhoto'
import Auth from './components/Auth'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  // בדיקה אם המשתמש מחובר
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  // טעינת כל התמונות מ-Firebase
  useEffect(() => {
    const photosRef = ref(database, 'photos')
    const unsubscribe = onValue(photosRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const photoList = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }))
        // מיון לפי הזמן החדש ביותר
        photoList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
        setPhotos(photoList)
      } else {
        setPhotos([])
      }
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
  }

  const handleAddPhoto = (photoData) => {
    const photosRef = ref(database, 'photos')
    push(photosRef, photoData)
  }

  const handleLike = (photoId, currentLikes) => {
    if (!user) {
      alert('עליך להיות מחובר כדי לתת לייק')
      return
    }
    const photoRef = ref(database, `photos/${photoId}`)
    const likedBy = JSON.parse(localStorage.getItem(`liked_${photoId}`) || '{}')
    
    if (likedBy[user.uid]) {
      // ביטול לייק
      delete likedBy[user.uid]
    } else {
      // הוספת לייק
      likedBy[user.uid] = true
    }
    
    localStorage.setItem(`liked_${photoId}`, JSON.stringify(likedBy))
    update(photoRef, {
      likes: Object.keys(likedBy).length,
    })
  }

  if (loading) {
    return <div className="loading">טוען...</div>
  }

  if (!user) {
    return <Auth />
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📸 Photo Share</h1>
        <div className="user-info">
          <span>ברוכה\ברוך הבאה, {user.email}</span>
          <button onClick={handleLogout} className="logout-btn">התנתק</button>
        </div>
      </header>
      <div className="container">
        <UploadPhoto onPhotoAdded={handleAddPhoto} />
        <PhotoFeed photos={photos} onLike={handleLike} currentUser={user} />
      </div>
    </div>
  )
}

export default App
