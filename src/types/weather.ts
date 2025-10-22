export type WeatherDesc = { value: string };
export type CurrentCondition = {
  temp_C: string;
  weatherDesc: WeatherDesc[];
};
export type WeatherResponse = {
  current_condition: CurrentCondition[];
};
