import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { Box, Button, Card, CardContent, TextField, Typography, } from "@mui/material";
import { addCard, getCardDataById, updatecard } from "../../redux/Card/CardThunk";
import { useNavigate, useParams } from "react-router-dom";


interface CardFormData {
  id?: string | number | null;
  title: string;
  description: string;
  image: string;
}

function AddCardForm() {
  const dispatch = useDispatch<AppDispatch>();
  const [formData, setFormData] = useState<CardFormData>({
    id: "",
    title: "",
    description: "",
    image: "",
  });
const navigate = useNavigate()
  const { item } = useSelector((state: RootState) => state.card);
  const params = useParams();
  const dataId = params.id as string;

  useEffect(() => {
    if (item && dataId) {
      setFormData({
        id: item.id,
        title: item.title,
        description: item.description,
        image: item.image,
      });
    }
  }, [item, dataId]);


  useEffect(() => {
    if (dataId) {
      dispatch(getCardDataById(dataId));
    }
  }, [dataId])





  // handle text inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { title, description, image } = formData;

    if (!title || !description || !image) {
      alert("All fields are required");
      return;
    }
    const id = item?.id;
    const payload = dataId ? { id, title, description, image } : { title, description, image };;

    if (dataId) {
      dispatch(updatecard(payload))
    } else {
      dispatch(addCard(payload));
    }

    navigate("/Cardlist")
    setFormData({
      id: "",
      title: "",
      description: "",
      image: "",
    });
  };
  return (
    <Card sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
      <CardContent>
        <Typography variant="h6" mb={2}>
          {dataId ? "Update Card" : " Add Card"}
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Description"
            name="description"
            multiline
            rows={3}
            value={formData.description}
            onChange={handleChange}
            margin="normal"
          />


          <Button
            variant="outlined"
            component="label"
            fullWidth
            sx={{ mt: 2 }}
          >
            {dataId ? "Update Image" : "Upload Image"}
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageUpload}
            />
          </Button>

          {formData.image && (
            <Box
              component="img"
              src={formData.image}
              alt="Preview"
              sx={{
                width: "100%",
                height: 180,
                objectFit: "cover",
                mt: 2,
                borderRadius: 1,
              }}
            />
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
          >
            {dataId ? "Update" : "Add"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default AddCardForm;
