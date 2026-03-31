const fs = require('fs');
const path = require('path');

const useCases = [
  { id: "1", name: "เข้าสู่ระบบ", actor: "ผู้เยี่ยมชม", purpose: "เพื่อล็อกอินเข้าสู่สถานะสมาชิกและสิทธิ์หน้าการใช้งานทั้งหมด", mains: ["ระบบมีฟอร์มล็อกอินผ่านอีเมลหรือบัญชีผู้ใช้", "เข้าสู่ระบบได้รวดเร็วและปลอดภัย"], mockupType: "auth" },
  { id: "2", name: "สมัครสมาชิก", actor: "ผู้เยี่ยมชม", purpose: "เพื่อสร้างบัญชีผู้ใช้และตรวจสอบข้อมูลผ่านหน้าเว็บเบราว์เซอร์", mains: ["มีฟอร์มกรอกข้อมูลพร้อมหน้ายืนยัน", "บันทึกและสร้างบัญชีใหม่ทันที"], mockupType: "auth" },
  { id: "3", name: "ตรวจสอบคำผิด", actor: "สมาชิก", purpose: "เพื่อให้ระบบ AI วิเคราะห์หาคำผิดจากไฟล์เอกสารข้อความ", mains: ["สแกนพบคำผิดและดึงคำแนะนำขึ้นมาแสดงผล", "มีแผงเมนูด้านข้างแสดงรายการคำเตือนให้เช็ค"], mockupType: "editor" },
  { id: "4", name: "ดูและแก้ไข", actor: "สมาชิก", purpose: "เพื่อให้สามารถตัดสินใจว่าต้องการปรับแก้ตามที่ AI เสนอหรือไม่", mains: ["มีปุ่มยอมรับและข้าม", "แทนที่คำเดิมในเอกสารทันทีที่เลือก"], mockupType: "editor" },
  { id: "5", name: "รีเซ็ตรหัสผ่าน", actor: "สมาชิก", purpose: "เพื่อให้สามารถกู้คืนบัญชีและตั้งรหัสผ่านใหม่ได้รวดเร็วเมื่อเกิดปัญหา", mains: ["ส่งลิงก์การตั้งค่าผ่านไปยังอีเมล", "รีเซ็ตรหัสผ่านง่ายด้วยตนเอง"], mockupType: "auth" },
  { id: "6", name: "แก้ไขอัตโนมัติ", actor: "สมาชิกพิเศษ", purpose: "เพื่อกดแค่ครั้งเดียวแล้วระบบปรับแก้คำผิดทลายทั้งหมด", mains: ["แก้ไขคำที่ผิดทั้งเอกสาร 100%", "แจ้งสรุปรายการจำนวนคำที่แก้ไขทั้งหมด"], mockupType: "editor" },
  { id: "7", name: "ปรับระดับภาษา", actor: "สมาชิกพิเศษ", purpose: "เพื่อปรับเปลี่ยนอารมณ์และโทนของบทความให้เหมาะสมกับองค์ประกอบ", mains: ["มีตัวเลือกปรับเปลี่ยนโหมด (ทางการ/กันเอง)", "วิเคราะห์เนื้อหาและเขียนแบบใหม่ให้เลือก"], mockupType: "editor" },
  { id: "8", name: "จัดการเอกสาร", actor: "สมาชิก", purpose: "เพื่อตรวจดูรายการไฟล์รายงานหรือบทความที่ถูกบันทึกไว้ของตนเอง", mains: ["มีตารางแสดงรายการไฟล์", "รองรับการลบ/ดาวน์โหลดไฟล์"], mockupType: "table" },
  { id: "9", name: "นำเข้าเอกสาร", actor: "สมาชิกทั่วไป", purpose: "เพื่อเลือกและอัปโหลดไฟล์เตรียมไว้สำหรับเข้าแก้ไขในแอปพลิเคชัน", mains: ["รองรับ .txt, .docx, .pdf เป็นมาตรฐาน", "โหลดและดึงข้อความลง Editor ให้ทันที"], mockupType: "editor" },
  { id: "10", name: "ส่งออกเอกสาร", actor: "สมาชิก", purpose: "เพื่อบันทึกไฟล์ไปใช้งานต่อร่วมกับผู้พัฒนาหรือวิศวกรซอฟต์แวร์อิงค์", mains: ["ดาวน์โหลดไฟล์ลงเครื่องคอมพิวเตอร์", "รองรับการโอนถ่ายขึ้นเซิร์ฟ Google Docs"], mockupType: "editor" },
  { id: "11", name: "ดูประวัติแก้ไข", actor: "สมาชิก", purpose: "เพื่อติดตามผลการประเมินและการแก้ไขคำต่างๆ ที่เกิดขึ้นไปทั้งหมด", mains: ["มีแท็บประวัติที่เข้าถึงได้", "เปรียบเทียบคำเก่าแบบบรรทัดอ้างอิงชัดเจน"], mockupType: "table" },
  { id: "12", name: "แก้ไขโปรไฟล์", actor: "สมาชิก", purpose: "เพื่อเปลี่ยนแปลงปรับปรุงข้อมูลรายละเอียดส่วนผู้ใช้งานรวมถึงชื่อด้วยตนเอง", mains: ["มีฟอร์มเปลี่ยนชื่อ ภาพและอีเมล์ใหม่", "อัปเดตระบบแบบ Real-time"], mockupType: "settings" },
  { id: "13", name: "ออกจากระบบ", actor: "สมาชิก", purpose: "เพื่อความปลอดภัยจากผู้อื่นที่มาใช้ต่อ และเพื่อเคลียร์สถานะ", mains: ["ปุ่มคลิกเดียวออกจากหน้าและระบบทั้งหมด", "ย้อนนำกลับสู่หน้าล็อกอินเข้าสู่ระบบอีกครั้ง"], mockupType: "auth" },
  { id: "14", name: "ดูแดชบอร์ด", actor: "สมาชิก", purpose: "เพื่อตรวจเช็คเช็คสถิติการใช้งานโควต้าโทเค็นหรือคะแนนทั้งหมดของตนเอง", mains: ["แสดงกราฟ Token ด้วยแผนภูมิโค้ง", "สรุปประวัติรวมการใช้งาน"], mockupType: "dashboard" },
  { id: "15", name: "แดชบอร์ดAdmin", actor: "ผู้ดูแลระบบ", purpose: "เพื่อให้ทีม Admin เช็คภาพรวมตัวเลขการลงทะเบียนของสมาชิกจากแผงหลัก", mains: ["แสดงสถิติผู้ใช้งานรายรวมทั้งเว็บไซต์", "เช็ครายละเอียดค่าใช้จ่ายและโทเค็น"], mockupType: "dashboard" },
  { id: "16", name: "การตั้งค่าระบบ", actor: "สมาชิก", purpose: "เพื่อจัดการและปรับแต่งโครงสร้างการแสดงผล เมนูภาษาและการแจ้งเตือน", mains: ["หน้าเมนูที่แบ่งเป็น 3 หมวดหมู่", "สามารถนำไปใช้การบันทึกการตั้งค่าลง"], mockupType: "settings" },
  { id: "17", name: "อัปเกรดแบบPro", actor: "สมาชิก", purpose: "เพื่อให้สมาชิกกดดูตัวเลือกสมัครแพ็กเกจเพิ่มสิทธิ์และขีดความสามารถขึ้น", mains: ["แสดงหน้าตารางเปรียบเทียบขนาดใหญ่", "กดตัวเลือกแต่ละราคาโปรโมชันได้สะดวก"], mockupType: "pricing" },
  { id: "18", name: "ชำระเงินคิวอาร์", actor: "สมาชิก", purpose: "เพื่อให้ชำระโอนและสแกนเงินจบกระบวนการซื้อแผนแพ็กเกจได้รวดเร็ว", mains: ["มีระบบสร้าง QR PromptPay ตามยอดจริง", "ระบบเช็คสถานะการโอนและอนุมัติทันที"], mockupType: "dashboard" },
  { id: "19", name: "ผูกบัญชี Google", actor: "ผู้เยี่ยมชม", purpose: "เพื่อให้เข้าถึงการล็อกอินเป็นสมาชิกโดยไม่ต้องลงทะเบียนอีกครั้งอย่างรวดเร็ว", mains: ["ปุ่มกดลัด Sign in with Google", "เชื่อมโยงฐานข้อมูลการล็อกอินออโต้"], mockupType: "auth" },
  { id: "20", name: "เปลี่ยนภาษา", actor: "ผู้ใช้บนเว็บ", purpose: "เพื่อสลับเมนูและเนื้อหาการนำทางให้ตอบโจทย์ผู้ใช้งานต่างชาติที่เข้ามา", mains: ["มีปุ่ม TH/EN รองรับที่มุมขวาบน", "หน้าเว็บตอบสนองสลับภาษาให้ทั่วทั้งเว็บไซต์"], mockupType: "settings" }
];

