import { createContext } from 'react';
import Principle from './ConceptUnderstand/principle'
import Home from './ErrorBoundary/Home';
import About from './ErrorBoundary/About';
import Products from './ErrorBoundary/Products'
import {ErrorBoundary} from 'react-error-boundary'

// export  let context = createContext();
function App() {

  // let message = "Your exams are at this weekend";
  // let date = "25-12-2026";
  return (
    <>


    {/* <context.Provider value={message}>
      <Principle/>

    </context.Provider> */}
      {/* <Principle m={message} d={date}/> */}

{/* Component error */}
      <Home/>
      <About/>
      <ErrorBoundary fallback="Oops something happen">
        <Products/>
      </ErrorBoundary>

    </>
  )
}

export default App
