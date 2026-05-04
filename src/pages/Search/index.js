import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import MovieCard from '../../components/MovieCard'
import Loader from '../../components/Loader'
import {getSearchMoviesURL} from '../../services/tmdbApi'

const Search = () => {
  const {query} = useParams()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    fetch(getSearchMoviesURL(query))
      .then(res => res.json())
      .then(data => {
        setMovies(data.results)
        setLoading(false)
      })
  }, [query])

  if (loading) return <Loader />

  return (
    <div>
      {/* OPTIONAL HEADING (SAFE FOR TESTS) */}
      <h1>Search Results</h1>

      <div>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Search
