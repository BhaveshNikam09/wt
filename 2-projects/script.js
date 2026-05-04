// Project Data
const projectData = {
    sdp: [
        {
            title: "Document Builder",
            icon: "bi-file-earmark-text",
            summary: "Multi-purpose document creation tool for resumes, CVs, and business cards",
            description: "Developed a comprehensive document builder application that enables users to create professional resumes, CVs, and business cards with customizable templates. The application features drag-and-drop functionality, real-time preview, export to multiple formats (PDF, DOCX), and cloud storage integration.",
            technologies: ["React.js", "Node.js", "Express", "MongoDB", "PDF.js"],
            semester: "Fall 2024",
            year: "2024"
        },
        {
            title: "Book Store CRM",
            icon: "bi-book",
            summary: "Customer relationship management system for bookstore",
            description: "Built a full-featured Customer Relationship Management system specifically designed for bookstore operations. The system manages customer profiles, purchase history, loyalty programs, and personalized book recommendations. Implemented inventory management, order processing, and sales analytics.",
            technologies: ["Java", "Spring Boot", "MySQL", "Hibernate", "JavaScript"],
            semester: "Spring 2024",
            year: "2024"
        }
    ],
    edi: [
        {
            title: "Underwater Garbage Detection Using YOLOv8",
            icon: "bi-water",
            summary: "AI-powered marine debris detection system",
            description: "Developed an advanced computer vision system using YOLOv8 deep learning architecture to detect and classify underwater garbage and marine debris. The system processes underwater images and videos in real-time, identifying various types of waste materials to aid in ocean cleanup efforts and environmental monitoring.",
            technologies: ["Python", "YOLOv8", "OpenCV", "TensorFlow", "PyTorch", "NumPy"],
            semester: "Fall 2024",
            year: "2024"
        },
        {
            title: "Bone Fracture Detection from Scratch Using CNN",
            icon: "bi-heart-pulse",
            summary: "Medical imaging analysis system",
            description: "Built a custom Convolutional Neural Network (CNN) from scratch for automated detection and classification of bone fractures from X-ray images. The deep learning model was trained on medical imaging datasets to identify various types of fractures including hairline, complete, and compound fractures.",
            technologies: ["Python", "CNN", "Keras", "TensorFlow", "NumPy", "Matplotlib"],
            semester: "Spring 2024",
            year: "2024"
        },
        {
            title: "Pet Health Monitoring Belt",
            icon: "bi-heart",
            summary: "IoT-based pet wellness tracking device",
            description: "Designed and developed an innovative IoT-enabled health monitoring belt for pets that tracks vital health parameters in real-time. The device monitors heart rate, body temperature, activity levels, and movement patterns, transmitting data to a mobile application for pet owners and veterinarians.",
            technologies: ["Arduino", "IoT", "Sensors", "Mobile App", "Cloud Computing"],
            semester: "Fall 2023",
            year: "2023"
        }
    ],
    course: [
        {
            title: "Graph Algorithm Simulation Using Java",
            icon: "bi-diagram-3",
            summary: "Interactive graph theory visualization tool",
            description: "Created a comprehensive graph algorithm simulation application in Java that visualizes and demonstrates various graph algorithms including Dijkstra's shortest path, Breadth-First Search (BFS), Depth-First Search (DFS), and minimum spanning tree algorithms. The application provides an interactive GUI where users can create custom graphs and watch step-by-step execution.",
            technologies: ["Java", "Swing", "Data Structures", "Graph Algorithms"],
            semester: "Fall 2024",
            year: "2024"
        },
        {
            title: "CRM of Book Store (DBMS Project)",
            icon: "bi-database",
            summary: "Database-driven bookstore management system",
            description: "Designed and implemented a comprehensive database management system for a bookstore's customer relationship management. Created a normalized relational database schema with tables for customers, books, orders, inventory, and transactions. Developed stored procedures, triggers, and views for automating business processes.",
            technologies: ["MySQL", "SQL", "Database Design", "ER Diagrams", "Normalization"],
            semester: "Spring 2024",
            year: "2024"
        },
        {
            title: "Privacy Leak Detector",
            icon: "bi-shield-exclamation",
            summary: "Website privacy risk assessment tool using Random Forest",
            description: "Developed a machine learning-based privacy leak detection system that analyzes websites and calculates a comprehensive risk score based on their data collection practices. Implemented a Random Forest classifier trained on features extracted from website behavior including cookie usage, third-party trackers, and privacy policy analysis.",
            technologies: ["Python", "Random Forest", "Scikit-learn", "Web Scraping", "Flask"],
            semester: "Fall 2023",
            year: "2023"
        },
        {
            title: "SDM - Self Defending Network",
            icon: "bi-shield-check",
            summary: "DoS attack detection and mitigation system",
            description: "Built a self-defending network security system capable of detecting and mitigating Denial of Service (DoS) attacks in real-time. The system monitors network traffic patterns, analyzes packet flows, and uses anomaly detection algorithms to identify potential DoS attacks. Implemented automated response mechanisms including traffic filtering and rate limiting.",
            technologies: ["Python", "Network Security", "Packet Analysis", "Machine Learning"],
            semester: "Spring 2023",
            year: "2023"
        },
        {
            title: "AVL Tree Implementation",
            icon: "bi-tree",
            summary: "Self-balancing binary search tree",
            description: "Implemented a complete AVL tree data structure from scratch with all standard operations including insertion, deletion, searching, and tree traversals. The implementation includes automatic balancing through rotations to maintain the height-balanced property. Created visualization features to display the tree structure and demonstrate rotation operations.",
            technologies: ["C++", "Data Structures", "Algorithms", "Tree Structures"],
            semester: "Fall 2022",
            year: "2022"
        },
        {
            title: "Automated Door Bell",
            icon: "bi-bell",
            summary: "Smart IoT doorbell system",
            description: "Designed and built an automated smart doorbell system using IoT technology and microcontrollers. The system features motion detection, camera integration for visitor identification, and mobile notifications. Implemented facial recognition capabilities to distinguish between known and unknown visitors, with different alert types for each.",
            technologies: ["Raspberry Pi", "Python", "IoT", "Camera Module", "OpenCV"],
            semester: "Spring 2022",
            year: "2022"
        }
    ],
    dt: {
        totalPapers: 2,
        papers: [
            "International Conference on Advances in Computing, Control & Telecommunication Technologies - 2025",
            "OITS International Conference on Information Technology",
        ]
    }
};

