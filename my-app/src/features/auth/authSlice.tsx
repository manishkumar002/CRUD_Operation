import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import BASE_API from "../../api/config";

// ---------------------- Register API ------------------------
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (
    userData: { name: string; email: string; contact: string; password: string },
    thunkAPI
  ) => {
    try {
      const response = await BASE_API.post("api/instructor", userData);
      return response.data;
    } catch (error: any) {
      if (error?.response?.data?.errors) {
        return thunkAPI.rejectWithValue(error.response.data);
      }
      return thunkAPI.rejectWithValue({
        errors: [{ path: "general", msg: error?.response?.data?.message || "Register failed!" }],
      });
    }
  }
);


// ---------------------- Login API ------------------------
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (userData: { email: string; password: string }, thunkAPI) => {
    try {
      const response = await BASE_API.post("api/instructorlogin", userData);
      return response.data;
    } catch (error: any) {
      if (error?.response?.data?.errors) {
        return thunkAPI.rejectWithValue(error.response.data);
      }
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Login failed!"
      );
    }
  }
);

// ---------------------- State ------------------------
interface AuthState {
  user: any | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

// ---------------------- Slice ------------------------
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },

  extraReducers: (builder) => {
    // ----------- Register -----------
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload?.data || null;
    });

    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // ----------- Login -----------
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;

      const userData = action.payload?.data;

      state.user = userData || null;
      state.token = userData?.token || null;

      if (userData?.token) {
        localStorage.setItem("token", userData.token);
        localStorage.setItem("user", JSON.stringify(userData));
      }
    });

    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

// ---------------------- Exports ------------------------
export const { logout } = authSlice.actions;
export default authSlice.reducer;

