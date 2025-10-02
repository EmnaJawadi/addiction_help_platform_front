import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userInfo: null,
  progressScore: 0,
  awards: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.userInfo = action.payload;
    },
    updateScore: (state, action) => {
      state.progressScore = action.payload;
    },
    addAward: (state, action) => {
      state.awards.push(action.payload);
    },
  },
});

export const { setUser, updateScore, addAward } = userSlice.actions;
export default userSlice.reducer;