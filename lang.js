const translations = {
  th: {
    home: "หน้าแรก",
    about: "ประวัติ",
    lesson: "แผนการสอน",
    training: "อบรม",
    activity: "กิจกรรม",
    contact: "ติดต่อ",
    hero_title: "แฟ้มงานออนไลน์",
    hero_sub: "รวบรวมผลงาน แผนการสอน และกิจกรรม",
    btn_profile: "ดูประวัติ",
    intro_title: "เกี่ยวกับแฟ้มงานนี้",
    intro_desc: "เว็บไซต์นี้ใช้แสดงผลงานและแผนการสอน",
    name: "ชื่อครู",
    role: "ครูผู้สอน",
    lesson_desc: "รวมแผนการสอน",
    activity_desc: "ภาพกิจกรรม",
    training_desc: "ใบประกาศ",
    visitor: "ผู้เข้าชม",
    time: "เวลา",
    send: "ส่ง",
    input_name: "ชื่อ",
    input_message: "ข้อความ",

    profile: "ประวัติครูผู้สอน",
    profile_desc: "ข้อมูลส่วนตัวและความสามารถ",
    level: "ระดับประถมศึกษา",
    info: "ข้อมูลส่วนตัว",
    edu: "ปริญญาตรี ครุศาสตร์ คอมพิวเตอร์ศึกษา",
    grad: "สำเร็จ: 21 เม.ย. 2568",
    experience: "ประสบการณ์",
    exp1: "ฝึกประสบการณ์ตำแหน่งครูฝึกสอน",
    exp2: "ฝึกประสบการณ์ฝ่ายโสตทัศนศึกษา",
    exp3: "ปัจจุบันสอนวิทยาการคำนวณ",
    skills: "ความสามารถ",
    subject: "วิชาที่สอน",
    subject_detail: "เทคโนโลยี / วิทยาการคำนวณ"
  },

  en: {
    home: "Home",
    about: "About",
    lesson: "Lesson Plans",
    training: "Training",
    activity: "Activities",
    contact: "Contact",
    hero_title: "Teacher Portfolio",
    hero_sub: "Lessons, activities and works",
    btn_profile: "View Profile",
    intro_title: "About this portfolio",
    intro_desc: "This website shows teaching works",
    name: "Teacher Name",
    role: "Teacher",
    lesson_desc: "Lesson plans collection",
    activity_desc: "Activities photos",
    training_desc: "Certificates",
    visitor: "Visitors",
    time: "Time",
    send: "Send",
    input_name: "Name",
    input_message: "Message",

    profile: "Teacher Profile",
    profile_desc: "Personal information and skills",
    level: "Primary Level",
    info: "Personal Information",
    edu: "Bachelor of Education in Computer Education",
    grad: "Graduated: April 21, 2025",
    experience: "Experience",
    exp1: "Teaching practice",
    exp2: "Audiovisual department practice",
    exp3: "Currently teaching Computer Science",
    skills: "Skills",
    subject: "Subjects",
    subject_detail: "Technology / Computer Science"
  }
};

window.setLang = function(lang) {
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    const value = translations[lang]?.[key];

    if (!value) return;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = value;
    } else {
      el.innerText = value;
    }
  });

  console.log("LANG OK:", lang);
};

window.addEventListener("DOMContentLoaded", () => {
  const lang = localStorage.getItem("lang") || "th";
  window.setLang(lang);
});