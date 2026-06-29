import './PhotoCard.css'

function PhotoCard({ photo, onLike, currentUser }) {
  const isLiked = localStorage.getItem(`liked_${photo.id}`) 
    ? JSON.parse(localStorage.getItem(`liked_${photo.id}`))[currentUser.uid] 
    : false

  return (
    <div className="photo-card">
      <div className="photo-image">
        <img src={photo.url} alt={photo.caption} />
      </div>
      <div className="photo-content">
        <p className="caption">{photo.caption}</p>
        <div className="photo-footer">
          <button
            className={`like-btn ${isLiked ? 'liked' : ''}`}
            onClick={onLike}
          >
            {isLiked ? '❤️' : '🤍'} {photo.likes || 0}
          </button>
        </div>
      </div>
    </div>
  )
}

export default PhotoCard
