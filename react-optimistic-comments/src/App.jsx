import { CommentsSection } from "./CommentsSection";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Комментарии</h1>

      <CommentsSection
        initialComments={[
          { id: 1, text: "Отличный проект" },
          { id: 2, text: "Используйте useOptimistic и useActionState" },
        ]}
      />
    </div>
  );
}

export default App;
