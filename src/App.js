import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'

import Popular from './pages/Popular/index'
import TopRated from './pages/TopRated/index'
import Upcoming from './pages/Upcoming/index'
import MovieDetails from './pages/MovieDetails/index'
import Search from './pages/Search/index'

const App = () => (
  <>
    <Navbar />
    <Switch>
      <Route exact path="/" component={Popular} />
      <Route exact path="/top-rated" component={TopRated} />
      <Route exact path="/upcoming" component={Upcoming} />
      <Route exact path="/movie/:id" component={MovieDetails} />
      <Route exact path="/search/:query" component={Search} />
    </Switch>
  </>
)

export default App