// Function to create project cards (matching the image style)
function createProjectCard(project, index) {
    const techBadges = project.technologies.map(tech => 
        `<span class="tech-badge">${tech}</span>`
    ).join('');
    
    return `
        <div class="col-md-6">
            <div class="card project-card" data-project-index="${index}">
                <div class="card-header">
                    ${project.title}
                    <i class="bi bi-chevron-down expand-icon"></i>
                </div>
                <div class="card-body">
                    <i class="bi ${project.icon} project-icon"></i>
                    <p class="project-summary">${project.summary}</p>
                    <div class="project-details">
                        <h5><i class="bi bi-info-circle"></i>Description</h5>
                        <p>${project.description}</p>
                        
                        <h5><i class="bi bi-tools"></i>Technologies Used</h5>
                        <div>
                            ${techBadges}
                        </div>
                        
                        <h5><i class="bi bi-calendar-event"></i>Timeline</h5>
                        <p>Semester: ${project.semester} | Year: ${project.year}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Function to load project content
function loadProjects(category, containerId) {
    const container = $(`#${containerId}`);
    container.empty();
    
    projectData[category].forEach((project, index) => {
        container.append(createProjectCard(project, index));
    });
    
    // Attach click handlers
    container.find('.project-card').on('click', function(e) {
        e.preventDefault();
        
        var $card = $(this);
        var $details = $card.find('.project-details');
        
        // Toggle expanded class for icon rotation
        $card.toggleClass('expanded');
        
        // Slide toggle the details
        $details.slideToggle(400);
    });
}

// Function to load research papers
function loadResearchPapers() {
    const container = $('#dt-content');
    const data = projectData.dt;
    
    const papersHtml = data.papers.map((paper, index) => `
        <li class="paper-item">
            <i class="bi bi-file-earmark-text-fill paper-icon"></i>
            <strong>Paper ${index + 1}:</strong> ${paper}
        </li>
    `).join('');
    
    const content = `
        <div class="row mb-4">
            <div class="col-md-4 mx-auto">
                <div class="stat-card">
                    <div class="stat-number">${data.totalPapers}</div>
                    <div class="stat-label">Research Papers Published</div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-12">
                <h4 class="mb-3"><i class="bi bi-collection me-2"></i>Published Research Papers</h4>
                <ul class="paper-list">
                    ${papersHtml}
                </ul>
            </div>
        </div>
    `;
    
    container.html(content);
}

// Initialize content on page load
$(document).ready(function() {
    // Show profile section on page load
    $('#profile-section').show();
    
    // Tab change event handlers with profile hiding
    $('#sdp-tab').on('shown.bs.tab', function() {
        $('#profile-section').hide();
        loadProjects('sdp', 'sdp-content');
    });
    
    $('#edi-tab').on('shown.bs.tab', function() {
        $('#profile-section').hide();
        loadProjects('edi', 'edi-content');
    });
    
    $('#course-tab').on('shown.bs.tab', function() {
        $('#profile-section').hide();
        loadProjects('course', 'course-content');
    });
    
    $('#dt-tab').on('shown.bs.tab', function() {
        $('#profile-section').hide();
        loadResearchPapers();
    });
});
