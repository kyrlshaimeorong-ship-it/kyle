// CV Generator Script for Kyrl Shaime Orong Portfolio

document.addEventListener('DOMContentLoaded', function() {
    const downloadCVBtn = document.getElementById('downloadCVBtn');
    
    if (downloadCVBtn) {
        downloadCVBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            
            // Show loading state
            const originalText = downloadCVBtn.innerHTML;
            downloadCVBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Generating CV...';
            downloadCVBtn.disabled = true;
            
            // Wait a moment for jsPDF to load if needed
            setTimeout(() => {
                generatePDF();
                
                // Restore button
                downloadCVBtn.innerHTML = originalText;
                downloadCVBtn.disabled = false;
            }, 500);
        });
    }
});

function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    let yPos = 20;
    
    // Add profile image
    const img = new Image();
    img.src = 'pic/formal.jpg';
    img.onload = function() {
        // Draw rounded square background
        doc.setFillColor(240, 240, 240);
        doc.roundedRect(155, 15, 35, 35, 3, 3, 'F');
        
        // Add image
        doc.addImage(img, 'JPEG', 157, 17, 31, 31, '', 'FAST');
        
        // Draw border
        doc.setDrawColor(74, 144, 226);
        doc.setLineWidth(1.5);
        doc.roundedRect(155, 15, 35, 35, 3, 3, 'S');
        
        // Continue with rest of PDF
        continuePDF();
    };
    
    img.onerror = function() {
        // If image fails to load, continue without it
        continuePDF();
    };
    
    function continuePDF() {
        // Header
        doc.setFontSize(28);
        doc.setTextColor(74, 144, 226);
        doc.text('KYRL SHAIME ORONG', 20, yPos);
        
        yPos += 8;
        doc.setLineWidth(0.5);
        doc.setDrawColor(74, 144, 226);
        doc.line(20, yPos, 140, yPos);
        
        yPos += 10;
        
        // Contact Info
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('Age: 21 years old', 20, yPos);
        yPos += 6;
        doc.text('Email: orongkyrlshaime@gmail.com', 20, yPos);
        yPos += 6;
        doc.text('Location: Poblacion, Matanao, Davao del Sur', 20, yPos);
        
        yPos += 12;
        
        // Objective
        doc.setFontSize(14);
        doc.setTextColor(102, 126, 234);
        doc.text('OBJECTIVE', 20, yPos);
        yPos += 2;
        doc.setLineWidth(0.3);
        doc.setDrawColor(102, 126, 234);
        doc.line(20, yPos, 60, yPos);
        yPos += 6;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        const objectiveText = 'Diploma in Information Technology student passionate about web design, development, and digital creativity. Motivated to transform ideas into interactive, responsive, and user-friendly websites while continuously learning modern web technologies.';
        const objectiveLines = doc.splitTextToSize(objectiveText, 170);
        doc.text(objectiveLines, 20, yPos);
        yPos += objectiveLines.length * 5 + 8;
        
        // Education
        doc.setFontSize(14);
        doc.setTextColor(102, 126, 234);
        doc.text('EDUCATION', 20, yPos);
        yPos += 2;
        doc.line(20, yPos, 60, yPos);
        yPos += 6;
        
        // First Education Entry - College
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Davao del Sur State College', 20, yPos);
        yPos += 6;
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('Diploma in Information Technology', 20, yPos);
        yPos += 5;
        doc.text('2025 - Present', 20, yPos);
        yPos += 6;
        const collegeText = 'Currently pursuing advanced knowledge in information technology, focusing on software development, system administration, and emerging technologies in the IT field.';
        const collegeLines = doc.splitTextToSize(collegeText, 170);
        doc.text(collegeLines, 20, yPos);
        yPos += collegeLines.length * 5 + 10;
        
        // Second Education Entry - Senior High School
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Matanao National High School', 20, yPos);
        yPos += 6;
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('ICT - Information and Communications Technology', 20, yPos);
        yPos += 5;
        doc.text('Senior High School Graduate', 20, yPos);
        yPos += 6;
        const eduText = 'Studied the fundamentals of programming, web development, and computer systems. Developed a strong foundation in HTML, CSS, and database management.';
        const eduLines = doc.splitTextToSize(eduText, 170);
        doc.text(eduLines, 20, yPos);
        yPos += eduLines.length * 5 + 8;
        
        // Technical Skills
        doc.setFontSize(14);
        doc.setTextColor(102, 126, 234);
        doc.text('TECHNICAL SKILLS', 20, yPos);
        yPos += 2;
        doc.line(20, yPos, 70, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        const skills = [
            ['HTML5 - 95%', 'MySQL - 82%'],
            ['CSS3 - 90%', 'Bootstrap - 88%'],
            ['JavaScript - 80%', 'Responsive Design - 85%'],
            ['PHP - 78%', '']
        ];
        
        skills.forEach(skillPair => {
            doc.text('• ' + skillPair[0], 25, yPos);
            if (skillPair[1]) doc.text('• ' + skillPair[1], 110, yPos);
            yPos += 6;
        });
        
        yPos += 6;
        
        // Experience
        doc.setFontSize(14);
        doc.setTextColor(102, 126, 234);
        doc.text('EXPERIENCE', 20, yPos);
        yPos += 2;
        doc.line(20, yPos, 60, yPos);
        yPos += 6;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Freelance Web Designer', 20, yPos);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text('(2024 - Present)', 75, yPos);
        yPos += 6;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('• Designed small portfolio and business websites for clients', 25, yPos);
        yPos += 5;
        doc.text('• Focus on creating responsive, user-friendly interfaces with modern design', 25, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('ICT Projects', 20, yPos);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text('(2023 - 2024)', 47, yPos);
        yPos += 6;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('• Created mock web apps and UI layouts as part of school requirements', 25, yPos);
        yPos += 5;
        doc.text('• Developed skills in full-stack development and database integration', 25, yPos);
        
        // Footer
        yPos = 280;
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('Generated from portfolio website | orongkyrlshaime@gmail.com', 105, yPos, { align: 'center' });
        
        // Save the PDF
        doc.save('Kyrl_Shaime_Orong_CV.pdf');
    }
}
