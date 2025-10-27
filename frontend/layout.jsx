import Navbar from "./components/Navbar";

import { ThemeProvider } from "./context/ThemeContext";

export default function RootLayout({children}) {
  
  return (
    <>
      <html lang="en" >
     
      
        <body>
            <ThemeProvider>
          <Navbar />
  
        {children}
            
            </ThemeProvider>
        </body>
      
      </html>
    </>
  )
}



