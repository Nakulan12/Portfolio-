const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const nakulResume = path.join(publicDir, "Nakul's Resume.pdf");
const nakulanRResume = path.join(publicDir, "Nakulan_R_Resume.pdf");

if (fs.existsSync(nakulResume)) {
  fs.copyFileSync(nakulResume, nakulanRResume);
  console.log("Successfully synchronized Nakul's Resume.pdf -> Nakulan_R_Resume.pdf!");
} else if (fs.existsSync(nakulanRResume)) {
  fs.copyFileSync(nakulanRResume, nakulResume);
  console.log("Successfully synchronized Nakulan_R_Resume.pdf -> Nakul's Resume.pdf!");
}
