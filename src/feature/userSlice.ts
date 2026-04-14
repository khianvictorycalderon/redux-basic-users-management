import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserProps {
    first_name: string;
    last_name: string;
}

// Initially empty list of users
const emptyUserInitialState: UserProps[] = [];

const userSlice = createSlice({
    name: "user",
    initialState: emptyUserInitialState,
    reducers: {
        addUser: (state, action: PayloadAction<UserProps>) => {
            state.push(action.payload);
        },
        removeUser: (state, action: PayloadAction<number>) => { // Index of the user you want to remove
            state.splice(action.payload, 1);
        }
    }
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer; // To be use in store.ts