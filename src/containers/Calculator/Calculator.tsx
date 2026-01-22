import { Button, Grid, Paper, TextField} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../../app/store.ts";
import {addEnteredPin, checkPin, removeEnteredPin} from "./CalculatorSlice.ts";


const Calculator = () => {
    const pinValue = useSelector((state: RootState) => state.calculator.enteredPin);
    const isCorrect = useSelector((state: RootState) => state.calculator.isCorrect);
    const dispatch = useDispatch();

    const digits = ["1","2","3","4","5","6","7","8","9"];

    return (
        <>
            <Paper elevation={6} sx={{ width: 280, p: 3 }}>

                <TextField
                    fullWidth
                    type="password"
                    value={pinValue}
                    disabled
                    sx={{
                        mb: 2,
                        backgroundColor: isCorrect === null
                            ? "#fff"
                            : isCorrect
                                ? "lightgreen"
                                : "#ffcccc"
                    }}
                    slotProps={{
                        input: {
                            inputProps: {
                                maxLength: 4,
                                style: {
                                    textAlign: "center",
                                    fontSize: "24px",
                                    letterSpacing: "8px"
                                }
                            }
                        }
                    }}
                />

                <Grid container spacing={1}>
                    {digits.map((n) => (
                        <Grid size={4} key={n}>
                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => dispatch(addEnteredPin(n))}
                            >
                                {n}
                            </Button>
                        </Grid>
                    ))}

                    <Grid size={4}>
                        <Button
                            fullWidth
                            color="error"
                            variant="contained"
                            onClick={() => dispatch(removeEnteredPin())}
                        >
                            X
                        </Button>
                    </Grid>

                    <Grid size={4}>
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => dispatch(addEnteredPin("0"))}
                        >
                            0
                        </Button>
                    </Grid>

                    <Grid size={4}>
                        <Button
                            fullWidth
                            color="success"
                            variant="contained"
                            onClick={() => dispatch(checkPin())}
                        >
                            E
                        </Button>
                    </Grid>
                </Grid>
            </Paper>
        </>
    );
};

export default Calculator;