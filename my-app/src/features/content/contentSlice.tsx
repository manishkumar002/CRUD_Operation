import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import BASE_API from "../../api/config";


// ---------------------- INITIAL STATE ------------------------
interface ContentState {
    content: any[];
    selected: any;
    currentPage: number;
    totalPages: number;
    loading: boolean;
    error: any;
}

const initialState: ContentState = {
    content: [],
    selected: null,
    currentPage: 1,
    totalPages: 1,
    loading: false,
    error: null,
};

// ---------------------- CREATE ------------------------
export const createContent = createAsyncThunk(
    "content/createContent",
    async (data, thunkAPI) => {
        try {
            const res = await BASE_API.post("content/content", data);
            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.response?.data || { message: "Create failed!" }
            );
        }
    }
);

// ---------------------- GET ALL ------------------------
// export const getContent = createAsyncThunk(
//     "content/getContent",
//     async (_, thunkAPI) => {
//         try {
//             const res = await BASE_API.get("content/content");
//             return res.data;
//         } catch (error: any) {
//             return thunkAPI.rejectWithValue(
//                 error?.response?.data || { message: "Fetching failed!" }
//             );
//         }
//     }
// );

export const getContent = createAsyncThunk(
    "content/getContent",
    async ({ page, limit }: any, { rejectWithValue }) => {
        try {
            const res = await BASE_API.get("content/content", {
                params: { page, limit },
            });
            return res.data;
        } catch (err: any) {
            return rejectWithValue(err.response?.data);
        }
    }
);


// ---------------------- GET ONE ------------------------
export const getContentId = createAsyncThunk(
    "content/getContentId",
    async (id: string, thunkAPI) => {
        try {
            const res = await BASE_API.get(`api/instructor/${id}`);
            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.response?.data || { message: "Content not found!" }
            );
        }
    }
);

// ---------------------- UPDATE ------------------------
export const updateContent = createAsyncThunk(
    "content/updateContent",
    async ({ id, data }: { id: string; data: any }, thunkAPI) => {
        try {
            const res = await BASE_API.put(`api/instructor/${id}`, data);
            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.response?.data || { message: "Update failed!" }
            );
        }
    }
);

// ---------------------- DELETE ------------------------
export const deleteContent = createAsyncThunk(
    "content/deleteContent",
    async (id: string, thunkAPI) => {
        try {
            const res = await BASE_API.delete(`api/instructor/${id}`);
            return { id, data: res.data };
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.response?.data || { message: "Delete failed!" }
            );
        }
    }
);

// ---------------------- SLICE ------------------------
const contentSlice = createSlice({
    name: "content",
    initialState,
    reducers: {
        clearSelected: (state) => {
            state.selected = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // ---------------- CREATE ----------------
            .addCase(createContent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createContent.fulfilled, (state, action) => {
                state.loading = false;
                state.content.push(action.payload);
            })

            .addCase(createContent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as any;
            })



            // ---------------- GET ALL ----------------
            .addCase(getContent.pending, (state) => {
                state.loading = true;
            })
            .addCase(getContent.fulfilled, (state, action) => {
                console.log("✅ getContent Success:", action.payload);
                state.loading = false;
                state.content = action.payload.data;
                state.currentPage = action.payload.page;
                state.totalPages = action.payload.pages;
            })
            .addCase(getContent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ---------------- GET ONE ----------------
            .addCase(getContentId.pending, (state) => {
                state.loading = true;
            })
            .addCase(getContentId.fulfilled, (state, action) => {
                state.loading = false;
                state.selected = action.payload;
            })
            .addCase(getContentId.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ---------------- UPDATE ----------------
            .addCase(updateContent.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateContent.fulfilled, (state, action) => {
                state.loading = false;
                state.content = state.content.map((item: any) =>
                    item._id === action.payload._id ? action.payload : item
                );
            })
            .addCase(updateContent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ---------------- DELETE ----------------
            .addCase(deleteContent.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteContent.fulfilled, (state, action) => {
                state.loading = false;
                const removeId = action.payload.id;
                state.content = state.contentx.filter((item: any) => item._id !== removeId);
            })
            .addCase(deleteContent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

// ---------------------- EXPORTS ------------------------
export const { clearSelected } = contentSlice.actions;
export default contentSlice.reducer;
