import { createSlice } from "@reduxjs/toolkit";

// Generate UUID
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Demo data
const demoData = [
  {
    id: "cat-1",
    name: "Maishiy texnika",
    description: "Home appliances and electronics"
  },
  {
    id: "cat-2", 
    name: "Kiyim-kechak",
    description: "Clothing and fashion items"
  }
];

const loadState = () => {
  const stored = localStorage.getItem("categories");
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with demo data if no stored data
  localStorage.setItem("categories", JSON.stringify(demoData));
  return demoData;
};

const saveState = (state) => localStorage.setItem("categories", JSON.stringify(state));

const categorySlice = createSlice({
  name: "categories",
  initialState: loadState(),
  reducers: {
    addCategory: (state, action) => {
      const newCategory = {
        id: generateId(),
        name: action.payload.name,
        description: action.payload.description || ""
      };
      state.push(newCategory);
      saveState(state);
    },
    updateCategory: (state, action) => {
      const index = state.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state[index].name = action.payload.name;
        state[index].description = action.payload.description || "";
      }
      saveState(state);
    },
    deleteCategory: (state, action) => {
      const newState = state.filter((c) => c.id !== action.payload);
      saveState(newState);
      return newState;
    },
    resetCategories: (state) => {
      localStorage.setItem("categories", JSON.stringify(demoData));
      return demoData;
    },
  },
});

export const { addCategory, updateCategory, deleteCategory, resetCategories } = categorySlice.actions;
export default categorySlice.reducer;
