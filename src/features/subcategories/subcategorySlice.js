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
    id: "sub-1",
    categoryId: "cat-1",
    name: "Telefonlar",
    description: "Mobile phones and smartphones"
  },
  {
    id: "sub-2",
    categoryId: "cat-1", 
    name: "Kir yuvish mashinalari",
    description: "Washing machines and laundry equipment"
  },
  {
    id: "sub-3",
    categoryId: "cat-2",
    name: "Ayollar libosi",
    description: "Women's clothing and accessories"
  }
];

const loadState = () => {
  const stored = localStorage.getItem("subCategories");
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with demo data if no stored data
  localStorage.setItem("subCategories", JSON.stringify(demoData));
  return demoData;
};

const saveState = (state) => localStorage.setItem("subCategories", JSON.stringify(state));

const subCategorySlice = createSlice({
  name: "subCategories",
  initialState: loadState(),
  reducers: {
    addSubCategory: (state, action) => {
      const newSubCategory = {
        id: generateId(),
        categoryId: action.payload.categoryId,
        name: action.payload.name,
        description: action.payload.description || ""
      };
      state.push(newSubCategory);
      saveState(state);
    },
    updateSubCategory: (state, action) => {
      const index = state.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        state[index].name = action.payload.name;
        state[index].description = action.payload.description || "";
        if (action.payload.categoryId) {
          state[index].categoryId = action.payload.categoryId;
        }
      }
      saveState(state);
    },
    deleteSubCategory: (state, action) => {
      const newState = state.filter((s) => s.id !== action.payload);
      saveState(newState);
      return newState;
    },
    deleteSubCategoriesByCategory: (state, action) => {
      const newState = state.filter((s) => s.categoryId !== action.payload);
      saveState(newState);
      return newState;
    },
    resetSubCategories: (state) => {
      localStorage.setItem("subCategories", JSON.stringify(demoData));
      return demoData;
    },
  },
});

export const { 
  addSubCategory, 
  updateSubCategory, 
  deleteSubCategory, 
  deleteSubCategoriesByCategory,
  resetSubCategories 
} = subCategorySlice.actions;
export default subCategorySlice.reducer;
