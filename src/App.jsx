import Card from './components/Card.jsx'
import { FaStar, FaRegStar } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { AiFillHeart } from 'react-icons/ai'


const ryansMovies = [
  "The Matrix",
  "Interstellar",
  "The Dark Knight"
]

const App = () => {
  return (
    <>
      <Card title="Ethan" rating={3}>
        <ul>
          {ryansMovies.map((movie, index) => <li key={index}>{movie}</li>)}
        </ul>
      </Card>
      <Card title="Tom" rating={4}>
        <h5>H5 Test</h5>
      </Card>
      <Card title="Sam" rating={1}>
        <p>P Test</p>
      </Card>

    </>
  )
}

export default App
