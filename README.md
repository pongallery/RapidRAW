# RapidRAW ภาษาไทย • Windows x64

[ดาวน์โหลดซอร์ส ZIP](https://github.com/pongallery/RapidRAW/archive/refs/heads/release/th-1.7.3.zip) · [ภาษาไทย](src/i18n/locales/th.json) · [ต้นฉบับ v1.7.3](https://github.com/CyberTimon/RapidRAW/tree/b47d0f1746b083425a65eb2b234e0bdf65356bd5)

**ซอร์สสำหรับทดสอบรอบใหม่ 14 ธันวาคม 2026** ยังไม่มีตัวติดตั้งที่สร้างจากสาขานี้ ไฟล์รุ่นทดลอง `v1.7.3-th.1` ใน Releases มาจากโค้ดคนละชุด

เราใช้ RapidRAW แท็ก v1.7.3 เป็นฐาน แปลครบ 2,961 รายการโดยใช้ AI ช่วยแปล คงชื่อ Curves และปุ่ม L/R/G/B ไว้ และเพิ่มใบอนุญาต Poppins ลงในทรัพยากรของแอป เราอัปเดตแพ็กเกจใน `package-lock.json` ตามคำแนะนำด้านความปลอดภัยของ npm โดยคง `package.json` และ `src-tauri/Cargo.lock` ตามต้นฉบับ

สำหรับการทดสอบรอบนี้ให้แตก ZIP ลงในโฟลเดอร์ใหม่ สร้างตัวติดตั้งแล้วเก็บค่า SHA-256 ที่สคริปต์แสดงไว้ตรวจสอบ ก่อนแจกจ่ายควรสแกนไฟล์ที่สร้างใหม่และทดสอบบน Windows จริง ผลสแกนของรุ่นเดิมใช้แทนกันไม่ได้

## เปิดเมนูภาษาไทย

เลือก **Settings → General → Language → ภาษาไทย** แล้วลองเปิดภาพ ปรับแสง และส่งออก จากนั้นปิดแล้วเปิดโปรแกรมอีกครั้งเพื่อตรวจว่ายังใช้ภาษาไทยอยู่

![หน้าการตั้งค่าทั่วไปของ RapidRAW เมื่อเลือกภาษาไทย](docs/thai-settings.png)

ภาพจากการทดสอบหน้าตั้งค่าใน Chromium โดยจำลองการเชื่อมต่อกับ Tauri ยังต้องตรวจสอบบน Windows จริง

## สำหรับนักพัฒนาที่ต้องการสร้างโปรแกรมจากซอร์สบน Windows

ไฟล์ ZIP ด้านบนเป็นซอร์สโค้ด หากต้องการเปิดโปรแกรมจากซอร์ส ให้ติดตั้ง [เครื่องมือสำหรับ Tauri บน Windows](https://v2.tauri.app/start/prerequisites/#windows) รวมถึง Microsoft C++ Build Tools, WebView2, Rust แบบ MSVC และ [Node.js 22](https://nodejs.org/) ก่อน

### สร้างตัวติดตั้งบนเครื่อง

1. แตก ZIP ลงในโฟลเดอร์ที่เขียนได้ เช่น `C:\Projects\RapidRAW-Thai`
2. ดับเบิลคลิก [Build-Thai-Windows.cmd](Build-Thai-Windows.cmd) สคริปต์จะตรวจ Node.js และ Rust ดาวน์โหลดส่วนประกอบ แล้วสร้างตัวติดตั้ง กระบวนการนี้ใช้เวลาสักพักและต้องเชื่อมต่ออินเทอร์เน็ต
3. เมื่อสร้างสำเร็จ สคริปต์จะเปิดโฟลเดอร์ที่มีไฟล์ `.exe` ให้ตรวจสอบก่อนติดตั้ง

### ทดลองโดยไม่ติดตั้งแอป

หลังติดตั้งเครื่องมือข้างต้นแล้ว เปิด PowerShell ในโฟลเดอร์ที่มี `package.json` แล้วเรียกสองคำสั่งนี้ตามลำดับ

```powershell
npm.cmd ci
npm.cmd run start
```

การเปิดครั้งแรกจะดาวน์โหลดและคอมไพล์ส่วนประกอบเพิ่มเติม หากต้องการสร้างตัวติดตั้งเอง ให้ใช้ `npm.cmd run tauri -- build --bundles nsis -- --locked` แล้วดูไฟล์ `.exe` ใน `src-tauri\target\release\bundle\nsis`

รุ่นนี้ใช้รหัสแอปเดียวกับ RapidRAW ต้นฉบับ จึงอาจใช้การตั้งค่าร่วมกันหรือแทนที่รุ่นเดิมเมื่อติดตั้ง แนะนำให้สำรองการตั้งค่าและลองกับสำเนาภาพก่อน

## ช่วยตรวจคำแปล

หากพบคำที่อ่านยาก สระหรือวรรณยุกต์ถูกตัด หรือข้อความล้นกรอบ โปรดระบุเมนู คำเดิม คำที่แนะนำ และภาพหน้าจอถ้ามี ดูคำแปลเทียบกับ [ภาษาอังกฤษ](src/i18n/locales/en.json) ได้ใน [ไฟล์ภาษาไทย](src/i18n/locales/th.json)

สำหรับผู้ร่วมพัฒนา สาขา [feat/i18n-th](https://github.com/pongallery/RapidRAW/tree/feat/i18n-th) แยกเฉพาะงานภาษาไทยไว้สำหรับเสนอให้โครงการหลักพิจารณา

## เครดิตและสัญญาอนุญาต

[RapidRAW](https://github.com/CyberTimon/RapidRAW) พัฒนาโดย Timon Käch และ [ผู้ร่วมพัฒนา](https://github.com/CyberTimon/RapidRAW/graphs/contributors) งานภาษาไทยโดย pongallery เริ่มเมื่อ 13 ธันวาคม 2026 ภายใต้ [GNU AGPL-3.0](LICENSE)

[คู่มือโครงการหลัก](https://github.com/CyberTimon/RapidRAW#readme) · [ซอฟต์แวร์ที่เกี่ยวข้องและคำขอบคุณ](https://github.com/CyberTimon/RapidRAW#special-thanks)
