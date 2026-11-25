import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface Project {
  id: number;
  title: { en: string; de: string };
  description: { en: string; de: string };
  image: string;
  liveUrl: string;
  tags: string[];
}

export const fetchProjects = createAsyncThunk("projects/fetch", async () => {
  const res = await fetch("/api/projects");
  if (!res.ok) throw new Error("Failed to load projects");
  return (await res.json()) as Project[];
});

const projectsSlice = createSlice({
  name: "projects",
  initialState: { items: [] as Project[], status: "idle" as "idle" | "loading" | "done" | "error" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProjects.pending, (s) => { s.status = "loading"; })
      .addCase(fetchProjects.fulfilled, (s, a) => { s.items = a.payload; s.status = "done"; })
      .addCase(fetchProjects.rejected, (s) => { s.status = "error"; });
  },
});

export default projectsSlice.reducer;
