import { createSlice } from '@reduxjs/toolkit'
const slice = createSlice({ name:'cart', initialState:{ items:[] }, reducers:{ addItem(state,action){ const it=action.payload; const found=state.items.find(i=>i.id===it.id); if(found) found.quantity+=it.quantity; else state.items.push(it)}, removeItem(state,action){ state.items=state.items.filter(i=>i.id!==action.payload)}, updateQty(state,action){ const {id,quantity}=action.payload; const it=state.items.find(i=>i.id===id); if(it) it.quantity=quantity }, clearCart(state){ state.items=[] } } })
export const { addItem, removeItem, updateQty, clearCart } = slice.actions
export default slice.reducer
