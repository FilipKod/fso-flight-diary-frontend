import axios from "axios";
import type { Diary, NewDiaryEntry } from "../types";

const baseUrl = "http://localhost:3000/api/diaries";

export const getAllDiaries = () => {
  return axios.get<Diary[]>(baseUrl).then((response) => response.data);
};

export const newDiaryEntry = (diary: NewDiaryEntry) => {
  return axios.post<Diary>(baseUrl, diary).then((response) => response.data);
};
