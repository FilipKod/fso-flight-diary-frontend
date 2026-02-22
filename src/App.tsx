import { useEffect, useState } from "react";
import type { Diary } from "./types";
import { getAllDiaries } from "./services/diaryService";
import NewDiaryForm from "./components/NewDiaryForm";

function App() {
  const [diaries, setDiaries] = useState<Diary[]>([]);

  useEffect(() => {
    getAllDiaries().then((data) => {
      setDiaries(data);
    });
  }, []);

  return (
    <>
      <NewDiaryForm />

      <h2>Dairy entries</h2>
      {diaries.map((d) => (
        <div key={d.id}>
          <h3>{d.date}</h3>
          <div>visibility: {d.visibility}</div>
          <div>weather: {d.weather}</div>
        </div>
      ))}
    </>
  );
}

export default App;
