// import './App.css';
// import Sample from './Components/sample/Sample';
// import { DataProvider } from './Context/DataContext';

// function App() {
//   return (
//     <DataProvider>
//   <Sample />
//   </DataProvider>
//   );
// }

// export default App;

import './App.css';
import UserBasicInfo from './Components/Hooks/UseContext/UserBasicInfo';
// import Form from './Components/Form/Form';
import Sample from './Components/sample/Sample';

function App() {
  return (
    <>
      {/* <Form /> */}
      {/* <Sample /> */}
      <UserBasicInfo />
      </>
  );
}

export default App;
