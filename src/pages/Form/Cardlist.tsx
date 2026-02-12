import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Paper, Divider, IconButton } from "@mui/material";
import { useEffect } from "react"
import { cardthunk, deletecard } from "../../redux/Card/CardThunk";
import { type AppDispatch, type RootState } from "../../redux/store";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from "react-router-dom";
import VisibilityIcon from '@mui/icons-material/Visibility';



function Cardlist() {
  const { card } = useSelector((state: RootState) => state.card);
  const dispatch = useDispatch<AppDispatch>();


  const navigate = useNavigate();
  useEffect(() => {
    dispatch(cardthunk())
  }, []);


  const handleEdit = (ItemId: any) => {
    navigate(`/editcard/${ItemId}`)
  }

  const handledelete = (ItemId: string) => {
    if (ItemId) {
      alert("are you sure you want to delete")
    }
    dispatch(deletecard(ItemId));
  }

  const handleview = (ItemId: string) => {
    navigate(`/Cardlist/Card_detail/${ItemId}`);
  }

  return (
    <>
      <div style={{
        height: "100vh",
        overflowX: "scroll",
      }}>
        <div
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: "white",
            zIndex: 1000,
          }}
        >

          <h2 style={{ display: "flex", justifyContent: "center", height: "60px", margin: "0" }}> Card List -</h2>
          <Divider />
        </div>
        <Box
          sx={{
            marginTop: "20px",
            paddingTop: "5px",
            bgcolor: "white",
            display: "flex",
            flexDirection: "column",
            gap: 1,
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "9px ",

          }}
        >

          {card && card.length > 0 && card?.map((item: any) => (
            <Paper sx={{ p: 4, width: 400, }} key={item.id}>
              <Typography>Title: {item?.title}</Typography>
              <Typography>Description: {item?.description}</Typography>
              {item.image && (
                <img
                  src={`${item.image}`}
                  alt="card"
                  style={{ width: "100%", marginTop: "10px", borderRadius: "8px", height: "500px" }}
                   />

              )}
              <div style={{ display: "flex", justifyContent: "end", gap: 10 }}>
                <IconButton onClick={() => handleEdit(item.id)} style={{ cursor: "pointer" }}><EditIcon /></IconButton>
                <IconButton onClick={() => handledelete(item.id)} style={{ cursor: "pointer" }}> <DeleteIcon /></IconButton>
                <IconButton onClick={() => handleview(item.id)} style={{ cursor: "pointer" }}>< VisibilityIcon /></IconButton>
              </div>

            </Paper>
          ))}
        </Box>

      </div>
    </>
  )
}

export default Cardlist



//  /Cardlist/card_detail/112