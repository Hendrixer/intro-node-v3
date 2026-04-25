import fs from 'fs/promises';

const readPjson = async () => {
  const pJsonUrl = new URL('./package.json', import.meta.url);
  const raw = await fs.readFile(pJsonUrl, 'utf-8');
  console.log(JSON.parse(raw));
};

// try {
//     await readPjson();
// } catch (err) {
//     console.error('Failed to read package.json:', err);
//     process.exitCode = 1;
// }


const writeFile = async () => {
    const newFIle = new URL('./demo.js', import.meta.url)
    await fs.writeFile(newFIle, 'console.log("Hello, world!");', 'utf-8');
    console.log('File created successfully');
    
};

try {
    await writeFile();
} catch (err) {
    console.error('Failed to write file:', err);
    process.exitCode = 1;
}
