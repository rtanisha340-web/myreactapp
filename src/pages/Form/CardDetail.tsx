import { Box, Card, Button, CardContent, Typography } from '@mui/material'
import type { RootState, AppDispatch } from '../../redux/store';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getCardDataById } from "../../redux/Card/CardThunk"

function CardDetail() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch<AppDispatch>();
    const { item } = useSelector(
        (state: RootState) => state.card
    );

    useEffect(() => {
        if (id) {
            dispatch(getCardDataById(id));
        }
    }, [id]);

    return (
        <div>
            <h3 style={{ display: "flex", justifyContent: "center", textDecoration: "underline" }}>Card Detail</h3>

            <Card sx={{ marginX: "auto", marginTop: 1, display: "flex", height: "50vh" }}>
                <CardContent sx={{ width: "50%" }}>
                    <span >
                        {item?.image && (
                            <Box
                                component={"img"}
                                src={item.image}
                                alt="card"
                                sx={{
                                    width: "100%",
                                    objectFit: "cover",
                                    borderRadius: 6,
                                    height: "100%"
                                }}
                            />
                        )}
                    </span>
                </CardContent>

                <CardContent sx={{ width: "50%" }}>
                    <span style={{ display: "flex", flexDirection: "column", height: "90%" }}>
                        <Typography variant="h6" >{item?.title}</Typography>
                        <Typography variant="h6" >{item?.description}</Typography>
                    </span>
                    <div style={{ display: "flex", justifyContent: "end" }}>
                        <Button variant="outlined" sx={{ borderRadius: 4, paddingX: 4, color: "black" }} onClick={() => navigate(-1)}>Back</Button>
                    </div>

                </CardContent>

            </Card>


        </div>
    );
}
export default CardDetail;
