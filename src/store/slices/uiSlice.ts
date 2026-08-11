import { createSlice } from '@reduxjs/toolkit';

interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
}

const initialState: UIState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    toggleCollapse: (state) => { state.sidebarCollapsed = !state.sidebarCollapsed; },
    closeSidebar: (state) => { state.sidebarOpen = false; },
  },
});

export const { toggleSidebar, toggleCollapse, closeSidebar } = uiSlice.actions;
export default uiSlice.reducer;
