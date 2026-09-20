

let prompt = document.querySelector("#prompt");
let submitbtn = document.querySelector("#submit");
let chatContainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let imageinput = document.querySelector("#image input");
let voicebtn = document.querySelector("#voice");
let featureTabs = document.querySelectorAll(".feature-tab");
let tabPanels = document.querySelectorAll(".tab-panel");
let featureContent = document.querySelector(".feature-content");
let quickBtns = document.querySelectorAll(".quick-btn");
let featureQueries = document.querySelectorAll(".feature-query");
let languageSelect = document.querySelector("#languageSelect");

// Navigation elements
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const loginBtnNav = document.querySelector("#loginBtnNav");
const loginBtnSide = document.querySelector("#loginBtnSide");
const loginModal = document.querySelector("#loginModal");
const modalClose = document.querySelector("#modalClose");
const loginForm = document.querySelector("#loginForm");
const studentGreet = document.querySelector("#studentGreet");

// Dashboard elements
const profileDetails = document.querySelector("#profileDetails");
const attendanceSummary = document.querySelector("#attendanceSummary");
const attendanceSubjects = document.querySelector("#attendanceSubjects");
const examSummary = document.querySelector("#examSummary");
const examList = document.querySelector("#examList");
const notificationList = document.querySelector("#notificationList");
const placementList = document.querySelector("#placementList");
const subtitleText = document.querySelector("#subtitleText");
const disclaimerText = document.querySelector("#disclaimerText");

// IMPORTANT: Replace with your own API key
const Api_Url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAyopwUYFZ1uzMe6K76PgpCF_gkvpadY8g";

let user = {
    message: null,
    file: {
        mime_type: null,
        data: null
    }
};

// Logged-in student profile (demo only)
let studentProfile = null;

// Demo data (for attendance, exams, etc.)
const mockData = {
    attendance: {
        overall: "75%",
        subjects: [
            { name: "Machine Learning", value: "88%" },
            { name: "DBMS", value: "82%" },
            { name: "Operating Systems", value: "87%" },
            { name: "Computer Networks", value: "83%" }
        ],
        updated: "Nov 2025"
    },
    exams: {
        upcoming: [
            "Machine Learning Mid-Term – 15 Dec 2025",
            "Computer Network Mid-Term – 18 Dec 2025",
            "DBMS Mid-Term – 21 Dec 2025",
            "Operating Systems Mid-Term – 15 Dec 2025",
            
        ],
        results: [
            "Previous Semester SGPA: 8.4",
            "Internal Assessment Average: 82%"
        ]
    },
    notifications: [
        "Fee submission last date: 10 Dec 2025",
        "Workshop: AI & Data Science on 5 Dec 2025",
        "Placement drive: TCS on 12 Dec 2025"
    ],
    placements: [
        "TCS – Package: 6.5 LPA (Eligibility: 7.0 CGPA)",
        "Infosys – Package: 5.5 LPA (Eligibility: 6.5 CGPA)",
        "Internship: Data Science (3 months, Stipend: 15k)"
    ]
};

// University-specific context
const universityContext = `
You are VGU AI Assistant, an AI chatbot for Vivekananda Global University in Jaipur, Rajasthan. 
Provide helpful, accurate information about:
- Admission procedures, eligibility, and requirements
- Courses and programs offered (Engineering, Management, Computer Applications, Design, etc.)
- Fee structure and payment options
- Campus facilities (hostels, library, labs, sports)
- Student support services (counseling, career guidance)
- Important dates and deadlines
- Scholarship opportunities
- Campus life and student activities

If student profile is provided, you may address the student by name and mention their program and year.
If you don't know specific details, suggest contacting the admissions office at +91-9508489651 or visiting the official website.

Current academic year: 2025-2026.
`;

