const assert = require('assert');
  const fs = require('fs');
  const { execSync } = require('child_process');

  assert.ok(fs.existsSync('app.js'), 'app.js should exist');
  assert.ok(fs.existsSync('package.json'), 'package.json should exist');

  const app = fs.readFileSync('app.js', 'utf8');
  assert.ok(app.includes('http'), 'app.js should contain http server code');

  execSync('node --check app.js');

  console.log('All tests passed');
