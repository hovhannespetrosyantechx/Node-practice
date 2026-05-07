import fs from "fs/promises";
import path from "path";



async function organizeFolder(folderPath) {
  const files = await fs.readdir(folderPath);

  for (const file of files) {
    const ext = path.extname(file).substring(1);
    // console.log(ext);

    const destFolder = path.join(folderPath, ext);
    await fs.mkdir(destFolder, { recursive: true });

    const srcPath = path.join(folderPath, file);
    const destPath = path.join(destFolder, file);
    await fs.rename(srcPath, destPath);

    console.log(`Moved ${file} → ${ext}/`);

  }
}

organizeFolder('./files_to_orgnaize');