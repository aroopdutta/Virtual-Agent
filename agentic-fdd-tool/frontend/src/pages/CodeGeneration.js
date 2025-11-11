import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tabs,
  Tab,
  Alert,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CodeIcon from '@mui/icons-material/Code';
import DownloadIcon from '@mui/icons-material/Download';
import { toast } from 'react-toastify';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { generateCode, getTechStacks } from '../services/api';

function CodeGeneration() {
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState('');
  const [techStack, setTechStack] = useState('react-node-firebase');
  const [availableStacks, setAvailableStacks] = useState({});
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    loadTechStacks();
    loadStories();
  }, []);

  const loadTechStacks = async () => {
    try {
      const response = await getTechStacks();
      setAvailableStacks(response.data.data);
    } catch (error) {
      toast.error('Error loading tech stacks');
    }
  };

  const loadStories = () => {
    // In real app, load from state or API
    const mockStories = [
      {
        id: 'US-001',
        title: 'User Login Feature',
        description: 'As a user, I want to log in so that I can access my account',
      },
    ];
    setStories(mockStories);
  };

  const handleGenerateCode = async () => {
    if (!selectedStory) {
      toast.error('Please select a user story');
      return;
    }

    setLoading(true);
    try {
      const story = stories.find(s => s.id === selectedStory);
      const response = await generateCode(story, techStack, {});
      setGeneratedCode(response.data.data);
      toast.success('Code generated successfully!');
    } catch (error) {
      toast.error('Error generating code: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadFile = (path, content) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = path.split('/').pop();
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadAllFiles = () => {
    if (!generatedCode) return;

    // Create zip file (in real app, use JSZip library)
    toast.info('In production, this would download a ZIP file with all code');
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Code Generation
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Select User Story</InputLabel>
            <Select
              value={selectedStory}
              onChange={(e) => setSelectedStory(e.target.value)}
              label="Select User Story"
            >
              {stories.map(story => (
                <MenuItem key={story.id} value={story.id}>
                  {story.id}: {story.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Tech Stack</InputLabel>
            <Select
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              label="Tech Stack"
            >
              {Object.entries(availableStacks).map(([key, stack]) => (
                <MenuItem key={key} value={key}>
                  {stack.frontend} + {stack.backend} + {stack.database}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Button
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} /> : <CodeIcon />}
          onClick={handleGenerateCode}
          disabled={loading || !selectedStory}
          fullWidth
          size="large"
        >
          {loading ? 'Generating Code...' : 'Generate Code'}
        </Button>
      </Paper>

      {generatedCode && (
        <>
          <Alert severity="success" sx={{ mb: 2 }}>
            Code generated successfully! Review the files below.
          </Alert>

          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={downloadAllFiles}
            >
              Download All Files
            </Button>
          </Box>

          <Paper sx={{ mb: 3 }}>
            <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)}>
              <Tab label="Frontend" />
              <Tab label="Backend" />
              <Tab label="Database" />
              <Tab label="Tests" />
              <Tab label="Integration Guide" />
            </Tabs>

            {/* Frontend Tab */}
            {activeTab === 0 && generatedCode.frontend && (
              <Box sx={{ p: 2 }}>
                {generatedCode.frontend.components?.map((component, idx) => (
                  <Accordion key={idx}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{component.path}</Typography>
                      <Button
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadFile(component.path, component.code);
                        }}
                        sx={{ ml: 'auto' }}
                      >
                        Download
                      </Button>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="caption" color="text.secondary" paragraph>
                        {component.description}
                      </Typography>
                      <SyntaxHighlighter language="javascript" style={vscDarkPlus}>
                        {component.code}
                      </SyntaxHighlighter>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}

            {/* Backend Tab */}
            {activeTab === 1 && generatedCode.backend && (
              <Box sx={{ p: 2 }}>
                {generatedCode.backend.routes?.map((route, idx) => (
                  <Accordion key={idx}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{route.path}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <SyntaxHighlighter language="javascript" style={vscDarkPlus}>
                        {route.code}
                      </SyntaxHighlighter>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}

            {/* Database Tab */}
            {activeTab === 2 && generatedCode.database && (
              <Box sx={{ p: 2 }}>
                <SyntaxHighlighter language="json" style={vscDarkPlus}>
                  {JSON.stringify(generatedCode.database, null, 2)}
                </SyntaxHighlighter>
              </Box>
            )}

            {/* Tests Tab */}
            {activeTab === 3 && generatedCode.tests && (
              <Box sx={{ p: 2 }}>
                {generatedCode.tests.unitTests?.map((test, idx) => (
                  <Accordion key={idx}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{test.path}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <SyntaxHighlighter language="javascript" style={vscDarkPlus}>
                        {test.code}
                      </SyntaxHighlighter>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}

            {/* Integration Guide Tab */}
            {activeTab === 4 && generatedCode.integration && (
              <Box sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Integration Steps
                </Typography>
                {generatedCode.integration.steps?.map((step, idx) => (
                  <Box key={idx} sx={{ mb: 3 }}>
                    <Typography variant="subtitle1" color="primary">
                      Step {step.step}: {step.title}
                    </Typography>
                    <Typography variant="body2" paragraph>
                      {step.description}
                    </Typography>
                    {step.commands && step.commands.length > 0 && (
                      <SyntaxHighlighter language="bash" style={vscDarkPlus}>
                        {step.commands.join('\n')}
                      </SyntaxHighlighter>
                    )}
                  </Box>
                ))}
              </Box>
            )}
          </Paper>
        </>
      )}
    </Container>
  );
}

export default CodeGeneration;
