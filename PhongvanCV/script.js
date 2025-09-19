document.addEventListener('DOMContentLoaded', function() {
    // Khởi tạo các hiệu ứng
    initScrollAnimation();
    initSkillBars();
    initImageUpload();
    initTooltips();
    initPrintButton();
    initDarkModeToggle();
    
    // Thêm sự kiện cho các tab kỹ năng
    const skillTabs = document.querySelectorAll('.skill-tab');
    skillTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Xóa class active khỏi tất cả các tab
            skillTabs.forEach(t => t.classList.remove('active'));
            // Thêm class active vào tab được click
            this.classList.add('active');
            
            // Ẩn tất cả các phần nội dung kỹ năng
            document.querySelectorAll('.skill-category').forEach(cat => {
                cat.style.display = 'none';
            });
            
            // Hiển thị phần nội dung tương ứng
            const targetId = this.getAttribute('data-target');
            document.getElementById(targetId).style.display = 'block';
        });
    });
    
    // Kích hoạt tab đầu tiên mặc định
    if (skillTabs.length > 0) {
        skillTabs[0].click();
    }
});

// Khởi tạo hiệu ứng scroll
function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                
                // Nếu là thanh kỹ năng, kích hoạt animation
                if (entry.target.classList.contains('progress')) {
                    const width = entry.target.getAttribute('data-percent');
                    entry.target.style.width = width + '%';
                }
            }
        });
    }, observerOptions);
    
    // Theo dõi tất cả các phần tử có class 'animate-on-scroll'
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
}

// Khởi tạo thanh kỹ năng
function initSkillBars() {
    const skillBars = document.querySelectorAll('.progress');
    skillBars.forEach(bar => {
        const percent = bar.getAttribute('data-percent');
        bar.style.width = '0%';
        bar.setAttribute('data-percent', percent);
    });
}

// Khởi tạo chức năng tải ảnh lên
function initImageUpload() {
    const profileImg = document.getElementById('profileImage');
    if (!profileImg) return;
    
    // Tạo avatar mặc định nếu không có ảnh
    if (!profileImg.complete || profileImg.naturalWidth === 0) {
        createInitialsAvatar();
    }
    
    // Thêm sự kiện click để tải ảnh lên
    profileImg.addEventListener('click', function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    profileImg.src = event.target.result;
                    // Lưu vào localStorage để giữ ảnh khi tải lại trang
                    localStorage.setItem('profileImage', event.target.result);
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    });
    
    // Kiểm tra nếu có ảnh trong localStorage
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        profileImg.src = savedImage;
    }
    
    // Thêm hiệu ứng khi di chuột vào ảnh
    profileImg.style.cursor = 'pointer';
    profileImg.title = 'Nhấn để thay đổi ảnh đại diện';
}

// Tạo avatar từ chữ cái đầu
function createInitialsAvatar() {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    
    // Màu nền ngẫu nhiên
    const colors = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c', '#34495e'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Vẽ nền
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Lấy chữ cái đầu từ tên
    const name = 'Nguyễn Hữu Trí';
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    
    // Vẽ chữ cái đầu
    ctx.font = 'bold 80px Arial';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, canvas.width/2, canvas.height/2);
    
    // Gán ảnh vào thẻ img
    document.getElementById('profileImage').src = canvas.toDataURL('image/png');
}

// Khởi tạo tooltip
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = element.getAttribute('data-tooltip');
        document.body.appendChild(tooltip);
        
        element.addEventListener('mouseenter', (e) => {
            const rect = element.getBoundingClientRect();
            tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2)}px`;
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            tooltip.classList.add('show');
        });
        
        element.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
        });
    });
}

// Khởi tạo nút in
function initPrintButton() {
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
}

// Khởi tạo chế độ tối/sáng
function initDarkModeToggle() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (!darkModeToggle) return;
    
    // Kiểm tra chế độ tối từ localStorage
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
    
    // Thêm sự kiện chuyển đổi chế độ tối/sáng
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('darkMode', 'disabled');
        }
    });
}

// Hàm tải xuống PDF
function downloadPDF() {
    const element = document.body;
    const opt = {
        margin: 10,
        filename: 'NguyenHuuTri_CV.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Tạm thời ẩn các nút không cần thiết khi in
    const buttons = document.querySelectorAll('.no-print');
    buttons.forEach(btn => btn.style.display = 'none');

    // Tạo và tải xuống PDF
    html2pdf().set(opt).from(element).save().then(() => {
        // Hiển thị lại các nút sau khi tạo xong
        buttons.forEach(btn => btn.style.display = '');
    });
}

// Thêm sự kiện cho nút tải xuống PDF
const downloadPdfBtn = document.getElementById('downloadPdf');
if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', downloadPDF);
}
