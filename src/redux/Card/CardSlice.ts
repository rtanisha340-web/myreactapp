import { createSlice } from "@reduxjs/toolkit";
import { addCard, cardthunk, deletecard, getCardDataById, updatecard } from "./CardThunk";

interface Card {
  id?: number;
  title: string,
  description: string,
  image: string;
}

interface SliceState {
  loading: boolean;
  card: Card[];
  error: string | null | unknown;
  item:Card | null;
}

const initialState: SliceState = {
  loading: false,
  card: [],
  error: null,
  item:null,
};

const cardSlice = createSlice({
  name: "cardSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCard.fulfilled, (state, action) => {
        state.loading = false;
        state.card.push(action.payload);
      })
      .addCase(addCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
      })
      .addCase(cardthunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(cardthunk.fulfilled, (state, action) => {
        state.loading = false;
        state.card = action.payload;
        // console.log(state.card)
      })
      .addCase(cardthunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
       .addCase(deletecard.pending, (state) => {
        state.loading = true;
      })
      .addCase(deletecard.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload)
        state.card = state.card.filter((item:any)=>item.id !==action.payload)
      })
      .addCase(deletecard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getCardDataById.pending,(state)=>{
           state.loading = true;
      })
      .addCase(getCardDataById.fulfilled,(state,action)=>{
           state.loading=false;
           state.item=action.payload;
      })
      .addCase(getCardDataById.rejected,(state,action)=>{
        state.loading=false;
        state.error = action.payload;
      })

  },
});

export default cardSlice.reducer;