import Profile from './assets/images.jpg'


function Card({name, text}){
  return(
      <div className="card">
       <img className ="card-image"src={Profile} alt="profile picture"></img>
        <h2 className='card-title'>{name}</h2>
        <p className='card-text'>{text}</p>
      </div>
  )
}

export default Card