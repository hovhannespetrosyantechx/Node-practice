const fs = require('fs').promises;
const path = require('path');

async function organizeFiles() {
  const files = await fs.readdir('./finles_to_organize');
  console.log(files);
}

organizeFiles()
