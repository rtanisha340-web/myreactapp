import { createAsyncThunk } from "@reduxjs/toolkit";
import type { LoginUser, LoginPayload, } from "./type";

// export const loginUser = createAsyncThunk<
//   LoginUser[],        
//   LoginPayload,         
//   { rejectValue: string }  
// >(
//   "auth/loginUser",
//   async (loginData, { rejectWithValue }) => {
//     try {
//       const response = await fetch("http://localhost:3000/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(loginData)
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         return rejectWithValue(data.error || "Login failed");
//       }

//       return data; // { token: string }
//     } catch {
//       return rejectWithValue("Something went wrong");
//     }
//   }
// );


export const loginUser = createAsyncThunk<
  LoginUser,
  LoginPayload,
  { rejectValue: string }
>(
  "auth/loginUser",
  async (loginData, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/login");
      if (!res.ok) {
        return rejectWithValue("Failed to fetch users");
      }
      const data: LoginUser[] = await res.json();
      const user = data.find(
        (u) =>
          u.email === loginData.email &&
          u.password === loginData.password
      );
      if (!user) {
        return rejectWithValue("Invalid email or password");
      }
      return user;
    } catch (err) {
      return rejectWithValue("Something went wrong");
    }
  }
);



export const getUsers = createAsyncThunk
  (
    "auth/getUsers",
    async (_, { rejectWithValue }) => {
      try {
        const response = await fetch("http://localhost:3000/login", {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          },
        });

        const data = await response.json();

        if (!response.ok) {
          return rejectWithValue(data.error || "Failed to fetch");
        }

        return data; // { token: string }
      } catch {
        return rejectWithValue("Something went wrong");
      }
    }
  );


