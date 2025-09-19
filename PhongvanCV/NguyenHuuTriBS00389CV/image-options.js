// Image handling functionality
document.addEventListener('DOMContentLoaded', function() {
    const profileImage = document.getElementById('profileImage');
    
    // 1. Upload image
    const uploadBtn = document.createElement('button');
    uploadBtn.textContent = 'Tải ảnh lên';
    uploadBtn.className = 'btn btn-upload';
    uploadBtn.onclick = function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    profileImage.src = event.target.result;
                    localStorage.setItem('profileImage', event.target.result);
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    };

    // 2. Generate from name
    const generateBtn = document.createElement('button');
    generateBtn.textContent = 'Tạo từ tên';
    generateBtn.className = 'btn btn-generate';
    generateBtn.onclick = function() {
        const canvas = document.createElement('canvas');
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');
        const colors = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const name = 'Nguyễn Hữu Trí';
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
        
        ctx.font = 'bold 80px Arial';
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(initials, canvas.width/2, canvas.height/2);
        
        profileImage.src = canvas.toDataURL('image/png');
    };

    // Add buttons to container
    const container = document.createElement('div');
    container.className = 'image-options';
    container.appendChild(uploadBtn);
    container.appendChild(generateBtn);
    
    const profileContainer = document.querySelector('.profile-img-container');
    profileContainer.parentNode.insertBefore(container, profileContainer.nextSibling);

    // Load saved image
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        profileImage.src = savedImage;
    } else {
        // Default image
        profileImage.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiMzNDk4ZGIiLz48dGV4dCB4PSI1MCIgeT0iNTUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI0MCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+TlQ8L3RleHQ+PC9zdmc+';
    }
});
