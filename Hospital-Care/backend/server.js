const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let strandsProcess = null;
let outputBuffer = '';
let isWaitingForResponse = false;
let responseResolver = null;

// Initialize strands agent
function initializeStrandsAgent() {
  if (strandsProcess) return;
  
  const agentPath = path.join(__dirname, '../../amazon-bedrock-agentcore-samples/02-use-cases/healthcare-appointment-agent');
  
  strandsProcess = spawn('cmd', ['/c', 'chcp 65001 && set PYTHONIOENCODING=utf-8 && .venv\\Scripts\\python.exe strands_agent.py --gateway_id healthcare-agw-crqxo803eb'], {
    cwd: agentPath,
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { 
      ...process.env, 
      PYTHONUNBUFFERED: '1',
      PYTHONIOENCODING: 'utf-8'
    }
  });

  strandsProcess.stdout.on('data', (data) => {
    const output = data.toString();
    console.log('Raw output:', output);
    
    if (isWaitingForResponse) {
      outputBuffer += output;
      
      // Look for complete bot response
      if (output.includes('👤 You:')) {
        // Extract everything between 🤖 Healthcarebot: and 👤 You:
        const botResponseMatch = outputBuffer.match(/🤖 Healthcarebot: ([\s\S]*?)👤 You:/g);
        
        if (botResponseMatch) {
          let response = botResponseMatch[botResponseMatch.length - 1]
            .replace('🤖 Healthcarebot: ', '')
            .replace('👤 You:', '')
            .replace(/Tool #\d+: [^\n]+/g, '')
            .trim();
          
          if (response && responseResolver) {
            responseResolver(response);
            responseResolver = null;
            outputBuffer = '';
            isWaitingForResponse = false;
          }
        }
      }
    }
  });

  strandsProcess.stderr.on('data', (data) => {
    console.error('Strands error:', data.toString());
  });

  strandsProcess.on('close', (code) => {
    console.log('Strands process closed with code:', code);
    strandsProcess = null;
  });
}

// Send message to strands agent
app.post('/api/strands-message', async (req, res) => {
  const { message } = req.body;

  try {
    if (!strandsProcess) {
      initializeStrandsAgent();
      // Wait for initialization
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    // Send message
    isWaitingForResponse = true;
    outputBuffer = '';
    strandsProcess.stdin.write(message + '\n');

    // Wait for response
    const response = await new Promise((resolve, reject) => {
      responseResolver = resolve;
      setTimeout(() => {
        if (responseResolver) {
          responseResolver(outputBuffer || 'Response taking longer than expected. The strands agent is processing your request through AWS services.');
          responseResolver = null;
          isWaitingForResponse = false;
        }
      }, 60000);
    });

    res.json({ response });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset conversation
app.post('/api/reset', (req, res) => {
  if (strandsProcess) {
    strandsProcess.kill();
    strandsProcess = null;
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log('Initializing strands agent...');
  initializeStrandsAgent();
});