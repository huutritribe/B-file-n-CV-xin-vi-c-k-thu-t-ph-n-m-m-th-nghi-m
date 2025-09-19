// CV Data - This will be used to dynamically populate the website
const cvData = {
    personalInfo: {
        name: "Nguyễn Hữu Trí",
        title: "Full-Stack Developer",
        email: "trinhdep13@gmail.com",
        phone: "+84 333 123 456",
        address: "Ấp Thới Tứ, xã Đông Thạnh, TP.HCM",
        birthDate: "01/01/2000",
        website: "portfolio.nguyenhuutri.com",
        about: "Là một lập trình viên đam mê công nghệ với kinh nghiệm phát triển các ứng dụng web hiện đại. Tôi tập trung vào việc tạo ra các giải pháp phần mềm chất lượng cao, dễ bảo trì và mang lại trải nghiệm người dùng tuyệt vời.",
        stats: [
            { number: 50, label: "Dự án hoàn thành" },
            { number: 30, label: "Khách hàng hài lòng" },
            { number: 3, label: "Năm kinh nghiệm" }
        ]
    },
    
    skills: {
        frontend: [
            { name: 'HTML5', level: 95 },
            { name: 'CSS3', level: 90 },
            { name: 'JavaScript', level: 85 },
            { name: 'React.js', level: 80 },
            { name: 'Vue.js', level: 75 },
            { name: 'TypeScript', level: 70 }
        ],
        backend: [
            { name: 'Node.js', level: 85 },
            { name: 'Express.js', level: 80 },
            { name: 'Python', level: 75 },
            { name: 'Django', level: 70 },
            { name: 'PHP', level: 65 },
            { name: 'Java', level: 60 }
        ],
        others: [
            { name: 'Git', level: 90 },
            { name: 'Docker', level: 80 },
            { name: 'AWS', level: 70 },
            { name: 'MongoDB', level: 75 },
            { name: 'MySQL', level: 80 },
            { name: 'RESTful APIs', level: 85 }
        ]
    },
    
    experience: [
        {
            id: 1,
            title: 'Full-Stack Developer',
            company: 'Công ty Cổ phần Giải pháp Công nghệ FPT',
            period: '2023 - Hiện tại',
            description: 'Phát triển và duy trì các ứng dụng web sử dụng React và Node.js. Xây dựng API RESTful với Express.js và MongoDB. Tối ưu hiệu suất ứng dụng, giảm thời gian tải trang 40%. Làm việc theo mô hình Agile/Scrum.'
        },
        {
            id: 2,
            title: 'Frontend Developer',
            company: 'Công ty TNHH MTV Công nghệ ABC',
            period: '2021 - 2023',
            description: 'Phát triển giao diện người dùng với React và Redux. Xây dựng các component tái sử dụng. Viết unit test với Jest và React Testing Library.'
        },
        {
            id: 3,
            title: 'Thực tập sinh Lập trình Web',
            company: 'Công ty Cổ phần Công nghệ XYZ',
            period: '2020 - 2021',
            description: 'Hỗ trợ phát triển các tính năng mới cho sản phẩm của công ty. Học hỏi và áp dụng các công nghệ mới vào dự án thực tế.'
        }
    ],
    
    education: [
        {
            id: 1,
            degree: 'Cao đẳng Kỹ thuật Phần mềm',
            school: 'Cao đẳng Anh Quốc BTEC FPT',
            period: '2021 - 2024',
            description: 'Chuyên ngành: Phát triển Phần mềm. Điểm trung bình: 3.2/4.0. Đồ án tốt nghiệp: Xây dựng hệ thống quản lý nhà hàng sử dụng MERN Stack.'
        },
        {
            id: 2,
            degree: 'Chứng chỉ Lập trình Web Full-Stack',
            school: 'Trung tâm Đào tạo Công nghệ TechMaster',
            period: '2020 - 2021',
            description: 'Học và thực hành xây dựng ứng dụng web full-stack với HTML, CSS, JavaScript, Node.js, Express, MongoDB và React.'
        },
        {
            id: 3,
            degree: 'THPT Chuyên Lê Hồng Phong',
            school: 'Trường THPT Chuyên Lê Hồng Phong',
            period: '2018 - 2021',
            description: 'Chuyên Toán. Thành viên câu lạc bộ Tin học của trường. Đạt giải Nhì học sinh giỏi cấp tỉnh môn Tin học.'
        }
    ],
    
    projects: [
        {
            id: 1,
            title: 'Hệ Thống Quản Lý Bán Hàng',
            category: 'web',
            description: 'Phần mềm quản lý bán hàng đa chi nhánh với đầy đủ tính năng quản lý kho, bán hàng và báo cáo.',
            technologies: 'React, Node.js, MongoDB, Express',
            demo: '#',
            source: '#',
            image: 'project1.jpg'
        },
        {
            id: 2,
            title: 'Ứng Dụng Quản Lý Tài Chính Cá Nhân',
            category: 'app',
            description: 'Ứng dụng giúp người dùng theo dõi thu chi, lập ngân sách và phân tích tài chính cá nhân.',
            technologies: 'Vue.js, Firebase, Chart.js',
            demo: '#',
            source: '#',
            image: 'project2.jpg'
        },
        {
            id: 3,
            title: 'Trang Web Tin Tức Công Nghệ',
            category: 'web',
            description: 'Trang web tổng hợp tin tức công nghệ với chức năng tìm kiếm, phân loại và bình luận bài viết.',
            technologies: 'Next.js, Node.js, PostgreSQL',
            demo: '#',
            source: '#',
            image: 'project3.jpg'
        },
        {
            id: 4,
            title: 'Hệ Thống Đặt Lịch Hẹn',
            category: 'app',
            description: 'Ứng dụng đặt lịch hẹn cho các dịch vụ làm đẹp với tính năng xếp lịch tự động và nhắc lịch.',
            technologies: 'React Native, Firebase, Redux',
            demo: '#',
            source: '#',
            image: 'project4.jpg'
        },
        {
            id: 5,
            title: 'Website Bán Hàng Thời Trang',
            category: 'web',
            description: 'Website thương mại điện tử bán quần áo thời trang với đầy đủ tính năng thanh toán và quản lý đơn hàng.',
            technologies: 'React, Node.js, MongoDB, Stripe',
            demo: '#',
            source: '#',
            image: 'project5.jpg'
        },
        {
            id: 6,
            title: 'Ứng Dụng Học Tiếng Anh',
            category: 'app',
            description: 'Ứng dụng học tiếng Anh qua video và bài tập tương tác với tính năng nhận diện giọng nói.',
            technologies: 'Flutter, Node.js, MongoDB, WebRTC',
            demo: '#',
            source: '#',
            image: 'project6.jpg'
        }
    ],
    
    socialLinks: [
        { name: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/nguyenhuutri' },
        { name: 'LinkedIn', icon: 'fab fa-linkedin', url: 'https://linkedin.com/in/nguyenhuutri' },
        { name: 'Facebook', icon: 'fab fa-facebook', url: 'https://facebook.com/nguyenhuutri' },
        { name: 'Twitter', icon: 'fab fa-twitter', url: 'https://twitter.com/nguyenhuutri' }
    ]
};

// Export the data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = cvData;
}
