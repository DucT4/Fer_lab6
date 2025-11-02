// Script to update MockAPI data with image URLs
const API_BASE_URL = 'https://69070030b1879c890ed88917.mockapi.io';

const imageUrls = [
  'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1551893478-7c0b7e14a29a?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1551893478-ebfc726e8c5f?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1583949759071-bca81e40e9d9?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1563207153-f403bf289096?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1551893478-f03d39a3e94c?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1551893478-d9d31e95caa6?w=500&h=500&fit=crop',
];

async function updateOrchids() {
  console.log('🌸 Bắt đầu cập nhật MockAPI...\n');
  
  for (let i = 1; i <= 22; i++) {
    try {
      // Get current data
      const getResponse = await fetch(`${API_BASE_URL}/orchid/${i}`);
      const orchid = await getResponse.json();
      
      // Update with new image URL (cycle through imageUrls array)
      const imageUrl = imageUrls[(i - 1) % imageUrls.length];
      orchid.image = imageUrl;
      
      // Update the record
      const updateResponse = await fetch(`${API_BASE_URL}/orchid/${i}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orchid),
      });
      
      if (updateResponse.ok) {
        console.log(`✅ Đã cập nhật orchid ID ${i} với hình ảnh mới`);
      } else {
        console.log(`❌ Lỗi cập nhật orchid ID ${i}`);
      }
      
      // Delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (error) {
      console.error(`❌ Lỗi với orchid ID ${i}:`, error.message);
    }
  }
  
  console.log('\n🎉 Hoàn thành! Hãy refresh trang web để xem kết quả.');
}

updateOrchids();
