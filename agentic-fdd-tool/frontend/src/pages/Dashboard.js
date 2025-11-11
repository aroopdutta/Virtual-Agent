import React from 'react';
import { Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import DescriptionIcon from '@mui/icons-material/Description';
import CodeIcon from '@mui/icons-material/Code';

function Dashboard() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <AddIcon fontSize="large" color="primary" />
              <Typography variant="h6" gutterBottom>
                New Requirement
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Start by inputting your requirement in natural language
              </Typography>
              <Button variant="contained" onClick={() => navigate('/requirement')}>
                Get Started
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <DescriptionIcon fontSize="large" color="primary" />
              <Typography variant="h6" gutterBottom>
                View Stories
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Review and manage your user stories
              </Typography>
              <Button variant="outlined" onClick={() => navigate('/stories')}>
                View Stories
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <CodeIcon fontSize="large" color="primary" />
              <Typography variant="h6" gutterBottom>
                Generate Code
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Auto-generate implementation code from stories
              </Typography>
              <Button variant="outlined" onClick={() => navigate('/code')}>
                Generate Code
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Dashboard;
