import React from 'react';
import { Container, Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

function UserStories() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        User Stories
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>User stories will be displayed here</Typography>
      </Paper>
    </Container>
  );
}

export default UserStories;
