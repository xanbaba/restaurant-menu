import {MenuPage} from "./components/pages/MenuPage.tsx";
import {Header} from "./components/ui/Header.tsx";

function App() {
  return (
    <div className={"p-6 min-h-screen"}>
        <Header />
        <MenuPage />
    </div>
  )
}

export default App
