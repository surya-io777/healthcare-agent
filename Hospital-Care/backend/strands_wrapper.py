import sys
import os
import subprocess
import codecs

# Set UTF-8 encoding
sys.stdout = codecs.getwriter('utf-8')(sys.stdout.detach())
sys.stderr = codecs.getwriter('utf-8')(sys.stderr.detach())

# Change to the healthcare agent directory
agent_dir = os.path.join(os.path.dirname(__file__), '..', '..', 'amazon-bedrock-agentcore-samples', '02-use-cases', 'healthcare-appointment-agent')
os.chdir(agent_dir)

# Run the strands agent
try:
    result = subprocess.run([
        sys.executable, 'strands_agent.py', 
        '--gateway_id', 'healthcare-agw-crqxo803eb'
    ], capture_output=False, text=True, encoding='utf-8')
except Exception as e:
    print(f"Error running strands agent: {e}")
    sys.exit(1)