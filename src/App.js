import './App.css';
import Home from './Pages/Home';
import Approch from './Pages/Aproach';
// import Realstate from './Pages/Realst';
// import Buisness from './Pages/buisnes';
// import Invester from './Pages/invest';
// import Mores from './Pages/More';
import Contact from './Pages/Contect';
import Header from './Component/Header';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Aboutknow from './Pages/abouut_us';
import Sameer from './Pages/Sameerknow';
import Gurban from './Pages/Gurbanknow';
import Dibesh from './Pages/dibyesh';
import Nbfccode from './Pages/nbfc';
import Equipmental from './Pages/con_equipment';
import Asets from './Pages/Assets';
import Career from './Pages/career';
import Jobs from './Pages/jobOpening';
import Intrnship from './Pages/intanship';
import Award from './Pages/awards';
import Press from './Pages/press';
import Ninty from './Pages/nintypres';
import TwentyOne from './Pages/twentyonePres';
import TwoPrs from './Pages/twentytwoPres';
// import { useLocation } from 'react-router-dom';
import Annual from './Pages/annual';


function Layout() {
  const location = useLocation();
  return (
    <div className="App">
          {location.pathname !== "/contact" && <Header/>}

      {/* <Router> */}
        {/* <Header/> */}
        <Routes>
          <Route exact path='/' element={<Home/>} />
          <Route path="/aboutknow" element={<Aboutknow/>}/>
          <Route path='/approch' element={<Approch/>} />
          {/* <Route path='/realstate' element={<Realstate/>} /> */}
          {/* <Route path='/invester' element={<Invester/>} /> */}
          {/* <Route path='buisness' element={<Buisness/>} /> */}
          {/* <Route path='/mores' element={<Mores/>} /> */}
          <Route path='/contact' element={<Contact/>} />
          <Route path="/sameer" element={<Sameer/>}/>
          <Route path="/gurban" element={<Gurban/>}/>
          <Route path="/dibesh" element={<Dibesh/>}/>
          <Route path="/nbfccode" element={<Nbfccode/>}/>
          <Route path="/equipmental" element={<Equipmental/>}/>
          <Route path="/asets" element={<Asets/>}/>
          <Route path="/career" element={<Career/>}/>
          <Route path='jobs' element={<Jobs/>} />
          <Route path='intrnship' element={<Intrnship/>} />       
          <Route path='award' element={<Award/>}/> 
          <Route path='press' element={<Press/>}/>
          <Route path='ninty' element={<Ninty/>}/>
          <Route path='twentyone' element={<TwentyOne/>}/>
          <Route path='TwoPrs' element={<TwoPrs/>}/>
          <Route path='annual' element={<Annual/>}/>

        </Routes>
      {/* </Router> */}
    </div>
  );
};


// function Layout() {
//   const location = useLocation();

//   return (
//     <div className="App">

//       {location.pathname !== "/contact" && <Header />}

//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path="/aboutknow" element={<Aboutknow />} />
//         <Route path='/approch' element={<Approch />} />
//         <Route path='/contact' element={<Contact />} />
//         <Route path="/sameer" element={<Sameer />} />
//         <Route path="/gurban" element={<Gurban />} />
//         <Route path="/dibesh" element={<Dibesh />} />
//         <Route path="/nbfccode" element={<Nbfccode />} />
//         <Route path="/equipmental" element={<Equipmental />} />
//         <Route path="/asets" element={<Asets />} />
//         <Route path="/career" element={<Career />} />
//         <Route path='jobs' element={<Jobs />} />
//         <Route path='intrnship' element={<Intrnship />} />
//         <Route path='award' element={<Award />} />
//         <Route path='press' element={<Press />} />
//         <Route path='ninty' element={<Ninty />} />
//         <Route path='twentyone' element={<TwentyOne />} />
//         <Route path='TwoPrs' element={<TwoPrs />} />
//       </Routes>

//     </div>
//   );
// }

function App() {
  return (
     <Router basename={process.env.REACT_APP_ROUTER_BASENAME || "/"}>
      <Layout />
    </Router>
  );
}

export default App;