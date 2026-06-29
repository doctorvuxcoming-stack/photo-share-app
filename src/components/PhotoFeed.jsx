import PhotoCard from './PhotoCard'
import './PhotoFeed.css'

function PhotoFeed({ photos, onLike, currentUser }) {
  if (photos.length === 0) {
    return (
      <div className="empty-feed">
        <p>📭 אין עדיין תמונות. היה הראשון להעלות!</p>
      </div>
    )
  }

  return (
    <div className="photo-feed">
      <h2>📸 הזנת תמונות</h2>
      <div className="photos-grid">
        {photos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            onLike={() => onLike(photo.id, photo.likes)}
            currentUser={currentUser}
          />
        ))}
      </div>
    </div>
  )
}

export default PhotoFeed
