import logo from './logo.svg';
import './App.css';
import TargetCursor from './components/cursor';
import './css/cursor.css';
import Intro from './pages/Intro';
import BackgroundVideo from './components/backgroundVideo';

function App() {
  return (
    <div className="App">
      {/* <BackgroundVideo/> */}
      <header className="App-header">
        <TargetCursor 
        spinDuration={2}
        hideDefaultCursor={true}
      />
      <Intro/> 
      
      {/* <h1>Hover over the elements below</h1>
      <button className="cursor-target">Click me!</button>
      <div className="cursor-target">Hover target</div> */}

      

      </header>
    </div>
  );
}

export default App;