function getMockupHTML(type, ucName) {
    let html = '';
    
    // Light Mode Auth
    if (type === 'auth') {
        html = `
        <div class="w-full h-full flex items-center justify-center bg-indigo-50/50 rounded-xl overflow-hidden relative border border-slate-200 shadow-inner">
            <div class="absolute top-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
            <div class="w-80 bg-white rounded-2xl p-8 shadow-xl border border-slate-100/50 relative z-10">
                <div class="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mb-5 mx-auto border border-indigo-100">
                    <span class="text-indigo-600 font-black text-2xl">T</span>
                </div>
                <div class="text-center mb-8">
                    <h4 class="text-slate-800 font-black text-lg">${ucName}</h4>
                    <p class="text-[11px] text-slate-500 mt-1 uppercase tracking-widest font-bold">Smart Thai Platform</p>
                </div>
                <div class="space-y-4">
                    <div class="h-11 bg-slate-50 rounded-lg border-2 border-slate-200/60 w-full px-4 flex items-center transition focus-within:border-indigo-400">
                        <div class="w-4 h-4 rounded-full bg-slate-300 mr-3"></div><div class="h-2 w-24 bg-slate-300 rounded"></div>
                    </div>
                    <div class="h-11 bg-slate-50 rounded-lg border-2 border-slate-200/60 w-full px-4 flex items-center transition focus-within:border-indigo-400">
                        <div class="w-4 h-4 rounded-full bg-slate-300 mr-3"></div><div class="h-2 w-16 bg-slate-300 rounded"></div>
                    </div>
                    <div class="h-12 bg-indigo-600 rounded-lg w-full mt-2 flex items-center justify-center shadow-md shadow-indigo-600/30 transform transition hover:scale-[1.02]">
                        <span class="text-white font-bold text-sm tracking-wide">${ucName.includes('Google') ? 'Sign in with Google' : 'เข้าสู่ระบบ'}</span>
                    </div>
                </div>
            </div>
            
            <!-- Decor -->
            <div class="absolute top-10 left-10 w-20 h-20 bg-blue-100 rounded-full blur-xl mix-blend-multiply opacity-50"></div>
            <div class="absolute bottom-10 right-10 w-32 h-32 bg-indigo-100 rounded-full blur-2xl mix-blend-multiply opacity-50"></div>
        </div>
        `;
    } 
    // Light Mode Editor
    else if (type === 'editor') {
        html = `
        <div class="w-full h-full flex bg-white border border-slate-200 rounded-xl overflow-hidden shadow-lg flex-col relative divide-y divide-slate-100">
            <div class="h-12 bg-slate-50 flex items-center px-4 justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-3 h-3 rounded-full bg-rose-400 shadow-sm border border-rose-500/20"></div>
                    <div class="w-3 h-3 rounded-full bg-amber-400 shadow-sm border border-amber-500/20"></div>
                    <div class="w-3 h-3 rounded-full bg-emerald-400 shadow-sm border border-emerald-500/20"></div>
                </div>
                <div class="flex text-slate-500 text-[10px] font-black tracking-[0.2em] gap-8">
                    <span class="text-indigo-600 border-b-2 border-indigo-600 pb-3 mt-3">EDITOR</span>
                    <span class="pb-3 mt-3">LIBRARY</span>
                </div>
                <div class="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-bold ring-2 ring-white shadow-sm">JS</div>
            </div>
            <div class="flex flex-1 overflow-hidden divide-x divide-slate-100">
                <!-- Sidebar Tools -->
                <div class="w-14 bg-slate-50 flex flex-col items-center py-4 gap-3 shadow-[inset_-2px_0_10px_rgba(0,0,0,0.01)]">
                    <div class="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center border border-indigo-200 shadow-inner">✎</div>
                    <div class="w-9 h-9 rounded-xl hover:bg-white text-slate-400 flex items-center justify-center transition">◫</div>
                    <div class="w-9 h-9 rounded-xl hover:bg-white text-slate-400 flex items-center justify-center transition">⚙</div>
                </div>
                <!-- Main Content Panel -->
                <div class="flex-1 p-8 bg-white relative">
                    <!-- Text Skeleton -->
                    <div class="w-3/4 h-5 bg-slate-100 rounded mb-6 border border-slate-50"></div>
                    <div class="w-full h-3 bg-slate-100 rounded mb-3"></div>
                    <div class="w-[90%] h-3 bg-slate-100 rounded mb-3 flex">
                        <div class="w-1/3 h-full"></div>
                        <!-- Error Highlight -->
                        <div class="w-20 h-[14px] bg-rose-100/80 -mt-[1px] border-b-[3px] border-rose-400 rounded-sm"></div>
                        <div class="flex-1 h-full"></div>
                    </div>
                    <div class="w-4/5 h-3 bg-slate-100 rounded mb-3"></div>
                </div>
                <!-- AI Panel -->
                <div class="w-64 bg-slate-50/50 p-5 flex flex-col shadow-[inset_2px_0_10px_rgba(0,0,0,0.01)]">
                    <div class="text-slate-800 font-bold mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
                        คำแนะนำจาก AI
                        <span class="bg-rose-100 text-rose-600 font-black text-[10px] uppercase px-2 py-0.5 rounded border border-rose-200">พบ 1 จุด</span>
                    </div>
                    <div class="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex-1">
                        <div class="flex justify-between items-center mb-3">
                            <span class="text-slate-400 line-through decoration-rose-400 decoration-2 text-xl font-bold">พิมพิ์</span>
                            <span class="text-emerald-500 text-[22px] font-black">พิมพ์</span>
                        </div>
                        <p class="text-[11px] font-semibold text-slate-500 mb-4 bg-slate-50 p-2 rounded border border-slate-100">ปรับแก้ไข ➝ คำที่ถูกต้องไม่มีสระอิ</p>
                        <div class="flex gap-2">
                            <button class="flex-1 bg-white border-2 border-slate-200 text-slate-600 font-bold rounded-lg text-xs py-1.5 hover:bg-slate-50 transition">ข้าม</button>
                            <button class="flex-1 bg-indigo-600 text-white font-bold rounded-lg text-xs py-1.5 shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition">อัปเดต</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    } 
    // Light Mode Dashboard
    else if (type === 'dashboard') {
        html = `
        <div class="w-full h-full flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden shadow-lg p-6 relative">
            <h3 class="text-slate-800 font-extrabold text-[22px] tracking-tight mb-6 flex items-center">
                <span class="w-2.5 h-7 bg-indigo-500 rounded mr-3"></span>ระบบตรวจสอบแดชบอร์ด
            </h3>
            <div class="grid grid-cols-2 gap-5 mb-5">
                <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex items-center shadow-sm relative overflow-hidden">
                    <div class="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-indigo-50 to-transparent"></div>
                    <div class="w-14 h-14 rounded-full bg-white border-4 border-slate-100 border-l-indigo-500 border-t-indigo-500 shadow-sm flex items-center justify-center mr-4 z-10 rotate-45 transform">
                        <span class="text-indigo-600 text-xs font-black -rotate-45">75%</span>
                    </div>
                    <div class="z-10">
                        <p class="text-slate-500 text-[10px] uppercase font-black tracking-[0.1em]">โทเค็นคงเหลือ</p>
                        <p class="text-slate-800 text-2xl font-black mt-1">7,500 <span class="text-sm text-slate-400 font-medium">/ 10k</span></p>
                    </div>
                </div>
                <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex text-left relative overflow-hidden shadow-sm">
                    <div class="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-emerald-50 to-transparent"></div>
                    <div class="z-10 w-full flex flex-col justify-center">
                        <p class="text-slate-500 text-[10px] uppercase font-black tracking-[0.1em] mb-1">เอกสารทั้งหมด</p>
                        <p class="text-slate-800 text-3xl font-black flex items-center">24 <span class="text-emerald-500 text-xs ml-3 font-bold bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">+3 ↑</span></p>
                    </div>
                </div>
            </div>
            <div class="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col">
                <p class="text-slate-600 text-xs font-bold uppercase tracking-wider mb-4 px-1">สรุปการตรวจหาคำผิดรายสัปดาห์</p>
                <div class="flex-1 flex items-end justify-between px-3 gap-3">
                    <div class="w-full bg-slate-100 rounded-t-lg h-[40%] flex justify-center"><div class="w-2 h-full bg-indigo-200 mx-auto rounded-t-sm"></div></div>
                    <div class="w-full bg-slate-100 rounded-t-lg h-[70%] flex justify-center"><div class="w-2 h-full bg-indigo-300 mx-auto rounded-t-sm"></div></div>
                    <div class="w-full bg-slate-100 rounded-t-lg h-[50%] flex justify-center"><div class="w-2 h-full bg-indigo-200 mx-auto rounded-t-sm"></div></div>
                    <div class="w-full bg-slate-100 rounded-t-lg h-[90%] flex justify-center"><div class="w-2 h-full bg-indigo-400 mx-auto rounded-t-sm"></div></div>
                    <div class="w-full bg-indigo-50 border border-indigo-100 rounded-t-lg h-[100%] flex justify-center relative shadow-inner">
                        <div class="w-2 h-full bg-indigo-600 mx-auto rounded-t-sm shadow-md"></div>
                        <div class="absolute -top-7 text-xs font-bold text-indigo-700 bg-white border border-indigo-200 px-2 py-0.5 rounded shadow-sm z-10 w-auto text-center">วันนี้</div>
                    </div>
                </div>
            </div>
        </div>
        `;
    } 
    // Light Mode Table / List
    else if (type === 'table') {
         html = `
        <div class="w-full h-full flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden shadow-lg p-6 relative">
            <div class="flex justify-between items-center mb-5 pb-4 border-b border-slate-100">
                <h3 class="text-slate-800 font-extrabold text-[22px] tracking-tight">รายการเอกสารใช้งาน</h3>
                <div class="px-3 py-1.5 bg-indigo-600 rounded-lg text-xs text-white font-bold shadow-md shadow-indigo-600/30">+ เพิ่มเอกสาร</div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden flex-1 shadow-sm">
                <!-- Table Header -->
                <div class="grid grid-cols-4 px-5 py-3 border-b border-slate-200 text-slate-500 text-[10px] font-black uppercase tracking-[0.1em] bg-slate-50 shadow-[inset_0_-1px_2px_rgba(0,0,0,0.02)]">
                    <div class="col-span-2">ชื่อไฟล์เอกสาร (Title)</div>
                    <div>วันที่ตรวจสอบ</div>
                    <div class="text-right">จัดการ</div>
                </div>
                <!-- Rows -->
                <div class="grid grid-cols-4 px-5 py-4 border-b border-slate-100 items-center hover:bg-slate-50 transition cursor-pointer">
                    <div class="col-span-2 flex items-center">
                        <div class="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mr-3 text-xs font-black border border-indigo-100">DOC</div>
                        <span class="text-slate-800 text-[15px] font-bold">โครงงานบทความวิจัย_final</span>
                    </div>
                    <div class="text-slate-500 text-xs font-medium bg-slate-100 w-auto inline-block py-1 px-2 rounded w-fit">2 ชั่วโมงที่แล้ว</div>
                    <div class="text-right gap-1.5 flex justify-end">
                        <div class="w-6 h-6 rounded border-2 border-slate-200 bg-white"></div><div class="w-6 h-6 rounded border-2 border-slate-200 bg-white"></div>
                    </div>
                </div>
                <div class="grid grid-cols-4 px-5 py-4 items-center hover:bg-slate-50 transition cursor-pointer">
                    <div class="col-span-2 flex items-center">
                        <div class="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center mr-3 text-xs font-black border border-sky-100">TXT</div>
                        <span class="text-slate-800 text-[15px] font-bold">Draft_เนื้อหาพรีเซนต์งาน</span>
                    </div>
                    <div class="text-slate-500 text-xs font-medium bg-slate-100 w-auto inline-block py-1 px-2 rounded w-fit">เมื่อวานนี้ 10:00</div>
                    <div class="text-right gap-1.5 flex justify-end">
                        <div class="w-6 h-6 rounded border-2 border-slate-200 bg-white"></div><div class="w-6 h-6 rounded border-2 border-slate-200 bg-white"></div>
                    </div>
                </div>
            </div>
        </div>
        `;
    } 
    // Light Mode Settings/Pricing
    else if (type === 'settings' || type === 'pricing') {
        html = `
        <div class="w-full h-full flex bg-white border border-slate-200 rounded-xl overflow-hidden shadow-lg flex divide-x divide-slate-100 relative">
            <div class="w-[180px] bg-slate-50/50 p-4 pt-6 flex flex-col gap-2">
                <div class="h-9 bg-indigo-100 text-indigo-700 rounded-lg px-3 flex items-center font-bold text-xs border border-indigo-200 shadow-sm shadow-indigo-100/50">การจัดการบัญชีผู้ใช้</div>
                <div class="h-9 hover:bg-white text-slate-500 rounded-lg px-3 flex items-center font-bold text-xs transition border border-transparent hover:border-slate-200 hover:shadow-sm">รูปแบบการแสดงผล</div>
                <div class="h-9 hover:bg-white text-slate-500 rounded-lg px-3 flex items-center font-bold text-xs transition border border-transparent hover:border-slate-200 hover:shadow-sm">อัปเกรดเป็น Pro</div>
            </div>
            <div class="flex-1 p-8 bg-white overflow-hidden relative">
                <div class="absolute right-0 top-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-3xl rounded-tl-none"></div>
                <h3 class="text-slate-800 font-extrabold text-[22px] tracking-tight mb-5 flex items-center relative z-10 w-fit">
                    ${ucName}
                    <span class="absolute -bottom-2 w-full h-1 bg-gradient-to-r from-indigo-500 to-indigo-50 rounded-r-full"></span>
                </h3>
                <div class="flex items-center gap-6 mb-7 pt-4 relative z-10">
                    <div class="w-20 h-20 rounded-full bg-white border-[3px] border-indigo-100 shadow-md flex items-center justify-center text-slate-400 ring-4 ring-slate-50">ภาพ</div>
                    <div class="flex-1">
                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">ชื่อที่แสดงในระบบ</p>
                        <div class="h-10 w-full max-w-[200px] bg-slate-50 border-2 border-slate-200 rounded-lg px-3 flex items-center mb-3 focus-within:border-indigo-400 transition">
                            <span class="text-slate-700 font-bold text-sm">สมชาย ใจดี</span>
                        </div>
                        <button class="px-5 py-2 bg-indigo-600 text-xs text-white rounded-lg font-bold shadow-md shadow-indigo-600/20 hover:-translate-y-0.5 transition transform">บันทึกหน้าโปรไฟล์</button>
                    </div>
                </div>
                <div class="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl flex items-center justify-between relative z-10 shadow-sm mt-2">
                    <div>
                        <p class="text-indigo-900 font-black text-[15px] flex justify-start items-center">
                            แพ็กเกจปัจจุบัน: Pro Member <span class="ml-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        </p>
                        <p class="text-indigo-600/70 font-semibold text-xs mt-1 bg-white inline-block px-2 py-0.5 rounded border border-indigo-50">ต่ออายุอัตโนมัติรอบบิล 15 เม.ย.</p>
                    </div>
                    ${type === 'pricing' ? '<button class="px-4 py-2 bg-gradient-to-r from-slate-800 to-slate-700 text-xs text-white rounded-lg font-bold shadow-md hover:shadow-lg transition">อัปเกรดปีถัดไป</button>' : '<button class="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-lg shadow-sm hover:bg-slate-50 transition">แผงจัดการแพ็กเกจ</button>'}
                </div>
            </div>
        </div>
        `;
    }

    return html;
}

let slidesHTML = "";

useCases.forEach((uc, idx) => {
  const usNum = uc.id.padStart(2, '0');
  const mockupHtml = getMockupHTML(uc.mockupType, uc.name);

  slidesHTML += `
    <div class="slide bg-white relative overflow-hidden text-slate-800 flex flex-col py-12 px-16 z-0 border-x-[12px] border-indigo-600">
        
        <div class="absolute bottom-10 left-16 right-16 h-px bg-slate-200"></div>

        <!-- Header -->
        <div class="z-20 relative border-b-2 border-slate-800 pb-4 mb-8 flex justify-between items-end">
            <div>
                <p class="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-1">Software Requirement Specifications</p>
                <h2 class="text-3xl font-extrabold text-slate-900 flex items-center">
                    User Story 
                    <span class="text-slate-300 font-normal mx-3 text-3xl leading-none">|</span> 
                    <span class="text-indigo-600">US-${usNum}</span>
                </h2>
            </div>
            <div class="flex items-center gap-3">
                <div class="px-4 py-1.5 bg-slate-100 rounded border border-slate-300 text-[14px] font-bold text-slate-700">
                    Feature: ${uc.name}
                </div>
            </div>
        </div>
        
        <!-- Main Content -->
        <div class="flex flex-1 gap-14 relative z-20 h-[65vh] pb-4">
            
            <!-- Left Details (User Story & Criteria) -->
            <div class="w-[43%] flex flex-col justify-start h-full pb-4">
                
                <!-- Story Description -->
                <div class="mb-8">
                    <p class="text-[13px] font-bold uppercase tracking-wider text-slate-500 mb-2 border-l-4 border-indigo-600 pl-2">
                        Requirement Concept
                    </p>
                    <div class="bg-indigo-50 rounded-lg p-5 border border-indigo-100">
                        <p class="text-[17px] leading-relaxed text-slate-800 font-medium whitespace-normal">
                            "ในฐานะ <span class="text-indigo-700 font-bold">${uc.actor}</span><br>
                            ฉันต้องการ <span class="font-bold border-b border-indigo-300 pb-0.5">${uc.name}</span><br>
                            <span class="text-slate-600 flex mt-1">${uc.purpose}"</span>
                        </p>
                    </div>
                </div>

                <!-- Acceptance Criteria List -->
                <div class="flex-1">
                    <p class="text-[13px] font-bold uppercase tracking-wider text-slate-500 mb-3 border-l-4 border-emerald-500 pl-2">
                         Acceptance Checklist
                    </p>
                    <ul class="space-y-4 pr-4">
                        <li class="flex items-start">
                            <div class="text-emerald-500 mr-2 mt-0.5 font-bold">✔</div>
                            <p class="text-[16px] text-slate-700 font-medium">ระบบมีหน้ารองรับฟังก์ชัน <span class="text-indigo-600 font-bold">${uc.name}</span> ตอบสนองและใช้งานได้</p>
                        </li>
                        ${uc.mains.map(m => `
                        <li class="flex items-start">
                            <div class="text-emerald-500 mr-2 mt-0.5 font-bold">✔</div>
                            <p class="text-[16px] text-slate-700 font-medium">${m}</p>
                        </li>
                        `).join('')}
                    </ul>
                </div>

            </div>

            <!-- Right Mockup Visual -->
            <div class="w-[57%] relative flex justify-center items-center h-[95%]">
                <div class="w-full h-full relative border rounded shadow-md bg-white flex flex-col overflow-hidden">
                    
                    <!-- Simple Browser Bar -->
                    <div class="w-full h-8 bg-slate-200 border-b border-slate-300 flex items-center px-3 gap-1.5 shrink-0">
                        <div class="w-3 h-3 rounded-full bg-slate-400"></div>
                        <div class="w-3 h-3 rounded-full bg-slate-400"></div>
                        <div class="w-3 h-3 rounded-full bg-slate-400"></div>
                    </div>

                    <div class="w-full flex-1 relative bg-white flex items-center justify-center p-0.5">
                        ${mockupHtml}
                    </div>

                </div>
            </div>
        </div>
    </div>
  `;
});

const templateHTML = `<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>T-Check Official Presentation</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Sarabun', sans-serif; background-color: #f1f5f9; margin: 0; padding: 0; }
        @page { size: A4 landscape; margin: 0; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
        
        .slide { 
            width: 297mm; height: 210mm; margin: 30px auto; position: relative; overflow: hidden; 
            page-break-after: always; page-break-inside: avoid; border: 1px solid #cbd5e1; 
            border-radius: 4px; box-shadow: 0 15px 35px -5px rgba(0,0,0,0.1);
        }
        
        @media print {
            body { background-color: #ffffff; padding: 0 !important; margin: 0 !important; -webkit-print-color-adjust: exact; }
            .slide { 
                margin: 0 !important; 
                border: none !important; 
                border-radius: 0; 
                box-shadow: none !important; 
                width: 296mm !important; 
                height: 209mm !important; 
                page-break-after: always;
                page-break-inside: avoid;
                break-after: page;
            }
            /* ซ่อนข้อความแนะนำตอนปรินต์ */
            .no-print { display: none !important; }
        }
    </style>
</head>
<body class="py-10 print:py-0 text-slate-800">

    <!-- Print instructions box for user -->
    <div class="text-center mb-10 no-print p-6 bg-white border border-slate-200 rounded-2xl max-w-4xl mx-auto shadow-xl relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <h2 class="text-2xl font-black text-slate-800 mb-2 mt-1 tracking-tight">✨ สร้างชุดสไลด์ Light Mode ให้อ่านง่าย พรีเมียมสุดๆ ✨</h2>
        <p class="text-slate-600 font-medium text-[15px] mb-3 leading-relaxed">พัฒนาจากโหมด Dark Mode เปลี่ยนเป็นธีมพื้นขาวสะอาดตา สบายตา เหมาะสำหรับงานวิชาการและส่งมอบอาจารย์ <br> <span class="text-indigo-600 font-bold">ใน 1 หน้า ประกอบด้วย User Story + การออกแบบ UI เสมือนเว็บไซต์จริง (Clean Minimalist Mockups)</span> อย่างลงตัว</p>
        <div class="flex items-center justify-center mt-3">
             <div class="bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full font-bold text-sm border border-indigo-100 uppercase tracking-widest shadow-sm">👉 กด Ctrl+P เซฟ PDF อย่าลืมติ๊ก 'Background Graphics' นะครับ</div>
        </div>
    </div>

    <!-- Title Slide Cover -->
    <div class="slide bg-white relative overflow-hidden flex flex-col items-center justify-center border border-slate-200 shadow-md">
        <!-- Abstract Clean BG Shapes -->
        <div class="absolute inset-0 z-0 bg-slate-50/50" style="background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 40px 40px;"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-[80px] pointer-events-none"></div>

        <div class="z-20 text-center relative w-full px-20">
            <div class="flex flex-col items-center justify-center mb-8">
                <div class="w-28 h-28 bg-white rounded-3xl flex items-center justify-center shadow-xl border-2 border-indigo-100 relative group transform transition hover:-translate-y-1">
                    <div class="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-10 rounded-3xl"></div>
                    <span class="text-indigo-600 font-black text-[60px] leading-none pb-2 tracking-tight overflow-hidden relative z-10 transition group-hover:text-indigo-700">T</span>
                </div>
            </div>
            <h1 class="text-[55px] font-black text-slate-800 mb-2 tracking-tight">T-Check System Web App</h1>
            <p class="text-[25px] font-bold text-slate-500 tracking-tight">User Story & Prototype Evidence Details</p>
            <div class="mt-12 w-20 h-1.5 bg-indigo-500 mx-auto rounded-full"></div>
            
            <div class="absolute bottom-[-150px] right-2 text-right">
                 <p class="text-xs font-bold tracking-widest text-slate-400 uppercase mb-1 border-b border-slate-200 pb-1">Presented By </p>
                 <p class="text-xl font-bold text-slate-700 mt-2">ณัฐ์สุดา รงทอง 664259006 66/53</p>
            </div>
        </div>
    </div>

    ` + slidesHTML + `

</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'presentation.html'), templateHTML);
console.log('Clean Light Mode slides built successfully!');
