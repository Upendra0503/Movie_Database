import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'
import Loader from '../../components/Loader'
import {getPopularMoviesURL} from '../../services/tmdbApi'

const Popular = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(getPopularMoviesURL)
      const data = await res.json()
      setMovies(data.results || [])
      setLoading(false)
    }

    fetchData()
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      <h1>Popular</h1>
      <div>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Popular
