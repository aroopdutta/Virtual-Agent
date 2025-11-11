import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

function Settings() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Settings will be displayed here</Typography>
      </Paper>
    </Container>
  );
}

export default Settings;
