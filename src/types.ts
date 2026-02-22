export const WEATHER = ["sunny", "rainy", "cloudy", "stormy", "windy"] as const;
export const VISIBILITY = ["great", "good", "ok", "poor"] as const;

export type Weather = (typeof WEATHER)[number];
export type Visibility = (typeof VISIBILITY)[number];

export interface Diary {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
}

export type NewDiaryEntry = Omit<Diary, "id"> & {
  comment: string;
};

export interface InputProps {
  label: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}

// type RadioInputValues = Weather | Visibility;

export interface RadioInputProps {
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  options: readonly string[];
  label: string;
  selected: string;
}
