import { useState } from "react";
import Home from "./pages/home";
import Nav from "./pages/nav";
import Footer from "./pages/footer";

const App = () => {
  const [isauth, setIsAuth] = useState(false);
  return (
    <div style={{ marginTop: "10px" }}>
      <Nav auth={isauth} />
      <Home />
      <Footer />

    </div>
  )
}
export default App;