// Script: Xóa toàn bộ dữ liệu cũ và import lại dữ liệu mới lên MockAPI
const API_BASE_URL = 'https://69070030b1879c890ed88917.mockapi.io/orichid';
import fs from 'fs';

async function main() {
  console.log('🌸 Bắt đầu cập nhật MockAPI...\n');
  
  // 1. Lấy toàn bộ dữ liệu hiện tại
  const current = await fetch(API_BASE_URL).then(r => r.json());
  console.log(`Tìm thấy ${current.length} records hiện tại`);
  
  // 2. Xóa từng record
  for (const item of current) {
    await fetch(`${API_BASE_URL}/${item.id}`, { method: 'DELETE' });
    await new Promise(r => setTimeout(r, 200)); // tránh rate limit
  }
  console.log('✅ Đã xóa toàn bộ dữ liệu cũ!\n');

  // 3. Đọc dữ liệu mới từ file
  const newData = JSON.parse(fs.readFileSync('orchids-data-with-images.json', { encoding: 'utf8' }));
  console.log(`Chuẩn bị import ${newData.length} records mới...\n`);
  
  // 4. Import từng record mới
  for (const item of newData) {
    // Không gửi trường id vì MockAPI sẽ tự sinh
    const {id, ...body} = item;
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (response.ok) {
      console.log(`✅ Đã import: ${body.name} (image: ${body.image})`);
    } else {
      console.log(`❌ Lỗi import: ${body.name}`);
    }
    await new Promise(r => setTimeout(r, 200));
  }
  console.log('\n🎉 Hoàn thành! Dữ liệu đã được cập nhật lên MockAPI.');
}

main();
