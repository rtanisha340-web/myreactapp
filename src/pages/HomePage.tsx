import { Box, Typography, Card, CardActions, CardContent, CardMedia, Button, Divider } from "@mui/material";
import tree from "../assets/tree.png";

export default function HomePage() {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#f4f6f8",
                
            }}
        >
           <h2 style={{display:"flex",justifyContent:"center"}}>Home</h2>
   <Divider/>

 

            {/* Content Section */}
            <Box
                sx={{
                    display: "flex",
                    gap: 3,
                    justifyContent:"center",
                    flexWrap: "wrap",
                    marginTop:"20px"
                }}
            >
                <Card
                    sx={{
                        maxWidth: 345,
                        borderRadius: 2,
                        boxShadow: 4,
                    }}
                >
                    <CardMedia
                        component="img"
                        height="380"
                        image={tree}
                        alt="Tree"
                    />

                    <CardContent>
                        <Typography gutterBottom variant="h6">
                            Tree
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Lizards are a widespread group of squamate reptiles, with over
                            6,000 species, ranging across all continents except Antarctica.
                        </Typography>
                    </CardContent>

                    <CardActions sx={{ px: 2, pb: 2 }}>
                        <Button size="small" variant="outlined">
                            Share
                        </Button>
                        <Button size="small" variant="contained">
                            Learn More
                        </Button>
                    </CardActions>
                </Card>
            </Box>
        </Box>
    );
}
