import "./App.css";
import ContextForm from "./components/ContextForm";
import ContextFormList from "./components/ContextFormList";
import ContextProviderComponent from "./context/ContextProvider";

function App() {
  return (
    <div>
      <ContextProviderComponent>
        <ContextForm></ContextForm>
        <ContextFormList></ContextFormList>
      </ContextProviderComponent>
    </div>
  );
}

export default App;
