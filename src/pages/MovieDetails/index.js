import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {
  getMovieDetails,
  getMovieCredits,
  IMAGE_URL,
} from '../../services/tmdbApi'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    fetch(getMovieDetails(id))
      .then(res => res.json())
      .then(data => setMovie(data))

    fetch(getMovieCredits(id))
      .then(res => res.json())
      .then(data => setCast(data.cast))
  }, [id])

  if (!movie) return <p>Loading...</p>

  return (
    <div>
      <h1>{movie.title}</h1>

      <img src={IMAGE_URL + movie.poster_path} alt={movie.title} />

      <p>{movie.overview}</p>
      <p>{movie.vote_average}</p>

      <h2>Cast</h2>

      {cast.map(c => (
        <div key={c.id}>
          <img src={IMAGE_URL + c.profile_path} alt="" />
          <p>{c.name}</p>
          <p>{c.character}</p>
        </div>
      ))}
    </div>
  )
}

export default MovieDetails
