import StopTyping from "./components/StopTyping";
import ClickCounter from "./components/ClickCounter";
import FeedbackForm from "./components/FeedbackForm";
import SearchForm from "./components/SearchForm";

function App() {
  return (
    <div>
      <StopTyping />
      <hr />
      <ClickCounter />
      <hr />
      <FeedbackForm />
      <hr />
      <SearchForm />
    </div>
  );
}

export default App;