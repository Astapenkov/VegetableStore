import { BasketProvider } from "../features/basket/model/context/BasketContext";
import { VegetablesRender } from "../home/ui/VegetablesRender";
import { Header } from "./layout/Header/Header";

function App() {
  return (
    <>
      <BasketProvider>
        <Header />
        <VegetablesRender />
      </BasketProvider>
    </>
  );
}

export default App;
