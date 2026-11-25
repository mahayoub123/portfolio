import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Lang = "en" | "de";

const saved = (localStorage.getItem("lang") as Lang | null) ?? "en";

const langSlice = createSlice({
  name: "lang",
  initialState: { current: saved } as { current: Lang },
  reducers: {
    setLang(state, action: PayloadAction<Lang>) {
      state.current = action.payload;
      localStorage.setItem("lang", action.payload);
      document.documentElement.lang = action.payload;
    },
  },
});

export const { setLang } = langSlice.actions;
export default langSlice.reducer;
