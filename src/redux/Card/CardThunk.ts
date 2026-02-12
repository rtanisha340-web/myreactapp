import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Card } from "./CardSlice";


export const addCard = createAsyncThunk(
  "card/addCard",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await fetch("http://localhost:3000/Card", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.error || "Failed to add card");
      }

      return data;
    } catch (error) {
      return rejectWithValue(error || "Something went wrong");
    }
  }
);

export const cardthunk = createAsyncThunk
  (
    "card/Cardthunk",
    async (_, { rejectWithValue }) => {
      try {
        const response = await fetch("http://localhost:3000/Card", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (!response.ok) {
          return rejectWithValue(data.error || "Failed to fetch");
        }

        return data;
      } catch {
        return rejectWithValue("Something went wrong");
      }
    }
  );

export const updatecard = createAsyncThunk(
  "card/updatecard", async (payload:Card, { rejectWithValue }) => {
 
    
    try {
      const res = await fetch(`http://localhost:3000/Card/${payload.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        throw new Error("Failed to add data");
      }
    } catch (error) {
      console.log(error);
      return rejectWithValue("Something went wrong");
    }
  }
)

export const deletecard = createAsyncThunk(
  "card/deletecard",
  async (ItemId: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`http://localhost:3000/Card/${ItemId}/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },

          
      });
   
       if (!res.ok) {
        throw new Error("Failed to delete data");
      }
      return ItemId;
    } catch (error) {
      console.log(error);
      return rejectWithValue("Something went wrong");
    }
  }
)





export const getCardDataById = createAsyncThunk
  (
    "card/getCardDataById",
    async (ItemId: string, { rejectWithValue }) => {
      try {
        const response = await fetch(`http://localhost:3000/Card/${ItemId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (!response.ok) {
          return rejectWithValue(data.error || "Failed to fetch");
        }

        return data;
      } catch {
        return rejectWithValue("Something went wrong");
      }
    }
  );
