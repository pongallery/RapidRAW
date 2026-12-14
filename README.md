# RapidRAW ภาษาไทย 🇹🇭

**[ดาวน์โหลดซอร์สทดสอบรอบใหม่สำหรับ Windows x64](https://github.com/pongallery/RapidRAW/archive/refs/heads/release/th-1.7.3.zip)** · [วิธีสร้างตัวติดตั้ง](https://github.com/pongallery/RapidRAW/tree/release/th-1.7.3#readme)

สาขา `release/th-1.7.3` ใช้แท็ก v1.7.3 ของโครงการหลักเป็นฐาน มีคำแปล 2,961 รายการและปรับปรุงแพ็กเกจ npm แล้ว ยังไม่มีไฟล์ติดตั้งของสาขานี้

> **รุ่นเดิม** [คู่มือและข้อมูลตรวจสอบไฟล์ v1.7.3-th.1](docs/windows-th.md) ใช้กับตัวติดตั้งรุ่นทดลองครั้งที่ 1 เท่านั้น เมื่อ 14 ธันวาคม 2026 [VirusTotal](https://www.virustotal.com/gui/file/c20f6ffda53c4db15761876f271b9bff979231e6ae1a7e6a7c303bbaabfec640) รายงานการแจ้งเตือนจาก Trapmine 1 ใน 68 เอนจิน สาเหตุยังอยู่ระหว่างตรวจสอบ

## สาขาพัฒนา main

[ดาวน์โหลดซอร์สโค้ด ZIP](https://github.com/pongallery/RapidRAW/archive/refs/heads/main.zip) · [ตรวจคำแปล](src/i18n/locales/th.json) · [RapidRAW ต้นฉบับ](https://github.com/CyberTimon/RapidRAW)

โครงการของ [pongallery](https://github.com/pongallery) สำหรับช่างภาพที่อยากแต่งภาพ RAW ด้วยเมนูภาษาไทย เราแปลเมนู เครื่องมือแต่งภาพ และข้อความใน RapidRAW เพื่อให้ชุมชนได้ทดลองใช้และช่วยกันตรวจคำศัพท์ก่อนเสนอกลับไปยังโครงการหลัก

> **รุ่นทดสอบ** ครอบคลุมคำแปล 3,000 รายการตาม [ต้นฉบับ cc69316](https://github.com/CyberTimon/RapidRAW/tree/cc69316aa5195e154dece3e565bcc6bf4a19c507) ใช้ AI ช่วยแปลและอยู่ระหว่างตรวจทาน ยังไม่ได้รวมในรุ่นทางการ

## เปิดเมนูภาษาไทย

เลือก **Settings → General → Language → ภาษาไทย** แล้วลองเปิดภาพ ปรับแสง และส่งออก จากนั้นปิดแล้วเปิดโปรแกรมอีกครั้งเพื่อตรวจว่ายังใช้ภาษาไทยอยู่

![หน้าการตั้งค่าทั่วไปของ RapidRAW เมื่อเลือกภาษาไทย](docs/thai-settings.png)

ภาพจากการทดสอบหน้าตั้งค่าใน Chromium โดยจำลองการเชื่อมต่อกับ Tauri ยังต้องตรวจสอบบน Windows จริง

## สำหรับนักพัฒนาที่ต้องการสร้างโปรแกรมจากซอร์สบน Windows

ไฟล์ ZIP ด้านบนเป็นซอร์สโค้ด หากต้องการเปิดโปรแกรมจากซอร์ส ให้ติดตั้ง [เครื่องมือสำหรับ Tauri บน Windows](https://v2.tauri.app/start/prerequisites/#windows) รวมถึง Microsoft C++ Build Tools, WebView2, Rust แบบ MSVC และ [Node.js 22](https://nodejs.org/) ก่อน

### สร้างตัวติดตั้งบนเครื่อง

1. แตก ZIP ลงในโฟลเดอร์ที่เขียนได้ เช่น `C:\Projects\RapidRAW-main`
2. ดับเบิลคลิก [Build-Thai-Windows.cmd](Build-Thai-Windows.cmd) สคริปต์จะตรวจ Node.js และ Rust ดาวน์โหลดส่วนประกอบ แล้วสร้างตัวติดตั้ง กระบวนการนี้ใช้เวลาสักพักและต้องเชื่อมต่ออินเทอร์เน็ต
3. เมื่อสร้างสำเร็จ สคริปต์จะเปิดโฟลเดอร์ที่มีไฟล์ `.exe` ให้ตรวจสอบก่อนติดตั้ง

### ทดลองโดยไม่ติดตั้งแอป

หลังติดตั้งเครื่องมือข้างต้นแล้ว เปิด PowerShell ในโฟลเดอร์ที่มี `package.json` แล้วเรียกสองคำสั่งนี้ตามลำดับ

```powershell
npm.cmd ci
npm.cmd run start
```

การเปิดครั้งแรกจะดาวน์โหลดและคอมไพล์ส่วนประกอบเพิ่มเติม หากต้องการสร้างตัวติดตั้งเอง ให้ใช้ `npm.cmd run tauri -- build --bundles nsis` แล้วดูไฟล์ `.exe` ใน `src-tauri\target\release\bundle\nsis`

รุ่นนี้ใช้รหัสแอปเดียวกับ RapidRAW ต้นฉบับ จึงอาจใช้การตั้งค่าร่วมกันหรือแทนที่รุ่นเดิมเมื่อติดตั้ง แนะนำให้สำรองการตั้งค่าและลองกับสำเนาภาพก่อน

## ช่วยตรวจคำแปล

หากพบคำที่อ่านยาก สระหรือวรรณยุกต์ถูกตัด หรือข้อความล้นกรอบ โปรดระบุเมนู คำเดิม คำที่แนะนำ และภาพหน้าจอถ้ามี ดูคำแปลเทียบกับ [ภาษาอังกฤษ](src/i18n/locales/en.json) ได้ใน [ไฟล์ภาษาไทย](src/i18n/locales/th.json)

สำหรับผู้ร่วมพัฒนา สาขา [feat/i18n-th](https://github.com/pongallery/RapidRAW/tree/feat/i18n-th) แยกเฉพาะงานภาษาไทยไว้สำหรับเสนอให้โครงการหลักพิจารณา

## เครดิตและสัญญาอนุญาต

[RapidRAW](https://github.com/CyberTimon/RapidRAW) พัฒนาโดย Timon Käch และ [ผู้ร่วมพัฒนา](https://github.com/CyberTimon/RapidRAW/graphs/contributors) งานภาษาไทยโดย pongallery เริ่มเมื่อ 13 ธันวาคม 2026 ภายใต้ [GNU AGPL-3.0](LICENSE)

[คู่มือโครงการหลัก](https://github.com/CyberTimon/RapidRAW#readme) · [ซอฟต์แวร์ที่เกี่ยวข้องและคำขอบคุณ](https://github.com/CyberTimon/RapidRAW#special-thanks)
