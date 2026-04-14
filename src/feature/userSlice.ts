import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserProps {
    first_name: string;
    last_name: string;
}

// Empty initial user list
const initialEmptyUserState: UserProps[] = [];

const userSlice = createSlice({
    name: "user",
    initialState: initialEmptyUserState,
    reducers: {
        addUser: (state, action: PayloadAction<UserProps>) => {
            // Add a new user
            state.push(action.payload);
        },
        removeUser: (state, action: PayloadAction<number>) => {
            // Remove a specific user based on an index
            state.splice(action.payload, 1);
        }
    }
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer;