import {useHistory} from 'react-router-dom'
import {IMAGE_URL} from '../../services/tmdbApi'

const MovieCard = ({movie}) => {
  const history = useHistory()

  return (
    <div>
      <img src={IMAGE_URL + movie.poster_path} alt={movie.title} />

      <h3>{movie.title}</h3>
      <p>{movie.vote_average}</p>

      <button type="button" onClick={() => history.push(`/movie/${movie.id}`)}>
        View Details
      </button>
    </div>
  )
}

export default MovieCard
