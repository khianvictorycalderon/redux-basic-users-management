import { type RootState } from "./app/store";
import { useDispatch, useSelector } from "react-redux";

// Import the actions
import { addUser, removeUser } from "./feature/userSlice";
import { useState } from "react";

export default function App() {

  const users = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const [firstNameInput, setFirstNameInput] = useState<string>("");
  const [lastNameInput, setLastNameInput] = useState<string>("");

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">

        <div className="flex gap-2 my-4">
          <input 
            type="text"
            className="border border-black rounded-md p-2"
            value={firstNameInput}
            onChange={(e) => setFirstNameInput(e.target.value)}
            placeholder="Enter first name..."
          />

          <input 
            type="text"
            className="border border-black rounded-md p-2"
            value={lastNameInput}
            onChange={(e) => setLastNameInput(e.target.value)}
            placeholder="Enter last name..."
          />

          <br/>

          <button 
            className="px-6 py-2 rounded-md bg-blue-600 text-white cursor-pointer"
            onClick={() => {

              // Validate first
              if (!firstNameInput.trim() || !lastNameInput.trim()) {
                alert("Both first and last name are required!");
                return
              }

              // If passed the validation
              dispatch(addUser({
                first_name: firstNameInput,
                last_name: lastNameInput
              }));

              // Then clears the input
              setFirstNameInput("");
              setLastNameInput("");

            }}
          >
            Add User
          </button>
        </div>
        
        <table className="
          border border-collapse w-full
          [&_td]:border [&_td]:p-2
          [&_th]:border [&_th]:p-2
          ">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr>
                <td>{user.first_name}</td>
                <td>{user.last_name}</td>
                <td>
                  <button
                    className="px-6 py-2 rounded-md bg-red-600 text-white cursor-pointer"
                    onClick={() => dispatch(removeUser(index))}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}