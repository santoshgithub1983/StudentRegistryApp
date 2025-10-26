import express from 'express';
import cors from 'cors';
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`📥 [API] ${req.method} ${req.path}`);
  next();
});

// Load real student data
const loadStudents = async () => {
  try {
    const data = await readFile(join(__dirname, 'students.json'), 'utf8');
    const students = JSON.parse(data);
    console.log(`📚 [API] Loaded ${students.length} students from file`);
    return students;
  } catch (error) {
    console.error('❌ [API] Error loading students data:', error);
    return [];
  }
};

// Real API endpoint with actual data
app.get('/api/students', async (req, res) => {
  try {
    const { delay = 500 } = req.query;
    console.log(`🔄 [API] Fetching students with delay: ${delay}ms`);

    // Simulate real API processing delay
    await new Promise(resolve => setTimeout(resolve, parseInt(delay)));

    const students = await loadStudents();

    console.log(`✅ [API] Sending ${students.length} students to client`);

    res.json({
      success: true,
      data: students,
      timestamp: new Date().toISOString(),
      source: 'real-api-server'
    });
  } catch (error) {
    console.error('❌ [API] Error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString()
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  console.log('❤️ [API] Health check received');
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'student-api-server'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Student API Server',
    endpoints: {
      students: '/api/students',
      health: '/health'
    },
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`\n🎯 REAL API Server running on http://localhost:${PORT}`);
  console.log(`📚 API Endpoint: http://localhost:${PORT}/api/students`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
  console.log(`⏰ Started at: ${new Date().toISOString()}\n`);
});
