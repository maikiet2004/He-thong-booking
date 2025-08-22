
import './App.css';
import { Footer } from './component/Footer';
import { Header } from './component/Header';
import { MainInterface } from './component/MainInterface';

function App() {
  return (
    <div className="App">
     <Header/>
     <MainInterface/>
     <Footer/>
    </div>
  );
}

export default App;
