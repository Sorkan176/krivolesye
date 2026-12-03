import Greeting from "../../components/Greeting/Greeting.tsx";
import GreetingBody from "../../components/GreetingBody/GreetingBody.tsx";
import './mainPage.css'
import {useEffect, useState} from "react";
import Loading from "../../components/Loading/Loading.tsx";

function MainPage() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      setFontsLoaded(true);
    });
  }, []);

  if (!fontsLoaded) {
    return <Loading/>;
  }

  return(
    <div className='greeting-container'>
      <Greeting />
      <GreetingBody />
    </div>
  )
}


export default MainPage;