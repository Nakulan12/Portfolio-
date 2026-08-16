const fs = require('fs');
const path = require('path');

// Generate exact authentic PDF for Nakulan R. based on official resume document
function generateExactPDF(filePath) {
  const streamContent = `BT
/F1 22 Tf
220 740 Td
(NAKULAN R) Tj
0 -20 Td
/F2 10 Tf
-45 0 Td
(M.Sc Software Systems Student  |  Backend Developer  |  Blockchain Enthusiast) Tj
0 -16 Td
12 0 Td
(nakulanr307@gmail.com   |   +919842887813   |   Coimbatore) Tj
0 -16 Td
40 0 Td
(GitHub: github.com/Nakulan12   |   LinkedIn: linkedin.com/in/nakulan-r) Tj

0 -32 Td
-227 0 Td
/F1 12 Tf
(EDUCATION) Tj
0 -4 Td
0 0 m 510 0 l s
0 -16 Td
/F1 10 Tf
(Sri Krishna Arts and Science College \(SKASC\)) Tj
310 0 Td
/F2 10 Tf
(Coimbatore, Tamil Nadu, India) Tj
-310 -14 Td
/F2 10 Tf
(M.Sc Software Systems \(5-Year Integrated Program\)) Tj
310 0 Td
(June 2024 - March 2029) Tj
-310 -14 Td
/F3 10 Tf
(CGPA: 8.0) Tj

0 -28 Td
/F1 12 Tf
(EXPERIENCE) Tj
0 -4 Td
0 0 m 510 0 l s
0 -16 Td
/F1 10 Tf
(Kural.offl  |  Technical Specialist) Tj
310 0 Td
/F2 10 Tf
(Hybrid  |  October 2025 - Present) Tj
-310 -14 Td
(  - Provided technical support and troubleshooting for software systems and operational workflows.) Tj
0 -12 Td
(  - Assisted in process optimization and resolution of technical issues to improve system reliability.) Tj

0 -18 Td
/F1 10 Tf
(PiXel CognitiX  |  Developer) Tj
310 0 Td
/F2 10 Tf
(Hybrid  |  September 2025 - October 2025) Tj
-310 -14 Td
(  - Contributed to application development, testing, and debugging to enhance software functionality.) Tj
0 -12 Td
(  - Collaborated with development teams to implement features and improve system performance.) Tj

0 -18 Td
/F1 10 Tf
(CloudsBySunil  |  Frontend Developer Intern) Tj
310 0 Td
/F2 10 Tf
(Remote  |  June 2025 - September 2025) Tj
-310 -14 Td
(  - Developed responsive user interfaces using React.js and Tailwind CSS for web applications.) Tj
0 -12 Td
(  - Integrated frontend components with APIs and improved user experience across devices.) Tj

0 -28 Td
/F1 12 Tf
(SKILLS) Tj
0 -4 Td
0 0 m 510 0 l s
0 -16 Td
/F2 10 Tf
(Programming Languages:   JavaScript, Python, C++) Tj
0 -14 Td
(Libraries / Frameworks:   Node.js, Express.js, React.js, Tailwind CSS) Tj
0 -14 Td
(Tools / Platforms:             Git, GitHub, VS Code, Postman, MongoDB Atlas, Docker) Tj
0 -14 Td
(Databases:                       MongoDB, SQL) Tj

0 -28 Td
/F1 12 Tf
(PROJECTS / OPEN-SOURCE) Tj
0 -4 Td
0 0 m 510 0 l s
0 -16 Td
/F1 10 Tf
(SmartTrack Railway Crack Detection System) Tj
310 0 Td
/F3 10 Tf
(React.js, Node.js, MongoDB, IoT) Tj
-310 -14 Td
/F2 10 Tf
(  - Developed an IoT-powered railway monitoring system for real-time crack detection and safety alerts.) Tj
0 -12 Td
(  - Built a full-stack dashboard using React.js, Node.js, and MongoDB for sensor data visualization.) Tj

0 -18 Td
/F1 10 Tf
(UDCF Blockchain-Based Secure Data System) Tj
310 0 Td
/F3 10 Tf
(TypeScript, Node.js, Blockchain) Tj
-310 -14 Td
/F2 10 Tf
(  - Designed a blockchain-based platform to enhance data security, integrity, and traceability.) Tj
0 -12 Td
(  - Developed backend modules and secure workflows using TypeScript and Node.js.) Tj

0 -18 Td
/F1 10 Tf
(Smart ICD Mapping System) Tj
310 0 Td
/F3 10 Tf
(TypeScript, Backend Systems, SQL) Tj
-310 -14 Td
/F2 10 Tf
(  - Developed a healthcare data mapping platform for efficient classification of medical information.) Tj
0 -12 Td
(  - Designed scalable backend workflows and optimized SQL-based data processing for data retrieval.) Tj

0 -28 Td
/F1 12 Tf
(HONORS & AWARDS) Tj
0 -4 Td
0 0 m 510 0 l s
0 -16 Td
/F2 10 Tf
(  - HackVision 2025 - Secured 2nd Prize for innovation and solution development) Tj
0 -14 Td
(  - TechExpo 2025 - Achieved Top 5 Finalist position among competing teams) Tj
0 -14 Td
(  - Hackathon 2025 - Sustainable Cities Theme - SmartTrack project selected under Sustainable Cities category) Tj
0 -14 Td
(  - National Level Hackathons - Selected as National Level Finalist in 5+ hackathons) Tj
0 -14 Td
(  - Technical Paper Presentation - Eclipse Net - Presented Eclipse Net project concepts in paper presentation) Tj
ET`;

  const pdfContent = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kinds [ /Page ] /Count 1 /Kids [ 3 0 R ] >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
6 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>
endobj
7 0 obj
<< /Length ${streamContent.length} >>
stream
${streamContent}
endstream
endobj
xref
0 8
0000000000 65535 f 
0000000010 00000 n 
0000000068 00000 n 
0000000143 00000 n 
0000000288 00000 n 
0000000359 00000 n 
0000000425 00000 n 
0000000498 00000 n 
trailer
<< /Size 8 /Root 1 0 R >>
startxref
${600 + streamContent.length}
%%EOF`;

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, pdfContent);
}

generateExactPDF(path.join(__dirname, 'public', 'Nakulan_R_Resume.pdf'));
console.log('Successfully generated authentic public/Nakulan_R_Resume.pdf!');
