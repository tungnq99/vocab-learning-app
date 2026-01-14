const fs = require('fs');
const path = require('path');

// Đọc file words.json
const wordsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'words.json'), 'utf8'));

// Tạo thư mục units nếu chưa có
const unitsDir = path.join(__dirname, 'units');
if (!fs.existsSync(unitsDir)) {
    fs.mkdirSync(unitsDir, { recursive: true });
}

// Tách từng unit ra file riêng
Object.keys(wordsData).forEach(unitName => {
    const unitWords = wordsData[unitName];
    const fileName = `${unitName.toLowerCase().replace(' ', '_')}.json`;
    const filePath = path.join(unitsDir, fileName);

    // Ghi file
    fs.writeFileSync(
        filePath,
        JSON.stringify(unitWords, null, 4),
        'utf8'
    );

    console.log(`✅ Created: ${fileName} (${unitWords.length} words)`);
});

console.log(`\n🎉 Done! Created ${Object.keys(wordsData).length} unit files in /units folder`);
