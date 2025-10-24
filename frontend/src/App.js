import './App.css';
import Header from './component/Header';
import Footer from './component/Footer';
import Main from './pages/Main';
import MediaCenter from './pages/MediaCenter';
import Helpcenter from './pages/Helpcenter';
import {BrowserRouter,Route,Routes} from 'react-router-dom';

function App() {
  return (
    <div className="app">
      <BrowserRouter>

      <Routes>
        <Route path='/' element={<Main/>}/>
        <Route path='/MediaCenter' element={<MediaCenter/>}/>
        <Route path='/Helpcenter' element={<Helpcenter/>}/>
        <Route path='*' element={<h1>Not Found</h1>}/>
      </Routes>
      </BrowserRouter>
  
    </div>
  );
}

export default App;
