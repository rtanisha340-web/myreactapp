import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Paper, Divider } from "@mui/material";
import { type AppDispatch, type RootState } from "../redux/store";
import { useEffect } from "react";
import { getUsers } from "../redux/Auth/authThunk";

function Dashboard() {
  const { user, loading, error } = useSelector((state: RootState) => state.auth);
  // console.log("users...",user);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getUsers())
  }, []);

  return (
    <>
   <h2 style={{display:"flex",justifyContent:"center"}}>Student List -</h2>
   <Divider/>
    <Box
      sx={{
        paddingTop: "5px",
        bgcolor: "white",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "9px ",
        height:"100vh",
        overflowX:"scroll"
      }}
    >
      {user && user.length > 0 && user?.map((item) => (
        <Paper sx={{ p: 4, width: 400, }}>
          <Typography>Email: {item?.email}</Typography>
          <Typography>Password: {item?.password}</Typography>
        </Paper>
      ))}

    </Box>
     
    </>
  );
}

export default Dashboard;