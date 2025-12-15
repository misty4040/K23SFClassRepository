import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LaptopFunction from './LaptopFunction.jsx'
import UniversityClassComp from './UniversityClassComp.jsx'
import Student from './Student.jsx'
import CSSInline from './CSSInline.jsx'
import CSSExternal from '../CSSExternal.jsx'
import Comp1 from './comp1.jsx'
import TailwindExample from './tailwindExample.jsx'
import Ex1 from './Ex1.jsx'
import EventHandling from './EventHandling.jsx'
import Counter from './Counter.jsx'
import UseStateExample from './UseStateExample.jsx'
import UseEffectExample from './UseEffectExample.jsx'
import ProviderComp from './UseContext/ProviderComp.jsx'
import ThemeProvider from './UseContext/ThemeProvider.jsx'
import UseReducerExample from './UseContext/UseReducerExample.jsx'
import Q1 from './Q1.jsx'
import UseStateControlledComponent from './FormHandling/UseStateControlledComponent.jsx'
import HTTPReqComp from './HTTPMethods/HTTPReqComp.jsx'
import HTTPReqComp2 from './HTTPMethods/HTTPReqComp2.jsx'
// import HTTPRequestAxios1 from './HTTPMethods/HTTPRequestAxios1.jsx'
// import ParentRouting from './Routing/ParentRouting.jsx'
import MainRouting from './Routing/MainRouting.jsx'
import{Provider} from 'react-redux'
import store1 from './Redux/store.jsx'

// const firstElt = (
// <div>
// <h2>this is my new element</h2>

//   </div>)

  

  // let modelno = 123;
  // let configuration = {
  //   ram : "16GB",
  //   ssd : "512GB"
  // };

  // let version= [ "Windows 11", "Ubuntu 22.04" ];
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* {firstElt} */}
    {/* <LaptopFunction color="silver" brand="dell" year={2025} modelnum = {modelno} configuration = {configuration}
    ver = {version}/> */}
    
    {/* <UniversityClassComp name="LPU"/>   */}



    {/* <Student
    name="misty"
    age={21}
    course="computer science"
    state = "jharkhand"
    /> */}

      {/* <CSSInline/>  
      <CSSExternal/>
      <CSSModule/> */}
      {/* <TailwindExample/> */}
      {/* <Comp1/> */}
      {/* <Ex1/>
      <EventHandling/> */}
      {/* <Counter/> */}
      {/* <UseStateExample/> */}
      {/* <UseEffectExample/> */}
      {/* <WithoutUseContext/> */}
      {/* <ProviderComp/> */}
      {/* <ThemeProvider/> */}
      {/* <UseReducerExample/> */}
      {/* <Q1/> */}
      {/* <UseStateControlledComponent/> */}

      {/* <HTTPReqComp2/> */}

      {/* <HTTPRequestAxios1/> */}
      {/* <ParentRouting/> */}
     {/* <MainRouting/> */}
     
        <Provider store={store1}>
          <App/>
        </Provider> 
  </StrictMode>,
)
