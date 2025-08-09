

import { createContext, useState } from "react";

const DataContext = createContext({});

export const DataProvider = ({ children }) => {
  const [sampel, setSample] = useState(true);

  return (
    <DataContext.Provider
      value={{
        setSample,
        sampel
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;
