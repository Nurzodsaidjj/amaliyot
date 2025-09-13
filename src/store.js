import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "./features/categories/categorySlice";
import subCategoryReducer from "./features/subcategories/subcategorySlice";

export const store = configureStore({
  reducer: {
    categories: categoryReducer,
    subCategories: subCategoryReducer,
  },
});