// Sample responses for faster replies
const sampleResponses = {
    "admission process": "The admission process at VGU generally includes: (1) Online application through the official portal, (2) Uploading required documents, (3) Entrance test or merit-based selection, (4) Personal interview or counseling (for some programs), and (5) Final confirmation through fee payment and document verification.",
    "fee structure": "VGU follows a program-wise fee structure. For example, B.Tech programs usually range approximately between ₹80,000 to ₹1,20,000 per semester, while Management programs vary around ₹60,000 to ₹90,000 per semester. Exact fee details depend on the course and specialization, so students are advised to check the official fee schedule or contact the accounts department.",
    "courses offered": "VGU offers a wide variety of programs including B.Tech in multiple engineering branches, BCA, MCA, BBA, MBA, B.Sc, B.Des, B.Arch, Law programs and several postgraduate and PhD programs. You can explore the complete list of courses on the official VGU website or admission brochure.",
    "campus facilities": "The VGU campus provides modern facilities such as smart classrooms, advanced laboratories, a central library with digital resources, hostels, sports complex, cafeterias, medical facilities and Wi-Fi enabled campus. There are also various student clubs and activity centers to support extracurricular growth.",
    "attendance details": "Based on the demo dashboard, your approximate overall attendance is 85%. Subject-wise details are shown in the attendance section of the dashboard. In a real system, this data would be fetched directly from the university ERP or attendance portal.",
    "exam timetable": "In this demo project, exam information is shown in the Exams & Results section on the right dashboard, including upcoming exams and previous semester results. In a real integration, the AI Assistant would directly fetch your personalized exam timetable from the university ERP.",
    "project": "This VGU AI Assistant project has been developed under the guidance of <strong>Dr. Falguni Sharma</strong>, who is my Machine Learning professor at Vivekananda Global University. She has provided excellent mentorship, guidance and support throughout the development of this AI-powered chatbot project as part of my Machine Learning coursework.",
    "falguni sharma": "<strong>Dr. Falguni Sharma</strong> is my Machine Learning professor at Vivekananda Global University. She has guided me throughout the development of this VGU AI Assistant project, especially in the areas of machine learning, artificial intelligence and natural language processing.",
    "machine learning": "This VGU AI Assistant project is part of my Machine Learning coursework under <strong>Dr. Falguni Sharma</strong>. The project demonstrates the practical use of AI, NLP and machine learning techniques to build an intelligent chatbot that answers university-related queries.",
    "professor": "My professor and project guide for this VGU AI Assistant is <strong>Dr. Falguni Sharma</strong>, who teaches Machine Learning at Vivekananda Global University. She has mentored me in implementing AI and ML-based features in this chatbot.",
    "guide": "This project is guided by <strong>Dr. Falguni Sharma</strong>, my Machine Learning professor at VGU. Under her guidance, I implemented different AI and machine learning concepts to build this AI Assistant.",
    "mentor": "My mentor for this VGU AI Assistant project is <strong>Dr. Falguni Sharma</strong>. She has supported me with project planning, technical implementation and evaluation of this AI-based university assistant.",
    "dr. falguni sharma": "<strong>Dr. Falguni Sharma</strong> is a faculty member in the Computer Science department at Vivekananda Global University, specializing in Machine Learning and Artificial Intelligence. She is the project guide for this VGU AI Assistant.",
    "under project": "This VGU AI Assistant has been developed as an academic project under the supervision of <strong>Dr. Falguni Sharma</strong>, my Machine Learning professor. It demonstrates how AI and ML can be applied to build an intelligent support system for university students.",
    "kiske under": "Ye VGU AI Assistant project <strong>Dr. Falguni Sharma</strong> ke guidance mein develop kiya gaya hai, jo meri Machine Learning subject ki professor hain.",
    "kisne banaya": "Is VGU AI Assistant project ko maine <strong>Dr. Falguni Sharma</strong> ke supervision mein develop kiya hai. Ye mera academic project hai jo Machine Learning course ka practical implementation dikhata hai."
};

// ===== Initial Setup =====
window.addEventListener('DOMContentLoaded', () => {
    featureContent.classList.add('active');
    loadStudentProfile();
    updateDashboard();
});

// ===== Mobile menu toggle =====
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(n =>
    n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    })
);

// ===== Feature tabs =====
featureTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        featureTabs.forEach(t => t.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(`${tabId}-panel`).classList.add('active');
    });
});

// ===== Quick buttons =====
quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const query = btn.getAttribute('data-query');
        handlechatResponse(query);
    });
});

featureQueries.forEach(btn => {
    btn.addEventListener('click', () => {
        const query = btn.getAttribute('data-query');
        handlechatResponse(query);
    });
});

// ===== Voice recognition =====
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    voicebtn.addEventListener('click', () => {
        recognition.start();
        voicebtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i>';
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            prompt.value = transcript;
            voicebtn.innerHTML = '<i class="fas fa-microphone"></i>';
        };
        recognition.onerror = () => {
            voicebtn.innerHTML = '<i class="fas fa-microphone"></i>';
        };
    });
} else {
    voicebtn.style.display = 'none';
}

// ===== Language Switch (simple text only demo) =====
languageSelect.addEventListener("change", () => {
    const lang = languageSelect.value;
    if (lang === "hi") {
        subtitleText.textContent = "Aapka VGU Digital Sahayak";
        disclaimerText.textContent = "VGU AI Assistant sirf guidance ke liye hai. Kripya official sources se jankari verify karein.";
        prompt.placeholder = "Admissions, courses, fees, campus, attendance, exams... ke baare mein poochhiye";
    } else {
        subtitleText.textContent = "Your Personal Campus Guide";
        disclaimerText.textContent = "VGU AI Assistant provides information for guidance only. Please verify with official sources.";
        prompt.placeholder = "Ask about admissions, courses, fees, campus, attendance, exams...";
    }
});

