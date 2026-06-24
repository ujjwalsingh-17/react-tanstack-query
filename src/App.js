import './App.css';
import PostTraditional from './component/PostTraditional';
import Home from './component/Home';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PostRq from './component/PostRq';
import PostDetailsRq from './component/PostDetailsRq';
import PaginatedQueries from './component/PaginatedQueries';
import InfiniteQueries from './component/InfiniteQueries';

function App() {

  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/posts">Traditional Posts</Link>
            </li>
            <li>
              <Link to="/rq-posts">RQ Posts</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route exact path='/posts' element={<PostTraditional />} />
          <Route exact path='/rq-posts' element={<PostRq />} />
          <Route exact path='/rq-posts/:postId' element={<PostDetailsRq />} />
          <Route exact path='/paginated-fruits' element={<PaginatedQueries />} />
          <Route exact path='/infinite-fruits' element={<InfiniteQueries />} />
        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App;