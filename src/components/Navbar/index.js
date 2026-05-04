import {useHistory} from 'react-router-dom'
import {useState} from 'react'

const Navbar = () => {
  const history = useHistory()
  const [search, setSearch] = useState('')

  const onSearch = () => {
    if (search.trim() !== '') {
      history.push(`/search/${search}`)
    }
  }

  return (
    <div>
      <h1>movieDB</h1>

      <button type="button" onClick={() => history.push('/')}>
        Popular
      </button>

      <button type="button" onClick={() => history.push('/top-rated')}>
        Top Rated
      </button>

      <button type="button" onClick={() => history.push('/upcoming')}>
        Upcoming
      </button>

      <input
        type="text"
        value={search}
        placeholder="Search"
        onChange={e => setSearch(e.target.value)}
      />

      <button type="button" onClick={onSearch}>
        Search
      </button>
    </div>
  )
}

export default Navbar
