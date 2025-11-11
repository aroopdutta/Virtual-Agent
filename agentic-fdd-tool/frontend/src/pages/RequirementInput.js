import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { parseRequirement, generateStories } from '../services/api';

function RequirementInput() {
  const navigate = useNavigate();
  const [requirement, setRequirement] = useState('');
  const [context, setContext] = useState({});
  const [loading, setLoading] = useState(false);
  const [parsedData, setParsedData] = useState(null);
  const [clarifications, setClarifications] = useState({});

  const handleParse = async () => {
    if (!requirement.trim()) {
      toast.error('Please enter a requirement');
      return;
    }

    setLoading(true);
    try {
      const response = await parseRequirement(requirement, context);
      setParsedData(response.data.data);
      toast.success('Requirement parsed successfully!');
    } catch (error) {
      toast.error('Error parsing requirement: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateStories = async () => {
    setLoading(true);
    try {
      const response = await generateStories(requirement, clarifications, context);
      toast.success('User stories generated!');
      
      // Navigate to stories page with data
      navigate('/stories', { state: { stories: response.data.data } });
    } catch (error) {
      toast.error('Error generating stories: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerQuestion = (question, answer) => {
    setClarifications(prev => ({
      ...prev,
      [question]: answer,
    }));
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Input Requirement
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Describe Your Feature
        </Typography>
        <TextField
          multiline
          rows={6}
          fullWidth
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          placeholder="Describe what you want to build in natural language..."
          variant="outlined"
          sx={{ mb: 2 }}
        />
        
        <Button
          variant="contained"
          onClick={handleParse}
          disabled={loading || !requirement.trim()}
          startIcon={loading && <CircularProgress size={20} />}
        >
          {loading ? 'Analyzing...' : 'Analyze Requirement'}
        </Button>
      </Paper>

      {parsedData && (
        <>
          {/* Parsed Entities */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Identified Elements
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              {parsedData.parsedEntities?.map((entity, idx) => (
                <Chip
                  key={idx}
                  label={`${entity.type}: ${entity.value}`}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          </Paper>

          {/* Ambiguities */}
          {parsedData.ambiguities?.length > 0 && (
            <Paper sx={{ p: 3, mb: 3 }}>
              <Alert severity="warning" sx={{ mb: 2 }}>
                We found some ambiguities that need clarification
              </Alert>
              <List>
                {parsedData.ambiguities.map((ambiguity, idx) => (
                  <ListItem key={idx}>
                    <ListItemText
                      primary={ambiguity.aspect}
                      secondary={ambiguity.issue}
                    />
                    <Chip
                      label={ambiguity.impact}
                      color={ambiguity.impact === 'high' ? 'error' : 'warning'}
                      size="small"
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}

          {/* Follow-up Questions */}
          {parsedData.followUpQuestions?.length > 0 && (
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Clarification Questions
              </Typography>
              <List>
                {parsedData.followUpQuestions.map((q, idx) => (
                  <Box key={idx} sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {q.question}
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Your answer..."
                      onChange={(e) => handleAnswerQuestion(q.question, e.target.value)}
                      sx={{ mt: 1 }}
                    />
                    <Divider sx={{ mt: 2 }} />
                  </Box>
                ))}
              </List>
            </Paper>
          )}

          {/* Suggested Scope */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Suggested Scope
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="success.main">
                In Scope:
              </Typography>
              <List dense>
                {parsedData.suggestedScope?.inScope?.map((item, idx) => (
                  <ListItem key={idx}>
                    <ListItemText primary={`• ${item}`} />
                  </ListItem>
                ))}
              </List>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="error.main">
                Out of Scope:
              </Typography>
              <List dense>
                {parsedData.suggestedScope?.outOfScope?.map((item, idx) => (
                  <ListItem key={idx}>
                    <ListItemText primary={`• ${item}`} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Paper>

          {/* Generate Stories Button */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleGenerateStories}
              disabled={loading}
            >
              Generate User Stories
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
}

export default RequirementInput;
