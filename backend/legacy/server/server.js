const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'data', 'routines.json');

app.use(express.json());

const ensureDataFile = () => {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
};

const readRoutines = () => {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeRoutines = (routines) => {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(routines, null, 2));
};

app.get('/api/routines', (req, res) => {
  try {
    res.json(readRoutines());
  } catch (err) {
    res.status(500).json({ error: 'Failed to read routines.' });
  }
});

app.post('/api/routines', (req, res) => {
  try {
    const body = req.body;
    if (!body || typeof body !== 'object' || !body.id || !body.title) {
      return res.status(400).json({ error: 'Invalid routine data.' });
    }

    const routines = readRoutines();
    const exists = routines.some(
      (r) => r.title.trim().toLowerCase() === String(body.title).trim().toLowerCase()
    );

    if (exists) {
      return res.status(409).json({ error: 'Duplicate routine.' });
    }

    routines.push(body);
    writeRoutines(routines);
    res.status(201).json(body);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save routine.' });
  }
});

app.put('/api/routines/:id', (req, res) => {
  try {
    const routines = readRoutines();
    const index = routines.findIndex((r) => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Routine not found.' });
    }

    routines[index] = { ...routines[index], ...req.body };
    writeRoutines(routines);
    res.json(routines[index]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update routine.' });
  }
});

app.delete('/api/routines/:id', (req, res) => {
  try {
    let routines = readRoutines();
    routines = routines.filter((r) => r.id !== req.params.id);
    writeRoutines(routines);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete routine.' });
  }
});

if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../../dist/my-angular-app/browser');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
