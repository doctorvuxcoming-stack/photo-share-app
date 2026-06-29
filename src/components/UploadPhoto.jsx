import { useState } from 'react'
import { CldUploadWidget } from 'cloudinary-react'
import './UploadPhoto.css'

function UploadPhoto({ onPhotoAdded }) {
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)

  const handleUploadSuccess = (result) => {
    if (result.event === 'success') {
      const imageUrl = result.info.secure_url
      
      const photoData = {
        url: imageUrl,
        caption: caption || 'תמונה ללא תיאור',
        likes: 0,
        timestamp: Date.now(),
      }

      onPhotoAdded(photoData)
      setCaption('')
      setLoading(false)
      alert('התמונה הועלתה בהצלחה! 🎉')
    }
  }

  return (
    <div className="upload-container">
      <h2>📤 העלה תמונה</h2>
      
      <textarea
        placeholder="תיאור התמונה (אופציונלי)..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="caption-input"
      />

      <CldUploadWidget
        cloudName="YOUR_CLOUDINARY_CLOUD_NAME"
        uploadPreset="YOUR_UPLOAD_PRESET"
        onSuccess={handleUploadSuccess}
        onQueued={() => setLoading(true)}
      >
        {({ open }) => (
          <button onClick={() => open()} className="upload-btn" disabled={loading}>
            {loading ? 'מעלה...' : '🖼️ בחר תמונה'}
          </button>
        )}
      </CldUploadWidget>
    </div>
  )
}

export default UploadPhoto
