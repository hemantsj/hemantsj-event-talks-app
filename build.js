const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data', 'talks.json');
const srcHtmlPath = path.join(__dirname, 'src', 'index.html');
const srcCssPath = path.join(__dirname, 'src', 'style.css');
const srcJsPath = path.join(__dirname, 'src', 'script.js');
const distDir = path.join(__dirname, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');

try {
    // 1. Read all the necessary files
    const talksData = fs.readFileSync(dataPath, 'utf8');
    let htmlContent = fs.readFileSync(srcHtmlPath, 'utf8');
    const cssContent = fs.readFileSync(srcCssPath, 'utf8');
    let jsContent = fs.readFileSync(srcJsPath, 'utf8');

    // 2. Inject the talk data into the JavaScript file content
    jsContent = jsContent.replace('<!-- TALK_DATA -->', talksData);

    // 3. Inject the CSS into the HTML
    htmlContent = htmlContent.replace('<!-- CSS will be injected here -->', `<style>${cssContent}</style>`);

    // 4. Inject the JavaScript into the HTML
    htmlContent = htmlContent.replace('<!-- JavaScript will be injected here -->', `<script>${jsContent}</script>`);

    // 5. Create the dist directory if it doesn't exist
    if (!fs.existsSync(distDir)) {
        fs.mkdirSync(distDir);
    }

    // 6. Write the final HTML to the dist directory
    fs.writeFileSync(distHtmlPath, htmlContent);

    console.log('Successfully created the website in dist/index.html');

} catch (error) {
    console.error('Error building the website:', error);
}