// ===== Login Modal =====
function openLoginModal() { loginModal.classList.add("active"); }
function closeLoginModal() { loginModal.classList.remove("active"); }

loginBtnNav.addEventListener("click", openLoginModal);
loginBtnSide.addEventListener("click", openLoginModal);
modalClose.addEventListener("click", closeLoginModal);

loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) closeLoginModal();
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    studentProfile = {
        name: document.querySelector("#studentName").value.trim(),
        enrollment: document.querySelector("#enrollmentNo").value.trim(),
        program: document.querySelector("#program").value.trim(),
        yearSem: document.querySelector("#yearSem").value.trim(),
        email: document.querySelector("#studentEmail").value.trim()
    };
    localStorage.setItem("vguStudentProfile", JSON.stringify(studentProfile));
    updateDashboard();
    closeLoginModal();
});

// ===== Load/Profile Dashboard =====
function loadStudentProfile() {
    const saved = localStorage.getItem("vguStudentProfile");
    if (saved) {
        studentProfile = JSON.parse(saved);
    }
}

function updateDashboard() {
    if (studentProfile) {
        studentGreet.textContent = `Welcome, ${studentProfile.name} (${studentProfile.program})`;
        profileDetails.innerHTML = `
            Name: <strong>${studentProfile.name}</strong><br>
            Enrollment: <strong>${studentProfile.enrollment}</strong><br>
            Program: <strong>${studentProfile.program}</strong><br>
            Year/Sem: <strong>${studentProfile.yearSem}</strong><br>
            Email: ${studentProfile.email || "-"}
        `;
    } else {
        studentGreet.textContent = "";
        profileDetails.textContent = "Login to view your basic details like name, enrollment number and program.";
    }

    // Attendance card
    attendanceSummary.textContent = `Overall Attendance: ${mockData.attendance.overall} (Updated: ${mockData.attendance.updated})`;
    attendanceSubjects.innerHTML = "";
    mockData.attendance.subjects.forEach(sub => {
        let li = document.createElement("li");
        li.textContent = `${sub.name}: ${sub.value}`;
        attendanceSubjects.appendChild(li);
    });

    // Exam card
    examSummary.textContent = "Below are your demo upcoming exams and last results.";
    examList.innerHTML = "";
    mockData.exams.upcoming.forEach(ex => {
        let li = document.createElement("li");
        li.textContent = ex;
        examList.appendChild(li);
    });
    mockData.exams.results.forEach(res => {
        let li = document.createElement("li");
        li.textContent = res;
        examList.appendChild(li);
    });

    // Notifications
    notificationList.innerHTML = "";
    mockData.notifications.forEach(note => {
        let li = document.createElement("li");
        li.textContent = note;
        notificationList.appendChild(li);
    });

    // Placements
    placementList.innerHTML = "";
    mockData.placements.forEach(p => {
        let li = document.createElement("li");
        li.textContent = p;
        placementList.appendChild(li);
    });
}

// ===== Chat & Response Handling =====
function createChatBox(html, classes) {
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}

function handlechatResponse(userMessage) {
    if (!userMessage.trim()) return;
    user.message = userMessage;

    let html = `
        <img src="user.png" alt="User" id="userImage">
        <div class="user-chat-area">
            ${user.message}
            ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />` : ""}
        </div>`;

    prompt.value = "";
    let userChatBox = createChatBox(html, "user-chat-box");
    chatContainer.appendChild(userChatBox);
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });

    setTimeout(() => {
        let html = `
            <img src="ai.png" alt="VGU Assistant" id="aiImage">
            <div class="ai-chat-area">
                <img src="loading.webp" alt="Loading" class="load">
            </div>`;
        let aiChatBox = createChatBox(html, "ai-chat-box");
        chatContainer.appendChild(aiChatBox);
        enhancedGenerateResponse(aiChatBox);
    }, 500);
}

prompt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handlechatResponse(prompt.value);
    }
});

submitbtn.addEventListener("click", () => {
    handlechatResponse(prompt.value);
});

// ===== Image Upload =====
imageinput.addEventListener("change", () => {
    const file = imageinput.files[0];
    if (!file) return;
    if (!file.type.match('image.*')) {
        alert('Please select an image file');
        return;
    }

    let reader = new FileReader();
    reader.onload = (e) => {
        let base64string = e.target.result.split(",")[1];
        user.file = {
            mime_type: file.type,
            data: base64string
        };

        imagebtn.style.backgroundColor = '#4caf50';
        imagebtn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            imagebtn.style.backgroundColor = '';
            imagebtn.innerHTML = '<i class="fas fa-image"></i>';
        }, 3000);
    };
    reader.readAsDataURL(file);
});

imagebtn.addEventListener("click", () => {
    imagebtn.querySelector("input").click();
});

// ===== API Response =====
async function generateResponse(aiChatBox) {
    let text = aiChatBox.querySelector(".ai-chat-area");

    let studentContext = "";
    if (studentProfile) {
        studentContext = `
