import type React from "react";
import DateInput from "./DateInput";
import { useState } from "react";
import TextInput from "./TextInput";
import RadioInput from "./RadioInput";
import {
  VISIBILITY,
  WEATHER,
  type NewDiaryEntry,
  type Visibility,
  type Weather,
} from "../types";
import { newDiaryEntry } from "../services/diaryService";
import axios from "axios";

function NewDiaryForm() {
  const [date, setDate] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("ok");
  const [weather, setWeather] = useState<Weather>("sunny");
  const [comment, setComment] = useState("");

  const [notify, setNotify] = useState<string | null>(null);

  const showNotify = (text: string, seconds: number) => {
    setNotify(text);
    setTimeout(() => {
      setNotify(null);
    }, seconds * 1000);
  };

  const submitHandler = (event: React.SyntheticEvent) => {
    event.preventDefault();

    const newDairy: NewDiaryEntry = {
      comment,
      date,
      visibility,
      weather,
    };

    newDiaryEntry(newDairy).catch((error) => {
      if (axios.isAxiosError(error)) {
        showNotify(error.response?.data, 5);
      } else {
        showNotify("Unknown error: " + error, 5);
      }
    });

    setDate("");
    setVisibility("ok");
    setWeather("sunny");
    setComment("");
  };

  return (
    <div>
      <h2>Add new entry</h2>
      {notify && <p style={{ color: "red" }}>{notify}</p>}
      <form onSubmit={submitHandler}>
        <DateInput
          label="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <RadioInput
          options={VISIBILITY}
          label="visibility"
          selected={visibility}
          onChange={(e) => setVisibility(e.target.value as Visibility)}
        />
        <RadioInput
          options={WEATHER}
          label="weather"
          selected={weather}
          onChange={(e) => setWeather(e.target.value as Weather)}
        />
        <TextInput
          label="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <div>
          <button type="submit">add</button>
        </div>
      </form>
    </div>
  );
}
export default NewDiaryForm;
