import { createSlice } from "@reduxjs/toolkit";

const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
const storedCurrentUser = JSON.parse(localStorage.getItem("currentUser"));

const initialState = {
  users: storedUsers,
  currentUser: storedCurrentUser,
  isAuthenticated: !!storedCurrentUser,
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const { email, username, password } = action.payload;

      const userExists = state.users.find(
        (user) => user.email === email
      );

      if (userExists) {
        state.error = "User already exists";
        return;
      }

      const newUser = { username, email, password };

      state.users.push(newUser);
      state.currentUser = newUser;
      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem("users", JSON.stringify(state.users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
    },

    login: (state, action) => {
      const { email, password } = action.payload;

      const foundUser = state.users.find(
        (user) => user.email === email && user.password === password
      );

      if (foundUser) {
        state.currentUser = foundUser;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
      } else {
        state.error = "Invalid Email or Password";
      }
    },

    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("currentUser");
    },
  },
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;
