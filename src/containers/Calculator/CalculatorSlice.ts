import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface CalculatorState {
    correctPin: string;
    enteredPin: string;
    isCorrect: boolean | null;
}

const initialState: CalculatorState = {
    correctPin: "1337",
    enteredPin: "",
    isCorrect: null
};

export const CalculatorSlice = createSlice({
    name: 'calculator',
    initialState,
    reducers:{
        addEnteredPin(state, action: PayloadAction<string>) {
            if (state.enteredPin.length < 4) {
                state.enteredPin += action.payload;
            }
        },
        removeEnteredPin(state) {
            state.enteredPin = state.enteredPin.slice(0, -1);
        },
        checkPin(state) {
            state.isCorrect = state.enteredPin === state.correctPin;
        },

    }
});

export const {addEnteredPin, removeEnteredPin, checkPin} = CalculatorSlice.actions;
export const calculatorReducer = CalculatorSlice.reducer;