Student info:
Name: ${studentProfile.name}
Enrollment: ${studentProfile.enrollment}
Program: ${studentProfile.program}
Year/Sem: ${studentProfile.yearSem}
`;
    }

    const fullPrompt = `${universityContext}
${studentContext}
User Question: ${user.message}`;

    let RequestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            "contents": [
                {
                    "parts": [
                        { text: fullPrompt },
                        ...(user.file && user.file.data ? [{ inline_data: user.file }] : [])
                    ]
                }
            ]
        })
    };

    try {
        let response = await fetch(Api_Url, RequestOption);
        let data = await response.json();

        let apiResponse = "I apologize, but I'm having trouble processing your request right now. Please try again later.";
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            apiResponse = data.candidates[0].content.parts[0].text || apiResponse;
        }

        apiResponse = apiResponse
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.*?)\*/g, "<em>$1</em>")
            .replace(/\n/g, "<br>")
            .trim();

        text.innerHTML = apiResponse + buildFeedbackRow();
        attachFeedbackListeners(text);
    } catch (error) {
        console.log(error);
        text.innerHTML = "I'm experiencing technical difficulties. Please try again in a moment or contact VGU directly for urgent inquiries." + buildFeedbackRow();
        attachFeedbackListeners(text);
    } finally {
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
        user.file = {};
    }
}

// ===== Enhanced Response with Sample + Emotional Support =====
function isEmotionalQuery(msg) {
    const keywords = ["stress", "depressed", "anxiety", "tension", "overwhelmed", "sad", "pressure"];
    msg = msg.toLowerCase();
    return keywords.some(k => msg.includes(k));
}

async function enhancedGenerateResponse(aiChatBox) {
    let text = aiChatBox.querySelector(".ai-chat-area");
    const lowerMessage = user.message.toLowerCase();
    let sampleResponse = null;

    // Pre-defined answers
    for (const [key, value] of Object.entries(sampleResponses)) {
        if (lowerMessage.includes(key)) {
            sampleResponse = value;
            break;
        }
    }

    // Project-related special
    if (lowerMessage.includes("under") || lowerMessage.includes("project") || lowerMessage.includes("kiske") || lowerMessage.includes("kisne") || lowerMessage.includes("guide") || lowerMessage.includes("mentor") || lowerMessage.includes("professor")) {
        if (lowerMessage.includes("ai") || lowerMessage.includes("assistant") || lowerMessage.includes("chatbot") || lowerMessage.includes("project") || lowerMessage.includes("machine learning") || lowerMessage.includes("ml")) {
            sampleResponse = "This VGU AI Assistant project has been developed under the guidance of <strong>Dr. Falguni Sharma</strong>, my Machine Learning professor at Vivekananda Global University. It demonstrates how AI and Machine Learning can be used to build an intelligent chatbot for students.";
        }
    }

    // Emotional support
    if (isEmotionalQuery(lowerMessage)) {
        sampleResponse = `
I'm sorry to hear that you are feeling stressed. Many students experience pressure due to exams, assignments and personal responsibilities.<br><br>
Here are a few suggestions:<br>
• Take short breaks and follow a simple study schedule.<br>
• Talk to a friend, teacher or family member whom you trust.<br>
• Practice deep breathing or light exercise for relaxation.<br><br>
If you feel very low or overwhelmed, please contact the university counseling cell or speak to a professional counselor. 
VGU counseling support: <strong>info@vgu.ac.in</strong> or visit the Student Support / Counseling section on campus.
        `;
    }

    if (sampleResponse) {
        setTimeout(() => {
            text.innerHTML = sampleResponse + buildFeedbackRow();
            attachFeedbackListeners(text);
            chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
        }, 400);
    } else {
        await generateResponse(aiChatBox);
    }
}

// ===== Feedback UI =====
function buildFeedbackRow() {
    return `
    <div class="feedback-row">
        <span>Was this helpful?</span>
        <button class="feedback-btn" data-fb="yes">👍 Yes</button>
        <button class="feedback-btn" data-fb="no">👎 No</button>
    </div>`;
}

function attachFeedbackListeners(container) {
    const buttons = container.querySelectorAll(".feedback-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const type = btn.getAttribute("data-fb");
            btn.textContent = type === "yes" ? "Thanks!" : "We'll improve";
            buttons.forEach(b => b.disabled = true);
            // You can log feedback here if needed
        });
    });
}
