/* The Study Night · exam passages, O-NET / A-Level style.
   One entry per day (index 0 = today, 1 = yesterday ...). Each day has a social-studies passage (Thai)
   and an English passage. q/o/a/ex is the main question (a = index of the right option);
   "more" lists extra questions with the RIGHT ANSWER FIRST (the page shuffles the order). */
window.STN_EXAM = window.STN_EXAM || [];

window.STN_EXAM[0] = {
social: {
cat: "เศรษฐศาสตร์",
h: "ฝนตกหนักติดต่อกัน 10 วัน ผักใบเขียวแพงขึ้นเกือบเท่าตัว รัฐพิจารณาคุมราคา",
body: [
"ตลาดค้าส่งผักรายใหญ่ในภาคกลางรายงานว่า ราคาขายส่งผักบุ้ง คะน้า และผักกาดหอม ปรับขึ้นจากเฉลี่ยกิโลกรัมละ 25 บาท เป็น 45 บาท ภายในสองสัปดาห์ หลังฝนตกหนักต่อเนื่อง 10 วันทำให้แปลงผักในหลายจังหวัดจมน้ำ ปริมาณผักที่ส่งเข้าตลาดลดลงราวร้อยละ 40 เมื่อเทียบกับช่วงเดียวกันของเดือนก่อน",
"แม้ราคาจะสูงขึ้นมาก แต่ผู้ค้ารายย่อยระบุว่าลูกค้าซื้อผักลดลงเพียงประมาณร้อยละ 10 เพราะผักใบเขียวเป็นวัตถุดิบที่ร้านอาหารและครัวเรือนขาดไม่ได้ ขณะเดียวกัน ยอดขายผักกาดขาว กะหล่ำปลี และผักแช่แข็งกลับเพิ่มขึ้นชัดเจน เนื่องจากผู้บริโภคบางส่วนหันไปซื้อผักที่เก็บได้นานและราคายังไม่ขยับมาก",
"เกษตรกรในพื้นที่ภาคเหนือและภาคตะวันออกเฉียงเหนือที่ไม่ได้รับผลกระทบจากน้ำท่วมกล่าวว่า ช่วงนี้ขายผักได้ราคาดีกว่าปกติ บางรายเร่งเก็บเกี่ยวเพื่อส่งเข้ากรุงเทพฯ ทั้งที่ต้องจ่ายค่าขนส่งเพิ่มขึ้น ส่วนเกษตรกรที่แปลงเสียหายยังไม่มีผลผลิตขาย และต้องรอให้น้ำลดก่อนจึงจะเริ่มปลูกรอบใหม่ได้",
"หน่วยงานด้านการค้าภายในกำลังพิจารณาประกาศราคาขายปลีกสูงสุดของผักบางชนิดไว้ที่กิโลกรัมละ 30 บาท เพื่อบรรเทาภาระค่าครองชีพ นักเศรษฐศาสตร์บางคนเตือนว่ามาตรการนี้อาจทำให้ผักหาซื้อยากขึ้น และเสนอให้รัฐลงทุนระยะยาวในระบบระบายน้ำ โรงเรือน และประกันภัยพืชผลแทน"
],
steps: [
["จับประเด็นข่าว", "สาเหตุ: น้ำท่วมทำให้ผลผลิตหายไปร้อยละ 40 ผลที่ตามมา: ราคาขึ้นจาก 25 เป็น 45 บาท (ขึ้นร้อยละ 80) แต่คนซื้อลดลงแค่ร้อยละ 10"],
["โยงเข้ากับแนวคิด", "ปัจจัยด้านการผลิตเปลี่ยน เส้นอุปทานจึงเลื่อนไปทางซ้าย ส่วนการที่คนซื้อน้อยลงเพราะราคาแพงขึ้น เป็นการเคลื่อนที่ไปตามเส้นอุปสงค์เดิม ไม่ใช่การเลื่อนเส้น"],
["ระวังกับดักข้อสอบ", "ข้อสอบมักใส่ตัวเลือก “อุปสงค์ลดลง” มาหลอก ต้องแยกให้ออกว่าปริมาณซื้อที่ลดลงเพราะราคาเปลี่ยน คือการเคลื่อนตามเส้น และราคาเพดานที่ต่ำกว่าดุลยภาพจะทำให้ของขาดตลาด"]
],
q: "ข้อใดอธิบายการเปลี่ยนแปลงในตลาดผักใบเขียวตามข่าวได้ถูกต้องที่สุด",
o: ["เส้นอุปสงค์เลื่อนไปทางขวา ราคาดุลยภาพจึงสูงขึ้น", "เส้นอุปทานเลื่อนไปทางซ้าย ราคาดุลยภาพสูงขึ้น และปริมาณซื้อขายดุลยภาพลดลง", "เส้นอุปทานเลื่อนไปทางขวา ราคาดุลยภาพสูงขึ้น", "ทั้งเส้นอุปสงค์และเส้นอุปทานเลื่อนไปทางซ้ายเท่ากัน ราคาจึงไม่เปลี่ยน", "เส้นอุปสงค์เลื่อนไปทางซ้ายเพราะผู้บริโภคซื้อผักลดลง"],
a: 1,
ex: "น้ำท่วมเป็นปัจจัยด้านการผลิต ผักที่เสนอขายในทุกระดับราคาจึงลดลง เส้นอุปทานเลื่อนไปทางซ้าย ราคาดุลยภาพสูงขึ้นและปริมาณดุลยภาพลดลง ข้อ จ เป็นกับดัก เพราะคนซื้อน้อยลงเนื่องจากราคาสูงขึ้น ซึ่งเป็นการเคลื่อนตามเส้นอุปสงค์เดิม",
more: [
["ถ้ารัฐกำหนดราคาขายปลีกสูงสุดไว้ที่ 30 บาท ขณะที่ราคาดุลยภาพใหม่อยู่ที่ 45 บาท ผลที่น่าจะเกิดขึ้นคือข้อใด", ["เกิดอุปสงค์ส่วนเกิน ผักขาดตลาด และอาจมีการลักลอบขายเกินราคา", "เกิดอุปทานส่วนเกิน ผักล้นตลาด", "ราคาตลาดจะขยับขึ้นไปอยู่ที่ 45 บาทเหมือนเดิม", "ผู้ผลิตจะเพิ่มปริมาณผักที่นำออกขาย", "ตลาดจะเข้าสู่ดุลยภาพใหม่ที่ราคา 30 บาททันที"], "ราคาเพดานที่ต่ำกว่าดุลยภาพทำให้ผู้ซื้อต้องการซื้อมากกว่าที่ผู้ขายนำออกขาย จึงเกิดอุปสงค์ส่วนเกิน ของขาดตลาด และเปิดช่องให้เกิดตลาดมืด"],
["ราคาผักใบเขียวสูงขึ้นร้อยละ 80 แต่ปริมาณซื้อลดลงเพียงร้อยละ 10 แสดงว่าอุปสงค์ต่อราคาของผักใบเขียวเป็นแบบใด", ["ไม่ยืดหยุ่น เพราะค่าความยืดหยุ่นประมาณ 0.125 ซึ่งน้อยกว่า 1", "ยืดหยุ่นมาก เพราะราคาเปลี่ยนแปลงมาก", "ยืดหยุ่นคงที่เท่ากับ 1", "ยืดหยุ่นสมบูรณ์ เพราะผู้บริโภคยังซื้อต่อ", "สรุปไม่ได้ เพราะไม่รู้ราคาของสินค้าทดแทน"], "ความยืดหยุ่นของอุปสงค์ต่อราคา = %ΔQ ÷ %ΔP = 10 ÷ 80 = 0.125 ซึ่งน้อยกว่า 1 จึงไม่ยืดหยุ่น สอดคล้องกับที่ข่าวบอกว่าผักใบเขียวเป็นของจำเป็น"],
["ยอดขายผักกาดขาวและผักแช่แข็งที่เพิ่มขึ้น อธิบายด้วยแนวคิดใดได้ดีที่สุด", ["สินค้าทดแทนที่แพงขึ้นทำให้อุปสงค์ของผักกาดขาวเพิ่มขึ้น เส้นอุปสงค์เลื่อนไปทางขวา", "อุปทานของผักกาดขาวเพิ่มขึ้น เส้นอุปทานเลื่อนไปทางขวา", "ผักกาดขาวเป็นสินค้าประกอบของผักใบเขียว", "ผักกาดขาวเป็นสินค้าด้อย เมื่อรายได้เพิ่มจึงซื้อมากขึ้น", "ผู้ขายผักกาดขาวลดราคาลงมาก"], "เมื่อผักใบเขียวแพงขึ้น ผู้บริโภคหันไปซื้อของที่ใช้แทนกันได้ อุปสงค์ของผักกาดขาวจึงเพิ่มขึ้นในทุกระดับราคา เส้นอุปสงค์เลื่อนไปทางขวา"],
["ข้อใดสรุปผลกระทบต่อเกษตรกรได้ถูกต้องตามข่าว", ["เกษตรกรนอกพื้นที่น้ำท่วมมีแนวโน้มได้ประโยชน์จากราคาที่สูงขึ้น แต่เกษตรกรที่แปลงเสียหายเสียรายได้", "เกษตรกรทุกคนรายได้เพิ่มขึ้นเพราะราคาผักสูงขึ้น", "เกษตรกรทุกคนขาดทุนเพราะค่าขนส่งสูงขึ้น", "เกษตรกรในพื้นที่น้ำท่วมได้ประโยชน์มากที่สุด", "ราคาผักที่สูงขึ้นไม่เกี่ยวกับรายได้ของเกษตรกร"], "ข่าวแยกเกษตรกรสองกลุ่มชัดเจน กลุ่มที่ไม่โดนน้ำท่วมขายได้ราคาดี ส่วนกลุ่มที่แปลงเสียหายไม่มีผลผลิตขาย ข้อที่ใช้คำว่า “ทุกคน” จึงสรุปเกินข้อมูล"],
["ข้อเสนอของนักเศรษฐศาสตร์ในย่อหน้าสุดท้าย มุ่งแก้ปัญหาในลักษณะใด", ["ลดความเสี่ยงด้านการผลิตในระยะยาว เพื่อให้อุปทานไม่ผันผวนมากเมื่อเกิดภัยธรรมชาติ", "ควบคุมราคาในระยะสั้นให้ต่ำที่สุด", "ลดอุปสงค์ของผู้บริโภคด้วยการเก็บภาษีผัก", "ส่งเสริมให้นำเข้าผักทั้งหมดแทนการปลูกเอง", "ให้ตลาดผูกขาดโดยผู้ค้ารายใหญ่รายเดียว"], "ระบบระบายน้ำ โรงเรือน และประกันภัยพืชผล ช่วยให้ผลผลิตเสียหายน้อยลงหรือฟื้นตัวเร็วขึ้น จึงเป็นการแก้ที่ต้นเหตุด้านอุปทานในระยะยาว ต่างจากการคุมราคาที่แก้ปลายเหตุ"]
]
},
english: {
cat: ["จับใจความสำคัญ", "Main idea"],
h: "City trials free bus rides for students during exam weeks",
body: [
"The city council of Riverton has announced a three-week trial of free bus rides for secondary-school students during the end-of-term exam period. Students will only need to show their school ID card when boarding, and the scheme will cover all 42 city routes from 6 a.m. to 8 p.m.",
"Supporters argue that the plan will ease the heavy traffic that builds up around schools every morning, when parents drive their children to exams. A council survey found that almost 60 percent of students are taken to school by car during exam weeks, compared with 35 percent at other times of the year. “If even a third of those families leave the car at home, the roads near our schools will be noticeably quieter,” said councillor Maya Lin.",
"Not everyone is convinced. The trial is expected to cost the city around 4.5 million baht, and critics ask who will pay if extra buses are needed to cope with demand. Some bus drivers have also raised concerns about overcrowding at peak hours. “A good idea can become a bad experience if students are left standing at the stop because every bus is full,” one driver warned.",
"The council says it will collect data on passenger numbers, journey times and traffic near schools throughout the trial. A final decision on whether to make the scheme permanent, or to extend it to university students, will be made in March, after the results have been reviewed by an independent transport consultant."
],
steps: [
["ดูประเภทของบทความ", "บทความข่าวรายงานแผนงาน มีเหตุผลทั้งฝ่ายสนับสนุนและฝ่ายค้าน ผู้เขียนไม่เลือกข้าง", "Identify the text type", "A news report: it presents a plan with arguments for and against, and the writer stays neutral."],
["ดูโครงสร้างย่อหน้า", "ย่อหน้า 1 แผนงาน · ย่อหน้า 2 ฝ่ายสนับสนุน · ย่อหน้า 3 ฝ่ายวิจารณ์ · ย่อหน้า 4 ขั้นตอนต่อไป", "Map the paragraphs", "P1 the plan · P2 supporters · P3 critics · P4 what happens next."],
["ระวังตัวเลือกสุดโต่ง", "ตัวเลือกที่ใช้คำว่า all, always, prove มักเกินข้อมูลในบทความ", "Watch for extreme options", "Choices with all, always or prove usually go beyond the text."]
],
q: "What is the main purpose of the passage?",
o: ["To persuade readers that all public transport should be free", "To report on a trial scheme and present different views about it", "To explain how the city plans its bus routes", "To prove that free buses reduce traffic near schools", "To complain about overcrowded buses during exams"],
a: 1,
ex: ["บทความรายงานแผนทดลองและเสนอความเห็นทั้งฝ่ายสนับสนุนและฝ่ายวิจารณ์ จุดประสงค์จึงเป็นการรายงาน ข้อ D ใช้คำว่า prove ทั้งที่ผลยังไม่ออก ข้อ A สุดโต่งเกินบทความ", "The passage reports a trial and gives views from both sides. Option D says prove, but no results exist yet; option A goes far beyond the text."],
more: [
["According to the survey, how did students' travel change during exam weeks?", ["More students were driven to school by car", "Fewer students used cars than usual", "Most students walked to school", "Bus use doubled", "The survey did not compare different times of year"], "During exam weeks almost 60 percent were driven, compared with 35 percent at other times."],
["The phrase “cope with demand” in paragraph 3 is closest in meaning to", ["deal successfully with the number of people who want to ride", "reduce the price of tickets", "ask passengers to wait at home", "change the bus timetable completely", "repair broken buses"], "Critics worry extra buses may be needed so the system can handle the number of riders."],
["Why does the bus driver mention students “left standing at the stop”?", ["To show that a popular scheme could fail if there are not enough buses", "To argue that students should walk instead", "To praise the council for planning well", "To explain why exams start early", "To show that buses are always empty"], "The driver warns that overcrowding could turn a good idea into a bad experience."],
["Which statement is NOT supported by the passage?", ["The scheme has already been made permanent", "Students must show an ID card to ride free", "An independent consultant will review the results", "The trial is expected to cost about 4.5 million baht", "The scheme may be extended to university students"], "The decision on making it permanent will only be made in March, after the review."],
["What will most likely happen next?", ["The council will gather data during the trial before making a decision", "The council will cancel the trial immediately", "Bus fares will rise for all passengers", "Parents will be banned from driving near schools", "University students will ride free from tomorrow"], "Paragraph 4 says data will be collected and a decision made after a review."]
]
}
};

window.STN_EXAM[1] = {
social: {
cat: "หน้าที่พลเมือง",
h: "ประชาคมหมู่บ้านถกหนัก หาจุดทิ้งขยะใหม่ เสียงข้างน้อยขอให้ทบทวน",
body: [
"องค์การบริหารส่วนตำบลแห่งหนึ่งจัดเวทีประชาคมหมู่บ้าน เพื่อหาจุดตั้งถังขยะส่วนกลางแห่งใหม่ หลังพบว่าจุดเดิมหน้าตลาดมีขยะล้นถังทุกเย็น ส่งกลิ่นเหม็นและเป็นแหล่งเพาะพันธุ์แมลง ผู้ใหญ่บ้านนำเสนอพื้นที่ทางเลือก 3 แห่ง พร้อมแผนที่ ระยะห่างจากบ้านเรือน และค่าใช้จ่ายของแต่ละแห่ง",
"ผู้เข้าร่วมประชุม 124 คนลงมติเลือกพื้นที่ว่างข้างลานกีฬา 71 เสียง อีก 53 เสียงเลือกพื้นที่อื่น ชาวบ้านที่อาศัยใกล้ลานกีฬาราว 20 ครัวเรือนแสดงความกังวลว่าจะได้รับผลกระทบเรื่องกลิ่นและสัตว์รบกวนมากที่สุด จึงขอให้ที่ประชุมทบทวนหรือหามาตรการลดผลกระทบ",
"ที่ประชุมจึงตกลงเพิ่มเงื่อนไขว่า ต้องจัดเก็บขยะทุกวัน ทำรั้วกั้น ปลูกต้นไม้เป็นแนวกันกลิ่น และให้ตัวแทนครัวเรือนใกล้เคียงเป็นกรรมการติดตามผลร่วมกับ อบต. หากภายใน 6 เดือนยังมีปัญหา จะเปิดเวทีพิจารณาใหม่ บางคนเสนอให้ทุกบ้านคัดแยกขยะก่อนทิ้ง เพื่อลดปริมาณขยะตั้งแต่ต้นทาง",
"นักวิชาการด้านการปกครองท้องถิ่นให้ความเห็นว่า กระบวนการนี้สะท้อนประชาธิปไตยแบบมีส่วนร่วม ที่ไม่ได้จบแค่การนับคะแนน แต่ต้องรับฟังและดูแลผู้ได้รับผลกระทบด้วย และย้ำว่าการจัดการขยะมูลฝอยเป็นอำนาจหน้าที่โดยตรงขององค์กรปกครองส่วนท้องถิ่น"
],
steps: [
["จับประเด็นข่าว", "ชุมชนตัดสินใจเรื่องส่วนรวมด้วยเสียงข้างมาก 71 ต่อ 53 แต่ไม่ทิ้งเสียงข้างน้อย มีมาตรการลดผลกระทบและกรรมการติดตาม"],
["โยงเข้ากับแนวคิด", "หลักเสียงข้างมากควบคู่กับการเคารพสิทธิของเสียงข้างน้อย · การมีส่วนร่วมทางการเมืองระดับท้องถิ่น · อำนาจหน้าที่ขององค์กรปกครองส่วนท้องถิ่น"],
["ระวังกับดักข้อสอบ", "ประชาธิปไตยไม่ได้แปลว่าเสียงข้างมากทำอะไรก็ได้ และการติดตามข่าวเฉย ๆ ไม่ใช่การมีส่วนร่วมโดยตรง"]
],
q: "การที่ที่ประชุมเพิ่มเงื่อนไขลดผลกระทบให้ครัวเรือนใกล้ลานกีฬา สะท้อนหลักการประชาธิปไตยข้อใดชัดเจนที่สุด",
o: ["หลักอำนาจอธิปไตยเป็นของปวงชน", "หลักเสียงข้างมากควบคู่กับการเคารพสิทธิของเสียงข้างน้อย", "หลักการแบ่งแยกอำนาจ", "หลักนิติธรรม", "หลักความเสมอภาคทางเศรษฐกิจ"],
a: 1,
ex: "มติเป็นไปตามเสียงข้างมาก แต่ที่ประชุมยังรับฟังเสียงข้างน้อยที่ได้รับผลกระทบ และหามาตรการคุ้มครองสิทธิของพวกเขา นี่คือหลักเสียงข้างมากที่ต้องเคารพเสียงข้างน้อย ส่วนหลักแบ่งแยกอำนาจเกี่ยวกับนิติบัญญัติ บริหาร ตุลาการ ไม่เกี่ยวกับเหตุการณ์นี้",
more: [
["การกระทำใดแสดงการมีส่วนร่วมทางการเมืองระดับท้องถิ่นโดยตรงที่สุด", ["เข้าร่วมเวทีประชาคม เสนอความเห็น และออกเสียงลงมติ", "อ่านข่าวการประชุมในกลุ่มไลน์ของหมู่บ้าน", "บ่นเรื่องขยะกับเพื่อนบ้านโดยไม่เสนอทางออก", "ปล่อยให้ผู้ใหญ่บ้านตัดสินใจแทน", "ย้ายบ้านหนีปัญหา"], "การเข้าร่วม เสนอความเห็น และลงมติ คือการมีส่วนในการตัดสินใจเรื่องส่วนรวมโดยตรง"],
["หน่วยงานใดมีอำนาจหน้าที่โดยตรงในการจัดการขยะมูลฝอยในตำบล", ["องค์การบริหารส่วนตำบล", "ศาลปกครอง", "คณะกรรมการการเลือกตั้ง", "สำนักงานตำรวจแห่งชาติ", "กระทรวงการต่างประเทศ"], "การรักษาความสะอาดและการจัดการขยะเป็นอำนาจหน้าที่หลักขององค์กรปกครองส่วนท้องถิ่น เช่น อบต. และเทศบาล"],
["การตั้งตัวแทนครัวเรือนใกล้เคียงเป็นกรรมการติดตามผล ตรงกับหลักธรรมาภิบาลข้อใดมากที่สุด", ["หลักความโปร่งใสและการมีส่วนร่วม ให้ประชาชนตรวจสอบได้", "หลักความคุ้มค่า เพราะประหยัดงบประมาณ", "หลักคุณธรรม เพราะผู้ใหญ่บ้านเป็นคนดี", "หลักนิติธรรม เพราะออกเป็นกฎหมาย", "หลักความรับผิดชอบ เพราะ อบต. ต้องจ่ายเงิน"], "การให้ผู้ได้รับผลกระทบร่วมติดตามเปิดโอกาสให้ประชาชนมีส่วนร่วมและตรวจสอบการทำงานได้ จึงตรงกับความโปร่งใสและการมีส่วนร่วม"],
["ข้อเสนอให้ทุกบ้านคัดแยกขยะก่อนทิ้ง เป็นแนวทางใดในการจัดการขยะ", ["ลดปริมาณขยะตั้งแต่ต้นทาง", "กำจัดขยะด้วยการฝังกลบ", "ย้ายขยะไปทิ้งพื้นที่อื่น", "เผาขยะในที่โล่ง", "เพิ่มจำนวนถังขยะให้มากขึ้น"], "การคัดแยกช่วยให้นำกลับมาใช้ใหม่หรือรีไซเคิลได้ ขยะที่ต้องกำจัดจึงลดลงตั้งแต่ต้นทาง"],
["ถ้าที่ประชุมใช้มติ 71 เสียงโดยไม่รับฟังครัวเรือนที่ได้รับผลกระทบเลย ปัญหาที่อาจเกิดขึ้นคือข้อใด", ["เสียงข้างน้อยถูกละเมิดสิทธิ เกิดความขัดแย้งและการต่อต้านในชุมชน", "การตัดสินใจจะยุติธรรมมากขึ้น", "ขยะจะลดลงทันที", "ชุมชนจะไม่ต้องจัดประชุมอีกเลย", "เสียงข้างน้อยจะกลายเป็นเสียงข้างมาก"], "การใช้เสียงข้างมากโดยไม่ดูแลผู้ได้รับผลกระทบ อาจนำไปสู่ทรราชของเสียงข้างมาก ความไม่เป็นธรรม และความขัดแย้งในระยะยาว"]
]
},
english: {
cat: ["ความหมายของคำในบริบท", "Vocabulary in context"],
h: "Small bakery's new menu becomes an instant hit",
body: [
"When Somsri Charoen opened her tiny bakery near the old railway station four years ago, she sold only bread and plain butter cakes. Last Monday, she launched a new menu inspired by Thai desserts, including pandan croissants and Thai-tea cream puffs. By 7 a.m., a queue of more than fifty customers had formed outside the door, and most of the new items were sold out by noon.",
"The sudden popularity did not come from an expensive advertising campaign. A food blogger posted a short video of the pandan croissants on Sunday evening, and it was shared more than 30,000 times overnight. “I had no idea it would spread so quickly,” Somsri said. “We baked our usual amount, and it simply wasn't enough.”",
"Success has brought its own problems. The bakery has only two ovens and three staff, so it cannot double its output overnight. Some customers who waited for an hour left empty-handed and complained online. To keep things fair, Somsri now limits each customer to four new items and takes pre-orders through a messaging app.",
"Business experts say this kind of viral moment can be a turning point for small shops, but only if owners manage expectations carefully. “Hype fades fast,” said one consultant. “What keeps customers coming back is consistent quality, not a single famous video.”"
],
steps: [
["อ่านบริเวณรอบคำ", "เบาะแสอยู่ในประโยคเดียวกันและประโยคถัดไป เช่น คิวยาว ของหมดก่อนเที่ยง", "Read around the word", "Clues sit in the same sentence and the next one: long queues, items sold out by noon."],
["แทนค่าลองดู", "แทนความหมายของแต่ละตัวเลือกลงไปในประโยค แล้วดูว่าความหมายเข้ากันไหม", "Substitute each option", "Put each option into the sentence and see whether it still makes sense."],
["ระวังความหมายตรงตัว", "คำอย่าง hit, hype, viral มักใช้ในความหมายเชิงอุปมา ไม่ใช่ความหมายตามพจนานุกรมข้อแรก", "Beware of literal meanings", "Words like hit, hype and viral are often figurative, not their first dictionary sense."]
],
q: "In the headline, the phrase “an instant hit” most nearly means",
o: ["something that became very popular straight away", "a sudden physical blow", "a product that took years to succeed", "an accident in the kitchen", "a menu that customers disliked"],
a: 0,
ex: ["คิวยาวกว่า 50 คนตั้งแต่ 7 โมงเช้าและของหมดก่อนเที่ยง แปลว่าเมนูใหม่ได้รับความนิยมทันที ความหมายตรงตัวว่าการตีไม่เข้ากับบริบท", "A queue of over fifty people by 7 a.m. and items sold out by noon mean the menu was popular at once. The literal sense, a blow, does not fit."],
more: [
["According to paragraph 2, what caused the sudden popularity?", ["A video by a food blogger that was widely shared", "An expensive advertising campaign", "A discount on all bread", "A television news report", "A new railway station"], "A blogger's video was shared more than 30,000 times overnight."],
["The word “output” in paragraph 3 is closest in meaning to", ["the amount the bakery produces", "the number of customers", "the price of each item", "the size of the shop", "the staff's working hours"], "With two ovens and three staff, the bakery cannot double how much it produces."],
["Why does Somsri limit each customer to four new items?", ["To share the limited stock more fairly among customers", "To make customers spend more money", "Because the new items are unhealthy", "Because the blogger asked her to", "To close the shop earlier"], "She introduced the limit “to keep things fair” after some customers left with nothing."],
["What does the consultant mean by “Hype fades fast”?", ["Excitement created by a viral video does not last long", "Bakeries lose money quickly", "Videos are deleted after a few days", "Customers are getting tired of desserts", "Prices always fall over time"], "Hype is short-lived excitement; quality is what brings customers back."],
["Which title best summarises the whole passage?", ["A viral moment brings a small bakery both success and new challenges", "How to bake pandan croissants at home", "Why advertising campaigns are expensive", "Railway stations are good places for shops", "Food bloggers should stop posting videos"], "The passage covers the success, the problems it caused, and advice for the future."]
]
}
};

window.STN_EXAM[2] = {
social: {
cat: "ภูมิศาสตร์",
h: "หมู่บ้านริมแม่น้ำน้ำท่วมซ้ำทุกปี แต่ชาวนาไม่ยอมย้ายออก",
body: [
"หมู่บ้านแห่งหนึ่งในลุ่มแม่น้ำเจ้าพระยาตอนล่างถูกน้ำท่วมแทบทุกปีในช่วงเดือนกันยายนถึงพฤศจิกายน ระดับน้ำบางปีสูงเกินหนึ่งเมตรและท่วมขังนานหลายสัปดาห์ แต่เมื่อถามชาวนาว่าทำไมไม่ย้ายไปอยู่ที่สูง หลายคนตอบว่าดินหลังน้ำลดมีความอุดมสมบูรณ์มาก ปลูกข้าวได้ผลผลิตดีโดยใช้ปุ๋ยน้อยลง",
"นักภูมิศาสตร์อธิบายว่าพื้นที่นี้เป็นที่ราบน้ำท่วมถึง เกิดจากตะกอนที่แม่น้ำพัดพามาทับถมเป็นเวลานาน พื้นที่จึงต่ำ ลาดเอียงน้อย และระบายน้ำได้ช้า เมื่อฝนตกหนักทางต้นน้ำในฤดูมรสุม น้ำจะล้นตลิ่งเข้าท่วมพื้นที่สองฝั่ง แต่ก็นำตะกอนใหม่มาเติมธาตุอาหารให้ดินทุกปี",
"ในช่วง 20 ปีที่ผ่านมา พื้นที่นาและบึงรอบหมู่บ้านถูกถมเพื่อสร้างหมู่บ้านจัดสรรและโรงงานจำนวนมาก ทำให้พื้นที่รับน้ำลดลง น้ำจึงไหลบ่าเร็วขึ้นและท่วมนานขึ้น ภาครัฐจึงเสนอโครงการ “แก้มลิง” โดยปรับปรุงบึงขนาดใหญ่ให้เป็นที่พักน้ำชั่วคราวในฤดูน้ำหลาก แล้วค่อย ๆ ระบายออกเมื่อระดับน้ำในแม่น้ำลดลง",
"ชาวบ้านเองก็ปรับตัวตามภูมิปัญญาเดิม เช่น สร้างบ้านใต้ถุนสูง เลี้ยงปลาในนาช่วงน้ำท่วม และปลูกข้าวพันธุ์ที่ทนน้ำ ขณะที่ อบต. ใช้ภาพถ่ายดาวเทียมร่วมกับระบบสารสนเทศภูมิศาสตร์จัดทำแผนที่เสี่ยงภัย เพื่อวางแผนอพยพและกำหนดพื้นที่ห้ามก่อสร้างในอนาคต"
],
steps: [
["จับประเด็นข่าว", "พื้นที่เดียวกันมีทั้งข้อเสีย (น้ำท่วมซ้ำ) และข้อดี (ดินอุดมสมบูรณ์) และการใช้ที่ดินที่เปลี่ยนไปทำให้ปัญหารุนแรงขึ้น"],
["โยงเข้ากับแนวคิด", "ลักษณะภูมิประเทศแบบที่ราบน้ำท่วมถึง · ความสัมพันธ์ระหว่างมนุษย์กับสิ่งแวดล้อม (ปรับตัว/ดัดแปลง) · เครื่องมือทางภูมิศาสตร์ เช่น GIS และภาพถ่ายดาวเทียม"],
["ระวังกับดักข้อสอบ", "ตะกอนจากแม่น้ำไม่ใช่ตะกอนจากธารน้ำแข็งหรือลม และแก้มลิงคือการพักน้ำ ไม่ใช่การสร้างเขื่อนกั้นแม่น้ำ"]
],
q: "ลักษณะทางกายภาพใดอธิบายได้ทั้งการเกิดน้ำท่วมซ้ำและความอุดมสมบูรณ์ของดินในพื้นที่นี้",
o: ["เป็นที่ราบสูงที่มีหินบะซอลต์", "เป็นที่ราบน้ำท่วมถึงที่เกิดจากการทับถมของตะกอนแม่น้ำ ต่ำและลาดเอียงน้อย", "เป็นเนินตะกอนรูปพัดที่เชิงเขา", "เป็นชายฝั่งที่มีหาดทรายกว้าง", "เป็นที่ราบที่เกิดจากธารน้ำแข็ง"],
a: 1,
ex: "ที่ราบน้ำท่วมถึงต่ำและลาดเอียงน้อย น้ำจึงล้นตลิ่งและระบายช้า ขณะเดียวกันน้ำที่ท่วมก็พาตะกอนใหม่มาเติมธาตุอาหาร ดินจึงอุดมสมบูรณ์ ตัวเลือกอื่นไม่ตรงกับลักษณะในข่าว",
more: [
["โครงการ “แก้มลิง” ช่วยลดปัญหาน้ำท่วมด้วยหลักการใด", ["พักน้ำส่วนเกินไว้ชั่วคราว แล้วค่อยระบายออกเมื่อระดับน้ำในแม่น้ำลดลง", "สร้างเขื่อนขนาดใหญ่กั้นแม่น้ำสายหลัก", "สูบน้ำทั้งหมดลงทะเลทันที", "ขุดลอกแม่น้ำให้ลึกเท่ากับทะเล", "ปลูกป่าบนภูเขาเพื่อหยุดฝน"], "แก้มลิงคือพื้นที่รับน้ำที่ทำหน้าที่เหมือนกระพุ้งแก้มของลิง เก็บน้ำไว้ก่อน แล้วค่อยปล่อยเมื่อพร้อม"],
["ข้อใดเป็นสาเหตุจากการกระทำของมนุษย์ ที่ทำให้น้ำท่วมรุนแรงและนานขึ้นตามข่าว", ["การถมพื้นที่นาและบึงเพื่อสร้างหมู่บ้านจัดสรรและโรงงาน", "ฝนตกหนักในฤดูมรสุม", "ตะกอนที่แม่น้ำพัดพามา", "ความลาดเอียงน้อยของพื้นที่", "ระดับน้ำทะเลที่ขึ้นลงตามธรรมชาติ"], "การถมที่ทำให้พื้นที่รับน้ำหายไป น้ำจึงไหลบ่าเร็วขึ้น ส่วนตัวเลือกอื่นเป็นปัจจัยทางธรรมชาติ"],
["การสร้างบ้านใต้ถุนสูงและเลี้ยงปลาในนาช่วงน้ำท่วม สะท้อนความสัมพันธ์ระหว่างมนุษย์กับสิ่งแวดล้อมแบบใด", ["มนุษย์ปรับตัวให้เข้ากับสภาพแวดล้อม", "มนุษย์เอาชนะธรรมชาติได้อย่างสมบูรณ์", "สิ่งแวดล้อมไม่มีผลต่อการดำเนินชีวิต", "มนุษย์ทำลายสิ่งแวดล้อมจนเสื่อมโทรม", "มนุษย์ย้ายถิ่นหนีภัยธรรมชาติ"], "ชาวบ้านไม่ได้ฝืนหรือหนีธรรมชาติ แต่ปรับวิถีชีวิตให้อยู่กับน้ำได้"],
["เครื่องมือใดเหมาะที่สุดสำหรับการจัดทำแผนที่พื้นที่เสี่ยงน้ำท่วมทั้งตำบล และวิเคราะห์ร่วมกับข้อมูลบ้านเรือน", ["ระบบสารสนเทศภูมิศาสตร์ (GIS) ร่วมกับภาพถ่ายดาวเทียม", "เข็มทิศและไม้บรรทัด", "ลูกโลกจำลอง", "เครื่องวัดแผ่นดินไหว", "แผนที่ท่องเที่ยวฉบับพกพา"], "GIS ซ้อนทับข้อมูลหลายชั้น เช่น ระดับความสูง ขอบเขตน้ำท่วมจากดาวเทียม และที่ตั้งบ้านเรือน จึงเหมาะกับการวิเคราะห์พื้นที่เสี่ยง"],
["น้ำท่วมในพื้นที่นี้มักเกิดช่วงกันยายนถึงพฤศจิกายน ปัจจัยทางภูมิอากาศใดเกี่ยวข้องมากที่สุด", ["ฝนสะสมจากลมมรสุมตะวันตกเฉียงใต้และพายุในช่วงปลายฤดูฝน ทำให้น้ำจากต้นน้ำไหลลงมามาก", "ลมมรสุมตะวันออกเฉียงเหนือที่นำความหนาวเย็นมา", "อุณหภูมิที่ลดต่ำจนน้ำกลายเป็นน้ำแข็ง", "แผ่นดินไหวที่ทำให้ตลิ่งพัง", "ปรากฏการณ์น้ำขึ้นน้ำลงเพียงอย่างเดียว"], "ฝนจากมรสุมตะวันตกเฉียงใต้และพายุที่สะสมตลอดฤดูฝน ทำให้น้ำจากภาคเหนือไหลลงสู่ลุ่มน้ำตอนล่างมากที่สุดในช่วงปลายฤดู"]
]
},
english: {
cat: ["เหตุและผล", "Cause and effect"],
h: "Old river bridge closed after engineers find cracks",
body: [
"The Old River Bridge, which has carried traffic across the Mae Klong River for more than sixty years, was closed to all vehicles on Tuesday after a routine inspection revealed cracks in two of its main support pillars. Engineers said the damage was not yet dangerous, but that the bridge could not safely carry heavy lorries and buses any longer.",
"Drivers have been told to use the northern road and the new ring-road bridge, a detour that adds about twenty minutes to most journeys at rush hour. Pedestrians and cyclists may still cross on a narrow walkway that has been separated from the main deck with metal barriers.",
"Shop owners near the bridge say the closure has already hurt their business. “Half of my customers used to stop here on their way to work,” said Anan, who runs a noodle stall at the foot of the bridge. “Now they simply drive past on the other road.” The local chamber of commerce has asked the city to provide temporary parking and clearer signs to help visitors reach the market.",
"City officials say repairs will take at least four months and cost an estimated 60 million baht. The bridge will reopen only when independent engineers confirm that it is safe. Meanwhile, the city is studying whether to build a modern replacement, a project that would take several years."
],
steps: [
["หาเหตุ", "ตัวกระตุ้นเหตุการณ์ทั้งหมดคือรอยร้าวที่เสาตอม่อ", "Find the cause", "Everything starts with the cracks found in the pillars."],
["ไล่ผลที่ตามมา", "ปิดสะพาน → ต้องอ้อม 20 นาที → ลูกค้าร้านค้าหาย → หอการค้าขอที่จอดรถและป้าย", "Trace the effects", "Closure → 20-minute detour → shops lose customers → requests for parking and signs."],
["สังเกตคำเชื่อม", "after, so, now, meanwhile บอกลำดับเหตุและผล", "Notice linking words", "after, so, now and meanwhile signal cause, effect and sequence."]
],
q: "What was the direct reason for closing the bridge?",
o: ["An inspection found cracks in its support pillars", "Shop owners asked the city to close it", "A new ring-road bridge was opened", "The river flooded the bridge", "Buses were too slow on the bridge"],
a: 0,
ex: ["ย่อหน้าแรกบอกชัดว่าปิดหลังการตรวจพบรอยร้าวที่เสาหลักสองต้น ข้ออื่นเป็นผลที่ตามมาหรือไม่มีในข่าว", "Paragraph 1 says the bridge closed after cracks were found in two main pillars. The other options are effects or not mentioned."],
more: [
["The word “detour” in paragraph 2 means", ["a longer route taken to avoid a closed road", "a shortcut through the city", "a bus timetable", "a type of bridge", "a toll payment"], "Drivers must use other roads instead, adding about twenty minutes."],
["Who is still allowed to cross the bridge?", ["Pedestrians and cyclists, using a separated walkway", "Buses outside rush hour", "Small cars only", "Lorries with a permit", "No one at all"], "Paragraph 2 says pedestrians and cyclists may cross on a narrow walkway."],
["Why does Anan's business suffer?", ["Drivers who used to stop at his stall now take another road", "He had to close his stall during repairs", "Noodle prices rose sharply", "The market moved to the north", "The city raised his rent"], "Half his customers used to stop on their way to work but now drive past on the other road."],
["What can be inferred from paragraph 4?", ["The bridge will not reopen for several months at the earliest", "The replacement bridge is already being built", "The repairs will be free", "The bridge will reopen next week", "Independent engineers have already confirmed it is safe"], "Repairs take at least four months, and reopening depends on independent engineers."],
["The writer's attitude in this report is best described as", ["neutral and informative", "angry and critical", "humorous", "strongly in favour of a new bridge", "worried and alarmist"], "The writer reports facts and quotes others without giving a personal opinion."]
]
}
};

window.STN_EXAM[3] = {
social: {
cat: "ประวัติศาสตร์",
h: "พบจดหมายเก่าในตึกแถวย่านเมืองเก่า นักศึกษาตรวจสอบก่อนเขียนบทความ",
body: [
"ระหว่างการบูรณะตึกแถวเก่าแห่งหนึ่งในย่านเมืองเก่าของกรุงเทพฯ ช่างพบกล่องไม้ใต้พื้นชั้นสอง ภายในมีจดหมายลายมือ 12 ฉบับ ใบเสร็จค่าก่อสร้าง และภาพถ่ายขาวดำ จดหมายฉบับหนึ่งลงวันที่ พ.ศ. 2450 เขียนโดยเจ้าของตึกถึงญาติ เล่าถึงการก่อสร้างตึกแถว ค่าจ้างช่าง และการค้าขายผ้าในย่านนั้น",
"กลุ่มนักศึกษาประวัติศาสตร์ได้รับอนุญาตให้ศึกษาเอกสารชุดนี้ ขั้นแรกพวกเขาตรวจสอบกระดาษ หมึก และตราประทับไปรษณีย์ว่าตรงกับยุคสมัยหรือไม่ และเทียบลายมือกับเอกสารฉบับอื่นของเจ้าของตึก เมื่อมั่นใจว่าเป็นของจริง จึงอ่านเนื้อหาอย่างละเอียด และเทียบตัวเลขค่าก่อสร้างในจดหมายกับใบเสร็จที่พบในกล่องเดียวกัน",
"นักศึกษาพบว่าจดหมายบางฉบับเล่าว่าการค้า “ดีเยี่ยมกว่าร้านใดในย่าน” ซึ่งอาจเป็นการเขียนเพื่อให้ญาติสบายใจหรืออวดความสำเร็จ จึงต้องตรวจสอบกับหลักฐานอื่น เช่น บันทึกภาษีของทางราชการและหนังสือพิมพ์ในสมัยนั้น ก่อนจะสรุปว่าการค้าของครอบครัวนี้รุ่งเรืองจริงหรือไม่",
"ผลการศึกษาจะเรียบเรียงเป็นบทความลงวารสารของมหาวิทยาลัย พร้อมเสนอให้เก็บรักษาเอกสารต้นฉบับไว้ที่หอจดหมายเหตุ อาจารย์ที่ปรึกษากล่าวว่า “หลักฐานชิ้นเดียวไม่เคยเล่าเรื่องได้ครบ นักประวัติศาสตร์ต้องตั้งคำถามกับทุกชิ้นเสมอ”"
],
steps: [
["จับประเด็นข่าว", "เป็นการทำงานของนักประวัติศาสตร์ตั้งแต่ได้หลักฐาน ตรวจสอบ ตีความ จนเรียบเรียงเป็นบทความ"],
["โยงเข้ากับแนวคิด", "วิธีการทางประวัติศาสตร์ 5 ขั้น: กำหนดหัวข้อ → รวบรวมหลักฐาน → วิพากษ์และประเมินหลักฐาน → ตีความ → เรียบเรียงและนำเสนอ · หลักฐานชั้นต้นกับชั้นรอง · การวิพากษ์ภายนอกกับภายใน"],
["ระวังกับดักข้อสอบ", "ตรวจกระดาษ หมึก ลายมือ = วิพากษ์ภายนอก (ของจริงไหม) ส่วนตรวจว่าเนื้อหาน่าเชื่อแค่ไหน มีอคติหรือไม่ = วิพากษ์ภายใน"]
],
q: "การที่นักศึกษาตรวจสอบกระดาษ หมึก และตราไปรษณีย์ เพื่อดูว่าจดหมายเป็นของจริงจากยุคนั้นหรือไม่ เป็นขั้นตอนใดของวิธีการทางประวัติศาสตร์",
o: ["การกำหนดหัวข้อที่จะศึกษา", "การวิพากษ์หลักฐานภายนอก", "การวิพากษ์หลักฐานภายใน", "การเรียบเรียงและนำเสนอ", "การรวบรวมหลักฐานชั้นรอง"],
a: 1,
ex: "การตรวจสอบความแท้ของตัวหลักฐาน เช่น วัสดุ หมึก ลายมือ ยุคสมัย คือการวิพากษ์ภายนอก ส่วนการพิจารณาว่าเนื้อหาเชื่อถือได้แค่ไหน มีอคติหรือไม่ คือการวิพากษ์ภายใน ซึ่งนักศึกษาทำในย่อหน้าที่ 3",
more: [
["ข้อใดจัดเป็นหลักฐานชั้นรอง", ["บทความที่นักศึกษาเขียนขึ้นจากการศึกษาจดหมาย", "จดหมายลายมือของเจ้าของตึก", "ใบเสร็จค่าก่อสร้าง", "ภาพถ่ายขาวดำในกล่อง", "บันทึกภาษีของทางราชการในสมัยนั้น"], "หลักฐานชั้นรองคือผลงานที่เขียนภายหลังโดยอาศัยหลักฐานชั้นต้น ส่วนจดหมาย ใบเสร็จ ภาพถ่าย และบันทึกภาษีเป็นของร่วมสมัยกับเหตุการณ์"],
["จดหมายลงวันที่ พ.ศ. 2450 ตรงกับคริสต์ศักราชใด", ["ค.ศ. 1907", "ค.ศ. 1850", "ค.ศ. 1993", "ค.ศ. 1957", "ค.ศ. 1870"], "ค.ศ. = พ.ศ. − 543 จึงได้ 2450 − 543 = 1907"],
["การที่นักศึกษาสงสัยข้อความ “การค้าดีเยี่ยมกว่าร้านใดในย่าน” แสดงถึงการทำงานแบบใด", ["การวิพากษ์ภายใน เพื่อประเมินความน่าเชื่อถือและอคติของเนื้อหา", "การวิพากษ์ภายนอก เพื่อดูว่ากระดาษเก่าจริงหรือไม่", "การกำหนดหัวข้อใหม่", "การนำเสนอผลงาน", "การปฏิเสธหลักฐานทุกชิ้นที่เป็นจดหมาย"], "นักศึกษาตั้งคำถามกับเนื้อหาว่าผู้เขียนอาจเขียนเกินจริง จึงเป็นการวิพากษ์ภายใน"],
["เรียงลำดับวิธีการทางประวัติศาสตร์ได้ถูกต้องในข้อใด", ["กำหนดหัวข้อ → รวบรวมหลักฐาน → วิพากษ์หลักฐาน → ตีความ → เรียบเรียงนำเสนอ", "รวบรวมหลักฐาน → นำเสนอ → ตีความ → กำหนดหัวข้อ → วิพากษ์หลักฐาน", "ตีความ → กำหนดหัวข้อ → วิพากษ์หลักฐาน → รวบรวมหลักฐาน → นำเสนอ", "วิพากษ์หลักฐาน → รวบรวมหลักฐาน → นำเสนอ → ตีความ → กำหนดหัวข้อ", "นำเสนอ → ตีความ → วิพากษ์หลักฐาน → รวบรวมหลักฐาน → กำหนดหัวข้อ"], "ลำดับมาตรฐาน 5 ขั้น เริ่มจากตั้งหัวข้อ หาหลักฐาน ประเมินหลักฐาน ตีความ แล้วจึงเรียบเรียงนำเสนอ"],
["คำกล่าวของอาจารย์ที่ปรึกษาในย่อหน้าสุดท้าย สอดคล้องกับหลักการทำงานของนักประวัติศาสตร์ข้อใดมากที่สุด", ["ต้องใช้หลักฐานหลายแหล่งมาตรวจสอบเทียบกันก่อนสรุป", "หลักฐานชั้นต้นเชื่อถือได้ทั้งหมดเสมอ", "ควรเชื่อหลักฐานที่เก่าที่สุดเท่านั้น", "ประวัติศาสตร์เป็นเรื่องของความคิดเห็นส่วนตัว", "ไม่ควรใช้จดหมายส่วนตัวเป็นหลักฐาน"], "หลักฐานแต่ละชิ้นมีข้อจำกัดและอาจมีอคติ จึงต้องเทียบกับหลักฐานอื่นก่อนสรุป แม้แต่หลักฐานชั้นต้นก็ต้องถูกตั้งคำถาม"]
]
},
english: {
cat: ["จุดประสงค์และน้ำเสียงผู้เขียน", "Purpose and tone"],
h: "Letter to the editor: Bus fares are pricing students out of school",
body: [
"Dear Editor, I am writing on behalf of the student council of Wat Mai School to ask the city to reconsider its decision to raise bus fares by 30 percent next month. For many of our 1,800 students, the bus is not a choice but the only way to get to school, and the new fares will place a serious burden on families who are already struggling.",
"Consider a typical student who takes two buses each way. At present, she spends about 40 baht a day on fares. After the increase, she will spend 52 baht. That is an extra 12 baht a day, or more than 2,000 baht over a school year of about 200 days. For a family with two or three children, this is not a small amount. Some parents have already told teachers that they may keep their children at home on days when money is short.",
"We understand that fuel and maintenance costs have risen, and we do not expect fares to stay the same forever. However, if the city introduced a discounted student pass, as many other cities have done, it would protect young people's right to education while still raising extra income from other passengers.",
"If I were the mayor, I would meet with students and parents before making a final decision. We are not asking for special treatment; we are asking for a fair chance to attend school every day. Yours faithfully, Ploy Siriwan, Student Council President."
],
steps: [
["ดูรูปแบบงานเขียน", "จดหมายถึงบรรณาธิการเป็นงานเขียนโน้มน้าว มีข้อเรียกร้องชัดเจน", "Check the text type", "A letter to the editor is persuasive and makes a clear request."],
["หาข้อเรียกร้องและเหตุผล", "ข้อเรียกร้อง: ทบทวนการขึ้นค่าโดยสาร หรือออกบัตรนักเรียนราคาพิเศษ เหตุผล: ตัวเลขค่าใช้จ่ายต่อปี และสิทธิในการศึกษา", "Find the claim and reasons", "Claim: reconsider the rise or create a student pass. Reasons: yearly costs and the right to education."],
["อ่านน้ำเสียง", "สุภาพ มีเหตุผล ยอมรับมุมมองอีกฝ่าย ไม่ก้าวร้าว", "Read the tone", "Polite and reasoned; it accepts the other side's point without being aggressive."]
],
q: "What is the writer's main purpose in this letter?",
o: ["To persuade the city to reconsider the fare increase and offer a student pass", "To explain how bus routes are planned", "To complain about the behaviour of bus drivers", "To report the results of a student council election", "To thank the mayor for lowering fares"],
a: 0,
ex: ["ผู้เขียนขอให้ทบทวนการขึ้นค่าโดยสารและเสนอบัตรนักเรียนราคาพิเศษ พร้อมเหตุผลและตัวเลขสนับสนุน จึงเป็นงานเขียนโน้มน้าว", "The writer asks the city to rethink the rise and suggests a student pass, supported by reasons and figures: a persuasive purpose."],
more: [
["The word “burden” in paragraph 1 is closest in meaning to", ["a heavy responsibility or cost", "a pleasant surprise", "a bus route", "a school rule", "a small discount"], "The new fares would be a heavy cost for struggling families."],
["Which sentence from the letter shows that the writer accepts part of the city's view?", ["We understand that fuel and maintenance costs have risen", "The bus is not a choice but the only way to get to school", "Some parents may keep their children at home", "We are asking for a fair chance to attend school", "This is not a small amount"], "By admitting costs have risen, the writer recognises the city's reason before making a counter-proposal."],
["Choose the grammatically correct sentence.", ["If I were the mayor, I would lower student fares.", "If I am the mayor, I would lower student fares.", "If I were the mayor, I will lower student fares.", "If I was the mayor, I lower student fares.", "If I be the mayor, I would lowered student fares."], "An unreal present condition uses If + past (were) and would + base verb."],
["How much more will the typical student pay per day after the increase?", ["12 baht", "30 baht", "52 baht", "2,500 baht", "40 baht"], "The daily cost rises from 40 to 52 baht, an increase of 12 baht."],
["The tone of the letter is best described as", ["polite but firm", "angry and threatening", "humorous and light", "uncertain and confused", "sarcastic"], "The writer is respectful and reasonable while clearly pressing the request."]
]
}
};
window.STN_EXAM[4] = {
social: {
cat: "ศาสนาและจริยธรรม",
h: "อาสาสมัครต่างศาสนาร่วมใจช่วยผู้ประสบอุทกภัย ไม่เลือกว่าใครนับถืออะไร",
body: [
"หลังน้ำป่าไหลหลากเข้าท่วมชุมชนแห่งหนึ่งในภาคใต้ ซึ่งมีทั้งชาวไทยพุทธ ไทยมุสลิม และคริสต์ศาสนิกชนอาศัยอยู่ร่วมกัน อาสาสมัครจากวัด มัสยิด และโบสถ์ในพื้นที่รวมตัวกันตั้งครัวกลาง แจกอาหาร น้ำดื่ม และยาสามัญประจำบ้านให้ผู้ประสบภัยกว่า 600 ครัวเรือน โดยไม่สอบถามว่าใครนับถือศาสนาใด",
"เจ้าอาวาสวัดกล่าวว่า การช่วยเหลือครั้งนี้เป็นการปฏิบัติตามหลักพรหมวิหาร 4 คือ เมตตา ความปรารถนาให้ผู้อื่นมีสุข กรุณา ความปรารถนาให้ผู้อื่นพ้นทุกข์ มุทิตา ความยินดีเมื่อผู้อื่นได้ดี และอุเบกขา การวางใจเป็นกลาง ขณะที่อิหม่ามประจำมัสยิดชี้ว่า ชาวมุสลิมจำนวนมากนำเงินซะกาตและเงินบริจาคโดยสมัครใจมาจัดซื้อเสบียง",
"บาทหลวงของโบสถ์ในชุมชนกล่าวว่า คำสอนให้ “รักเพื่อนบ้านเหมือนรักตนเอง” ไม่ได้จำกัดอยู่เฉพาะคนที่นับถือศาสนาเดียวกัน ส่วนกลุ่มเยาวชนที่ร่วมเป็นอาสาสมัครบอกว่า การได้ทำงานร่วมกันทำให้เข้าใจความเชื่อของเพื่อนต่างศาสนามากขึ้น เช่น การจัดอาหารฮาลาลแยกให้ชัดเจน และการเว้นเวลาให้เพื่อนมุสลิมละหมาด",
"หลังน้ำลด ชาวบ้านที่ได้รับความช่วยเหลือหลายคนกลับมาเป็นอาสาสมัครช่วยทำความสะอาดบ้านของเพื่อนบ้าน ผู้นำชุมชนระบุว่า เหตุการณ์ครั้งนี้แสดงให้เห็นว่าความแตกต่างทางศาสนาไม่ใช่อุปสรรคของการอยู่ร่วมกัน หากทุกฝ่ายเคารพกันและยึดหลักคำสอนที่มุ่งให้ทำความดีต่อเพื่อนมนุษย์"
],
steps: [
["จับประเด็นข่าว", "ศาสนิกชนต่างศาสนาร่วมกันช่วยผู้ประสบภัยอย่างเท่าเทียม และเรียนรู้ความเชื่อของกันและกัน"],
["โยงเข้ากับแนวคิด", "พุทธ: พรหมวิหาร 4 สังคหวัตถุ 4 · อิสลาม: ซะกาต (หนึ่งในหลักปฏิบัติ 5 ประการ) · คริสต์: บัญญัติแห่งความรัก · ค่านิยมการอยู่ร่วมกันในสังคมพหุวัฒนธรรม"],
["ระวังกับดักข้อสอบ", "เมตตา = อยากให้เขามีสุข · กรุณา = อยากให้เขาพ้นทุกข์ · มุทิตา = ยินดีเมื่อเขาได้ดี · อุเบกขา = วางใจเป็นกลาง ข้อสอบชอบสลับความหมายสองข้อแรก"]
],
q: "การที่อาสาสมัครลงมือแจกอาหารและยาเพื่อให้ผู้ประสบภัยพ้นจากความลำบาก ตรงกับหลักธรรมข้อใดในพรหมวิหาร 4 มากที่สุด",
o: ["เมตตา", "กรุณา", "มุทิตา", "อุเบกขา", "ขันติ"],
a: 1,
ex: "กรุณาคือความปรารถนาให้ผู้อื่นพ้นทุกข์ และลงมือช่วยเหลือเมื่อเขาเดือดร้อน ซึ่งตรงกับการช่วยผู้ประสบภัย ส่วนเมตตาคือปรารถนาให้เขามีความสุขในภาวะปกติ ขันติไม่ได้อยู่ในพรหมวิหาร 4",
more: [
["ชาวบ้านที่ได้รับความช่วยเหลือกลับมาช่วยทำความสะอาดบ้านเพื่อนบ้าน ตรงกับสังคหวัตถุ 4 ข้อใด", ["อัตถจริยา การประพฤติตนให้เป็นประโยชน์ต่อผู้อื่น", "ทาน การให้สิ่งของ", "ปิยวาจา การพูดจาไพเราะ", "สมานัตตตา การวางตนสม่ำเสมอ", "อุเบกขา การวางใจเป็นกลาง"], "การลงแรงช่วยทำงานให้ผู้อื่นคืออัตถจริยา ส่วนทานเน้นการให้สิ่งของ และอุเบกขาไม่ได้อยู่ในสังคหวัตถุ 4"],
["ซะกาตที่ชาวมุสลิมนำมาช่วยผู้ประสบภัย มีสถานะอย่างไรในศาสนาอิสลาม", ["เป็นหนึ่งในหลักปฏิบัติ 5 ประการ คือการจ่ายทรัพย์ส่วนหนึ่งให้ผู้มีสิทธิ์ได้รับ", "เป็นพิธีกรรมการแต่งงาน", "เป็นการถือศีลอดในเดือนรอมฎอน", "เป็นการเดินทางไปประกอบพิธีฮัจญ์", "เป็นการปฏิญาณตนว่าไม่มีพระเจ้าอื่นใด"], "หลักปฏิบัติ 5 ประการได้แก่ การปฏิญาณตน ละหมาด ถือศีลอด จ่ายซะกาต และประกอบพิธีฮัจญ์ ซะกาตคือการจ่ายทรัพย์ส่วนหนึ่งตามที่กำหนดให้ผู้มีสิทธิ์"],
["คำสอน “รักเพื่อนบ้านเหมือนรักตนเอง” ที่บาทหลวงกล่าวถึง เป็นสาระสำคัญของคำสอนใดในศาสนาคริสต์", ["บัญญัติแห่งความรัก", "อริยสัจ 4", "หลักไตรสิกขา", "หลักศรัทธา 6 ประการ", "หลักปรมาตมัน"], "พระเยซูสอนบัญญัติแห่งความรัก คือรักพระเจ้าและรักเพื่อนมนุษย์เหมือนรักตนเอง ตัวเลือกอื่นเป็นคำสอนของศาสนาอื่น"],
["การจัดอาหารฮาลาลแยกให้ชัดเจนและเว้นเวลาให้เพื่อนละหมาด สะท้อนค่านิยมใดในการอยู่ร่วมกันในสังคมพหุวัฒนธรรม", ["การเคารพความแตกต่างทางความเชื่อและวิถีปฏิบัติของผู้อื่น", "การทำให้ทุกคนปฏิบัติตามศาสนาเดียวกัน", "การแยกพื้นที่อยู่อาศัยตามศาสนา", "การไม่ยุ่งเกี่ยวกับผู้นับถือศาสนาอื่น", "การให้เสียงข้างมากกำหนดวิถีชีวิตของทุกคน"], "การปรับการทำงานให้เพื่อนต่างศาสนาปฏิบัติตามความเชื่อได้ คือการเคารพความหลากหลาย ไม่ใช่การกลืนให้เหมือนกันหรือแยกกันอยู่"],
["ผู้ที่ยินดีอย่างจริงใจเมื่อเห็นเพื่อนบ้านได้รับเงินช่วยเหลือมากกว่าตน แสดงหลักธรรมข้อใด", ["มุทิตา", "กรุณา", "อุเบกขา", "ทาน", "ปิยวาจา"], "มุทิตาคือความยินดีเมื่อผู้อื่นได้ดี ไม่อิจฉาริษยา"]
]
},
english: {
cat: ["ข้อเท็จจริงกับความคิดเห็น", "Fact or opinion"],
h: "One year on, plastic bag charge cuts use by more than half",
body: [
"A year ago, the country's three largest supermarket chains began charging customers 2 baht for every single-use plastic bag. According to figures released this week by the Ministry of Environment, the number of bags handed out by these chains has fallen by 58 percent, from roughly 1.2 billion to about 500 million.",
"At first, the charge was unpopular. Some shoppers complained that it was unfair to make customers pay when supermarkets themselves use large amounts of plastic packaging. Others said they simply forgot to bring their own bags. Within a few months, however, reusable cloth bags had become a common sight, and several chains reported selling out of their own branded bags.",
"Environmental groups have welcomed the results, but they warn that the job is far from finished. Plastic packaging on fruit, vegetables and ready meals has not been reduced, and smaller shops and markets are not covered by the scheme. “Bags were the easiest target,” said Kanya Thongdee of the Clean Seas Network. “I believe the real test is whether companies are willing to rethink packaging.”",
"The ministry says the money raised from the charge, about 1 billion baht so far, has been donated to beach clean-up and recycling projects. Officials are now discussing whether to extend the charge to convenience stores, which hand out an estimated 9 billion bags a year."
],
steps: [
["แยกข้อเท็จจริง", "ข้อเท็จจริงพิสูจน์ได้ เช่น ตัวเลขลดลงร้อยละ 58 เงิน 1 พันล้านบาท", "Spot the facts", "Facts can be checked: a 58 percent fall, about 1 billion baht raised."],
["หาคำบอกความคิดเห็น", "I believe, should, unfair, easiest target เป็นการแสดงความเห็นหรือการประเมิน", "Find opinion words", "I believe, should, unfair and easiest target signal views or judgements."],
["อ่านทั้งสองฝั่ง", "บทความมีทั้งผลดีของมาตรการและข้อจำกัดที่ยังเหลือ", "Read both sides", "The article gives the success and the remaining limits."]
],
q: "Which of the following is an OPINION rather than a fact?",
o: ["The number of bags handed out fell by 58 percent.", "The charge is 2 baht for every single-use bag.", "Bags were the easiest target.", "About 1 billion baht has been raised so far.", "Convenience stores hand out an estimated 9 billion bags a year."],
a: 2,
ex: ["“Bags were the easiest target” เป็นการประเมินของผู้พูด พิสูจน์ไม่ได้ว่าจริงหรือเท็จ ส่วนข้ออื่นเป็นตัวเลขหรือข้อมูลที่ตรวจสอบได้", "“Bags were the easiest target” is the speaker's judgement and cannot be proved. The others are figures that can be checked."],
more: [
["How did some shoppers react to the charge at first?", ["They complained that it was unfair", "They bought more plastic bags", "They stopped shopping at supermarkets forever", "They asked for a higher charge", "They welcomed it immediately"], "Paragraph 2 says some shoppers complained it was unfair to make customers pay."],
["The phrase “far from finished” in paragraph 3 suggests that", ["much more work is still needed", "the problem has been solved", "the scheme will end soon", "the groups are disappointed with the results", "the supermarkets will close"], "Packaging and smaller shops are still not covered, so the task is not complete."],
["What has happened to the money raised from the charge?", ["It has been donated to beach clean-up and recycling projects", "It was kept by the supermarkets as profit", "It was used to build new supermarkets", "It was returned to customers", "It has not been spent yet"], "The ministry says it has been donated to clean-up and recycling projects."],
["According to the figures, roughly how many bags did the three chains hand out after the charge?", ["About 500 million", "About 1.2 billion", "About 9 billion", "About 58 million", "About 2 billion"], "The number fell from about 1.2 billion to about 500 million."],
["What will most likely be discussed next by officials?", ["Extending the charge to convenience stores", "Ending the charge in supermarkets", "Banning cloth bags", "Raising the price of fruit", "Closing smaller markets"], "The final paragraph says officials are discussing extending the charge to convenience stores."]
]
}
};

window.STN_EXAM[5] = {
social: {
cat: "เศรษฐศาสตร์",
h: "ภัยแล้งในประเทศผู้ผลิต บาทอ่อนซ้ำเติม ร้านกาแฟทยอยขึ้นราคาและลดขนาดแก้ว",
body: [
"ร้านกาแฟหลายแห่งทั่วประเทศทยอยปรับราคากาแฟแก้วละ 5–10 บาท หลังราคาเมล็ดกาแฟในตลาดโลกพุ่งสูงขึ้นกว่าร้อยละ 50 ในรอบหนึ่งปี เนื่องจากภัยแล้งรุนแรงในประเทศผู้ผลิตรายใหญ่ทำให้ผลผลิตลดลง ขณะเดียวกัน ค่าเงินบาทที่อ่อนค่าลงทำให้ผู้นำเข้าต้องจ่ายเงินบาทมากขึ้นเพื่อซื้อเมล็ดกาแฟในราคาดอลลาร์สหรัฐเท่าเดิม",
"เจ้าของร้านกาแฟรายหนึ่งกล่าวว่า ต้นทุนวัตถุดิบเพิ่มขึ้นจนกำไรแทบไม่เหลือ แต่ไม่อยากขึ้นราคามากเพราะกลัวเสียลูกค้า จึงเลือกลดขนาดแก้วจาก 16 ออนซ์ เป็น 14 ออนซ์ ในราคาเดิม ขณะที่บางร้านหันไปใช้เมล็ดกาแฟที่ปลูกในภาคเหนือของไทยมากขึ้น",
"ผู้บริโภคบางส่วนบอกว่าจะลดการซื้อกาแฟเหลือวันละแก้ว และหันไปดื่มชาหรือเครื่องดื่มอื่นแทน แต่กลุ่มคนทำงานจำนวนมากยังซื้อเท่าเดิม เพราะถือว่ากาแฟเป็นสิ่งจำเป็นในชีวิตประจำวัน",
"นักวิเคราะห์ระบุว่า ภาวะที่ต้นทุนการผลิตสูงขึ้นแล้วส่งผ่านไปยังราคาสินค้า ทำให้ระดับราคาโดยทั่วไปสูงขึ้นได้ หากเกิดกับสินค้าหลายชนิดพร้อมกัน ธนาคารแห่งประเทศไทยจะติดตามอัตราเงินเฟ้ออย่างใกล้ชิด และหากเงินเฟ้อสูงเกินกรอบเป้าหมายต่อเนื่อง คณะกรรมการนโยบายการเงินอาจพิจารณาปรับขึ้นอัตราดอกเบี้ยนโยบาย"
],
steps: [
["จับประเด็นข่าว", "ต้นทุนสูงขึ้นจากสองทาง: ภัยแล้ง (ผลผลิตโลกลด) และบาทอ่อน (นำเข้าแพงขึ้น) ร้านค้าส่งต่อด้วยการขึ้นราคาหรือลดขนาด"],
["โยงเข้ากับแนวคิด", "เงินเฟ้อจากต้นทุนผลักดัน · อัตราแลกเปลี่ยนกับการนำเข้า · สินค้าทดแทน · นโยบายการเงินของ ธปท."],
["ระวังกับดักข้อสอบ", "บาทอ่อน = สินค้านำเข้าแพงขึ้น แต่ผู้ส่งออกได้ประโยชน์ · การขึ้นดอกเบี้ยนโยบายเป็นนโยบายการเงิน ไม่ใช่นโยบายการคลัง"]
],
q: "ข่าวนี้แสดงลักษณะของภาวะเงินเฟ้อประเภทใดชัดเจนที่สุด",
o: ["เงินเฟ้อจากอุปสงค์ฉุด เพราะคนอยากดื่มกาแฟมากขึ้น", "เงินเฟ้อจากต้นทุนผลักดัน เพราะต้นทุนวัตถุดิบและการนำเข้าสูงขึ้น", "ภาวะเงินฝืด เพราะราคาสินค้าลดลง", "ภาวะเศรษฐกิจรุ่งเรือง เพราะร้านกาแฟเปิดใหม่มาก", "ภาวะเงินเฟ้อจากการที่รัฐพิมพ์เงินเพิ่ม"],
a: 1,
ex: "ราคาสูงขึ้นเพราะต้นทุนเมล็ดกาแฟและค่าเงินบาทที่อ่อนลง ผู้ผลิตจึงส่งผ่านต้นทุนไปที่ราคา นี่คือเงินเฟ้อจากต้นทุนผลักดัน ข่าวไม่ได้บอกว่าความต้องการซื้อเพิ่มขึ้น จึงไม่ใช่อุปสงค์ฉุด",
more: [
["เมื่อค่าเงินบาทอ่อนค่าลงเมื่อเทียบกับดอลลาร์สหรัฐ ผลข้อใดถูกต้อง", ["ผู้นำเข้าต้องจ่ายเงินบาทมากขึ้น แต่ผู้ส่งออกได้รับเงินบาทมากขึ้นเมื่อแลกรายได้ดอลลาร์กลับมา", "สินค้านำเข้าทุกชนิดจะถูกลง", "ผู้ส่งออกเสียประโยชน์มากที่สุด", "นักท่องเที่ยวต่างชาติจะมาเที่ยวไทยน้อยลงเพราะแพงขึ้น", "ค่าเงินบาทไม่มีผลต่อราคาสินค้านำเข้า"], "บาทอ่อนทำให้หนึ่งดอลลาร์แลกได้เงินบาทมากขึ้น ผู้นำเข้าจึงจ่ายแพงขึ้น ส่วนผู้ส่งออกและธุรกิจท่องเที่ยวได้ประโยชน์"],
["การลดขนาดแก้วจาก 16 เป็น 14 ออนซ์ในราคาเดิม มีผลต่อผู้บริโภคอย่างไร", ["ราคาต่อหน่วยสูงขึ้น แม้ราคาที่ติดไว้จะไม่เปลี่ยน", "ผู้บริโภคได้ของถูกลง", "ร้านขาดทุนมากขึ้น", "ไม่มีผลใด ๆ เพราะราคาเท่าเดิม", "อุปทานของกาแฟเพิ่มขึ้น"], "จ่ายเท่าเดิมแต่ได้ปริมาณน้อยลง ราคาต่อออนซ์จึงสูงขึ้นประมาณร้อยละ 14 เป็นการขึ้นราคาแบบแฝง"],
["หากเงินเฟ้อสูงต่อเนื่อง และคณะกรรมการนโยบายการเงินปรับขึ้นอัตราดอกเบี้ยนโยบาย ผลที่คาดหวังคือข้อใด", ["การกู้ยืมและการใช้จ่ายชะลอลง ช่วยลดแรงกดดันด้านราคา", "ประชาชนกู้เงินง่ายขึ้นและใช้จ่ายมากขึ้น", "รัฐบาลเก็บภาษีได้มากขึ้นทันที", "ราคากาแฟโลกลดลงทันที", "ค่าเงินบาทอ่อนค่าลงมาก"], "ดอกเบี้ยสูงขึ้นทำให้ต้นทุนการกู้สูงขึ้น การบริโภคและการลงทุนชะลอ ความต้องการซื้อโดยรวมลดลง จึงช่วยคุมเงินเฟ้อ"],
["การปรับอัตราดอกเบี้ยนโยบายโดยธนาคารแห่งประเทศไทย จัดเป็นนโยบายประเภทใด", ["นโยบายการเงิน", "นโยบายการคลัง", "นโยบายการค้าระหว่างประเทศ", "นโยบายประกันราคาสินค้าเกษตร", "นโยบายการต่างประเทศ"], "นโยบายการเงินดูแลปริมาณเงินและอัตราดอกเบี้ย โดยธนาคารกลาง ส่วนนโยบายการคลังเกี่ยวกับภาษีและงบประมาณของรัฐบาล"],
["การที่ร้านหันมาใช้เมล็ดกาแฟจากภาคเหนือของไทยมากขึ้น เป็นการตัดสินใจทางเศรษฐกิจแบบใด", ["เลือกใช้ปัจจัยการผลิตที่ต้นทุนต่ำกว่าเพื่อลดผลกระทบจากราคานำเข้า", "เพิ่มอุปสงค์ของเมล็ดกาแฟนำเข้า", "ลดคุณภาพสินค้าโดยไม่มีเหตุผล", "ผูกขาดตลาดกาแฟในประเทศ", "ปฏิเสธกลไกราคา"], "เมื่อของนำเข้าแพงขึ้น ผู้ผลิตจะหาปัจจัยการผลิตทดแทนที่ราคาถูกกว่า ซึ่งเป็นการตอบสนองต่อกลไกราคา"]
]
},
english: {
cat: ["การอ้างอิงคำ", "Reference words"],
h: "City library extends opening hours after student petition",
body: [
"The Central City Library will stay open until 10 p.m. on weekdays from next month, three hours later than at present. The decision follows a petition signed by more than 3,000 students, who said they had nowhere quiet to study in the evening. Many of them live in small flats shared with several family members, where it is difficult to concentrate.",
"To support the longer hours, the library will add 120 new desks, install faster free Wi-Fi and open a “silent floor” where talking and phone calls are not allowed. It will also hire four additional staff members, paid for by a grant from a local technology company.",
"Not everyone in the neighbourhood is pleased. A few residents living opposite the library worry that the change will bring more noise and traffic late at night. They point out that the streets around the building are narrow and poorly lit. In response, the library has promised to install brighter lights near its entrance and to remind visitors to leave quietly.",
"Library director Suda Kaewmanee said the trial would run for six months. “If it is well used, we will keep it,” she said. “If it is not, we will listen to what people tell us and try something different.”"
],
steps: [
["ตามหาคำแทน", "it, they, them, this มักอ้างถึงคำนามที่อยู่ก่อนหน้า ลองแทนค่ากลับดูว่าตรงกันไหม", "Track the pronoun", "it, they, them and this usually point back to an earlier noun; substitute it back to check."],
["ดูเอกพจน์และพหูพจน์", "they ต้องอ้างถึงคำนามพหูพจน์ ส่วน it อ้างถึงสิ่งเดียว", "Match singular and plural", "they must refer to a plural noun; it refers to one thing."],
["อ่านทั้งประโยค", "อย่าเลือกคำนามที่อยู่ใกล้ที่สุดโดยอัตโนมัติ ต้องดูความหมายด้วย", "Read the whole sentence", "Do not just pick the nearest noun; check the meaning too."]
],
q: "In paragraph 3, the word “They” in “They point out that the streets…” refers to",
o: ["the residents living opposite the library", "the students who signed the petition", "the new staff members", "the narrow streets", "the library directors"],
a: 0,
ex: ["ประโยคก่อนหน้าพูดถึง a few residents living opposite the library ที่กังวลเรื่องเสียงและการจราจร They จึงอ้างถึงผู้อยู่อาศัยกลุ่มนี้", "The previous sentence mentions residents living opposite the library who worry about noise, so They refers to them."],
more: [
["Why did the students sign the petition?", ["They had nowhere quiet to study in the evening", "They wanted the library to close earlier", "They wanted more books in English", "They wanted to work at the library", "They disliked the library's Wi-Fi"], "Students said they had nowhere quiet to study in the evening, often because their flats are crowded."],
["How will the four additional staff members be paid for?", ["By a grant from a local technology company", "By the students' parents", "By raising entrance fees", "By cutting the number of desks", "By the residents opposite the library"], "Paragraph 2 says the new staff are paid for by a grant from a local technology company."],
["The word “it” in “If it is well used, we will keep it” refers to", ["the six-month trial of longer opening hours", "the library building", "the petition", "the silent floor only", "the technology company"], "The director is talking about the trial running for six months."],
["What has the library done in response to the residents' concerns?", ["Promised brighter lights and reminders to leave quietly", "Cancelled the longer opening hours", "Moved to a new building", "Banned students from the silent floor", "Closed the entrance at 7 p.m."], "The library promised brighter lights near the entrance and reminders to visitors."],
["Which word best describes the library director's attitude?", ["flexible", "stubborn", "indifferent", "angry", "pessimistic"], "She says the library will keep what works and try something different if needed."]
]
}
};

window.STN_EXAM[6] = {
social: {
cat: "ภูมิศาสตร์",
h: "กรมอุตุฯ เตือนพายุโซนร้อนเข้า ชุมชนริมน้ำเร่งวางกระสอบทรายรับมือ",
body: [
"กรมอุตุนิยมวิทยาออกประกาศเตือนว่า พายุดีเปรสชันในทะเลจีนใต้ได้ทวีกำลังแรงขึ้นเป็นพายุโซนร้อน ความเร็วลมสูงสุดใกล้ศูนย์กลางประมาณ 75 กิโลเมตรต่อชั่วโมง และคาดว่าจะเคลื่อนขึ้นฝั่งประเทศเวียดนามภายใน 2 วัน ก่อนอ่อนกำลังลงและส่งผลให้ภาคตะวันออกเฉียงเหนือและภาคเหนือของไทยมีฝนตกหนักถึงหนักมาก",
"ชุมชนริมแม่น้ำหลายแห่งเร่งวางกระสอบทรายตามแนวตลิ่ง ขนย้ายสิ่งของขึ้นที่สูง และตรวจสอบเส้นทางอพยพ องค์การบริหารส่วนตำบลจัดเตรียมเรือท้องแบน เครื่องสูบน้ำ และจุดพักพิงชั่วคราวในโรงเรียนที่ตั้งอยู่บนเนิน พร้อมขอให้ประชาชนติดตามประกาศอย่างใกล้ชิด",
"ผู้เชี่ยวชาญอธิบายว่า ไทยได้รับอิทธิพลจากพายุหมุนเขตร้อนบ่อยในช่วงปลายฤดูฝน ราวเดือนสิงหาคมถึงตุลาคม และเมื่อพายุอ่อนกำลังลงแล้วเคลื่อนผ่านมาพร้อมกับร่องมรสุม ฝนจะตกสะสมต่อเนื่องหลายวัน ปัญหาที่น่ากังวลจึงมักไม่ใช่ลมแรง แต่เป็นน้ำป่าไหลหลากและน้ำท่วมฉับพลันในพื้นที่ลาดชันใกล้ภูเขา",
"นักวิชาการด้านภัยพิบัติชี้ว่า การเตรียมพร้อมก่อนเกิดภัยช่วยลดความสูญเสียได้มากกว่าการแก้ไขภายหลัง และเสนอให้ชุมชนจัดทำแผนรับมือภัยพิบัติของตนเอง ฝึกซ้อมการอพยพปีละครั้ง และฟื้นฟูป่าต้นน้ำเพื่อชะลอการไหลของน้ำในระยะยาว"
],
steps: [
["จับประเด็นข่าว", "มีการเตือนภัยล่วงหน้า และชุมชนเตรียมพร้อมก่อนพายุมาถึง"],
["โยงเข้ากับแนวคิด", "การจัดระดับพายุหมุนเขตร้อนตามความเร็วลม · วงจรการจัดการภัยพิบัติ (ป้องกันและลดผลกระทบ → เตรียมพร้อม → ตอบสนองเมื่อเกิดภัย → ฟื้นฟู) · ภัยน้ำป่าในพื้นที่ลาดชัน"],
["ระวังกับดักข้อสอบ", "ดีเปรสชัน < 63 กม./ชม. · พายุโซนร้อน 63–117 กม./ชม. · ไต้ฝุ่น ตั้งแต่ 118 กม./ชม. ขึ้นไป · การวางกระสอบทรายก่อนน้ำมาคือการเตรียมพร้อม ไม่ใช่การฟื้นฟู"]
],
q: "การวางกระสอบทราย ขนของขึ้นที่สูง และเตรียมจุดพักพิงก่อนพายุมาถึง จัดอยู่ในขั้นใดของวงจรการจัดการภัยพิบัติ",
o: ["การฟื้นฟูหลังเกิดภัย", "การเตรียมความพร้อม", "การตอบสนองขณะเกิดภัย", "การประเมินความเสียหาย", "การบูรณะสิ่งก่อสร้าง"],
a: 1,
ex: "กิจกรรมทั้งหมดเกิดขึ้นก่อนภัยมาถึง เพื่อให้พร้อมรับมือและลดความสูญเสีย จึงเป็นขั้นการเตรียมความพร้อม ส่วนการตอบสนองคือการช่วยเหลือขณะเกิดภัย และการฟื้นฟูคือหลังภัยผ่านไป",
more: [
["พายุที่มีความเร็วลมสูงสุดใกล้ศูนย์กลางประมาณ 75 กิโลเมตรต่อชั่วโมง จัดอยู่ในระดับใด", ["พายุโซนร้อน", "พายุดีเปรสชัน", "พายุไต้ฝุ่น", "พายุฤดูร้อน", "พายุทอร์นาโด"], "ความเร็วลม 63–117 กม./ชม. จัดเป็นพายุโซนร้อน ต่ำกว่า 63 เป็นดีเปรสชัน และตั้งแต่ 118 ขึ้นไปเป็นไต้ฝุ่น"],
["เหตุใดผู้เชี่ยวชาญจึงกังวลเรื่องน้ำป่าไหลหลากมากกว่าลมแรงเมื่อพายุเข้าสู่ประเทศไทย", ["พายุมักอ่อนกำลังลงก่อนถึงไทย แต่ยังทำให้ฝนตกสะสมหลายวัน น้ำจึงไหลบ่าจากพื้นที่ลาดชัน", "ประเทศไทยไม่มีลมพัดเลยในฤดูฝน", "น้ำป่าเกิดจากแผ่นดินไหวที่มากับพายุ", "พายุทุกลูกทวีกำลังแรงขึ้นเมื่อขึ้นบก", "น้ำป่าเกิดเฉพาะในพื้นที่ราบชายฝั่ง"], "พายุอ่อนกำลังเมื่อผ่านแผ่นดินก่อนเข้าไทย ลมจึงไม่แรงมาก แต่ฝนสะสมต่อเนื่องทำให้น้ำไหลลงจากที่สูงอย่างรวดเร็ว"],
["การฟื้นฟูป่าต้นน้ำตามข้อเสนอของนักวิชาการ ช่วยลดภัยน้ำท่วมได้อย่างไร", ["ต้นไม้และดินที่ดีช่วยดูดซับน้ำและชะลอการไหลบ่าของน้ำฝน", "ป่าทำให้ฝนไม่ตกในพื้นที่", "ป่าดูดน้ำทั้งหมดจนแม่น้ำแห้ง", "ป่าช่วยให้พายุเปลี่ยนทิศทาง", "ป่าไม่มีความเกี่ยวข้องกับน้ำท่วม"], "รากไม้และชั้นอินทรียวัตถุช่วยให้น้ำซึมลงดินได้มาก น้ำที่ไหลบ่าผิวดินจึงลดลงและช้าลง"],
["หน่วยงานใดมีหน้าที่หลักในการพยากรณ์อากาศและออกประกาศเตือนพายุของประเทศไทย", ["กรมอุตุนิยมวิทยา", "กรมทรัพยากรธรณี", "กรมควบคุมโรค", "กรมศิลปากร", "กรมสรรพากร"], "กรมอุตุนิยมวิทยาเป็นหน่วยงานหลักด้านการพยากรณ์และเตือนภัยสภาพอากาศ"],
["ข้อใดเป็นการเตรียมความพร้อมระยะยาวที่ดีที่สุดของชุมชนตามข่าว", ["จัดทำแผนรับมือภัยพิบัติของชุมชนและฝึกซ้อมการอพยพเป็นประจำ", "รอให้หน่วยงานรัฐมาช่วยเมื่อน้ำท่วมแล้ว", "สร้างบ้านชิดตลิ่งให้มากขึ้น", "ตัดต้นไม้บนภูเขาเพื่อให้น้ำไหลเร็วขึ้น", "ไม่ติดตามข่าวพยากรณ์อากาศ"], "แผนของชุมชนและการซ้อมอพยพช่วยให้ทุกคนรู้บทบาทและเส้นทางหนีภัยก่อนเกิดเหตุจริง"]
]
},
english: {
cat: ["การอนุมาน", "Inference"],
h: "School swaps phones for books in daily quiet reading time",
body: [
"Since the start of term, students at Ban Suan Secondary School have spent the first fifteen minutes after lunch in complete silence, reading a book of their choice. Phones must stay switched off in their bags, and teachers read alongside the students rather than marking work.",
"The idea came from the school's head of English, who noticed that many students struggled to read longer texts in exams. “They can scroll for hours, but a two-page article feels like a mountain,” she said. Students may read novels, comics, biographies or magazines, as long as the material is printed and not on a screen.",
"Reactions have been mixed. Some students admit they were sceptical at first. “I thought it would be boring, and I missed chatting with my friends,” said fifteen-year-old Krit. “Now I've finished three books, which is three more than last year.” Others still find the silence uncomfortable and say the time would be better used for revision.",
"Teachers have noticed that afternoon classes now begin more calmly, and the school library has lent out twice as many books as it did during the same period last year. The school plans to survey students at the end of term before deciding whether to make the reading time permanent."
],
steps: [
["อนุมานคืออะไร", "ข้อสรุปที่ไม่ได้เขียนตรง ๆ แต่ต้องมีหลักฐานในเนื้อเรื่องรองรับ", "What is an inference?", "A conclusion that is not stated directly but is supported by evidence in the text."],
["หาหลักฐาน", "เช่น ครูสังเกตว่าคาบบ่ายสงบขึ้น ห้องสมุดให้ยืมหนังสือเพิ่มขึ้นสองเท่า", "Find the evidence", "For example: calmer afternoon classes and twice as many library loans."],
["ตัดตัวเลือกที่เกินข้อมูล", "ข้อที่ใช้ all, every, never หรือขัดกับเนื้อเรื่องควรตัดทิ้ง", "Remove options that go too far", "Cut options with all, every or never, or those that contradict the text."]
],
q: "Which statement can be inferred from the passage?",
o: ["All students now enjoy the quiet reading time", "Phones are banned everywhere in the school", "The reading time may have encouraged students to borrow more books", "Teachers use the time to mark homework", "The school has already made the reading time permanent"],
a: 2,
ex: ["ห้องสมุดให้ยืมหนังสือเพิ่มขึ้นสองเท่า จึงอนุมานได้ว่ากิจกรรมนี้อาจกระตุ้นให้นักเรียนยืมหนังสือมากขึ้น ข้อ A ขัดกับที่บางคนยังไม่ชอบ ข้อ D ขัดกับที่ครูอ่านหนังสือไปพร้อมนักเรียน", "The library lent twice as many books, so the activity may have encouraged borrowing. A contradicts students who still dislike it; D contradicts teachers reading alongside."],
more: [
["The word “sceptical” in paragraph 3 is closest in meaning to", ["doubtful", "excited", "angry", "tired", "confident"], "Krit thought it would be boring, so he doubted the idea at first."],
["What does the head of English mean by “a two-page article feels like a mountain”?", ["Students find reading longer texts very difficult", "Articles are printed on large paper", "Students prefer climbing to reading", "Exam papers are too heavy", "Mountains are a common exam topic"], "It is a figurative way of saying longer reading feels hard to students used to scrolling."],
["Which of the following can students NOT read during quiet reading time?", ["An e-book on a tablet", "A printed comic", "A biography", "A printed magazine", "A novel"], "Material must be printed and not on a screen."],
["Why does Krit say he has read “three more than last year”?", ["He read no books last year", "He read three books last year", "His teacher asked him to count", "He wants to win a prize", "He reads only comics"], "Finishing three books is three more than last year, so he read none the year before."],
["What will the school do before deciding the future of the reading time?", ["Survey students at the end of term", "Ask parents to vote", "Close the library", "Ban all comics", "Double the reading time immediately"], "The last sentence says the school plans to survey students at the end of term."]
]
}
};

window.STN_EXAM[7] = {
social: {
cat: "หน้าที่พลเมือง",
h: "นักเรียนวัย 16 สั่งซื้อโทรศัพท์ผ่อนออนไลน์โดยพ่อแม่ไม่รู้ ร้านค้ายืนยันสัญญาสมบูรณ์",
body: [
"ครอบครัวหนึ่งร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองผู้บริโภค หลังลูกชายวัย 16 ปีทำสัญญาผ่อนชำระโทรศัพท์มือถือราคา 38,000 บาทผ่านแอปพลิเคชันร้านค้าออนไลน์ โดยกรอกข้อมูลบัตรประชาชนของตนเองและกดยอมรับเงื่อนไข พ่อแม่ทราบเรื่องเมื่อได้รับใบแจ้งหนี้งวดแรก และต้องการบอกล้างสัญญา",
"ร้านค้ายืนยันว่าสัญญาสมบูรณ์เพราะผู้ซื้อกดยอมรับเงื่อนไขเอง แต่นักกฎหมายอธิบายว่า ตามประมวลกฎหมายแพ่งและพาณิชย์ บุคคลบรรลุนิติภาวะเมื่ออายุครบ 20 ปีบริบูรณ์ หรือเมื่อสมรสตามกฎหมาย ผู้เยาว์ที่จะทำนิติกรรมต้องได้รับความยินยอมจากผู้แทนโดยชอบธรรมก่อน หากไม่ได้รับความยินยอม นิติกรรมนั้นเป็นโมฆียะ คือมีผลไปก่อนจนกว่าจะถูกบอกล้าง",
"อย่างไรก็ตาม กฎหมายยกเว้นให้ผู้เยาว์ทำนิติกรรมบางอย่างได้เองโดยลำพัง เช่น นิติกรรมที่ทำให้ได้สิทธิประโยชน์โดยไม่มีภาระ หรือนิติกรรมที่สมแก่ฐานานุรูปและจำเป็นในการดำรงชีพตามสมควร เช่น ซื้ออาหารกลางวันหรือหนังสือเรียน นักกฎหมายเห็นว่าโทรศัพท์ราคาสูงพร้อมภาระผ่อนชำระหลายเดือน ไม่น่าจะเข้าข้อยกเว้นนี้",
"ข่าวนี้ยังทำให้เกิดคำถามเรื่องการคุ้มครองข้อมูลส่วนบุคคล เพราะแอปพลิเคชันเก็บข้อมูลบัตรประชาชนและข้อมูลการติดต่อของผู้เยาว์ไว้ นักวิชาการแนะนำให้ผู้ปกครองพูดคุยกับลูกเรื่องการทำธุรกรรมออนไลน์ และเรียกร้องให้แพลตฟอร์มตรวจสอบอายุผู้ใช้อย่างจริงจังก่อนอนุมัติสินเชื่อ"
],
steps: [
["จับประเด็นข่าว", "ผู้เยาว์ทำสัญญาที่มีภาระผูกพันสูงโดยผู้แทนโดยชอบธรรมไม่ได้ให้ความยินยอม"],
["โยงเข้ากับแนวคิด", "บรรลุนิติภาวะ (20 ปี หรือสมรสตามกฎหมาย) · โมฆียะ (มีผลจนกว่าจะบอกล้าง) ต่างจากโมฆะ (เสียเปล่าตั้งแต่ต้น) · ข้อยกเว้นนิติกรรมที่ผู้เยาว์ทำเองได้ · การคุ้มครองผู้บริโภคและข้อมูลส่วนบุคคล"],
["ระวังกับดักข้อสอบ", "นิติกรรมของผู้เยาว์ที่ไม่ได้รับความยินยอมเป็นโมฆียะ ไม่ใช่โมฆะ และการซื้อของจำเป็นตามฐานานุรูปผู้เยาว์ทำได้เอง"]
],
q: "สัญญาผ่อนโทรศัพท์ที่ผู้เยาว์ทำโดยไม่ได้รับความยินยอมจากผู้แทนโดยชอบธรรม มีผลทางกฎหมายอย่างไร",
o: ["เป็นโมฆะ ไม่มีผลใด ๆ ตั้งแต่ต้น", "เป็นโมฆียะ มีผลไปก่อนจนกว่าจะถูกบอกล้าง", "สมบูรณ์ทุกกรณี เพราะผู้ซื้อกดยอมรับเงื่อนไขเอง", "สมบูรณ์ เพราะผู้เยาว์อายุเกิน 15 ปีแล้ว", "เป็นความผิดทางอาญาของผู้เยาว์"],
a: 1,
ex: "ตามประมวลกฎหมายแพ่งและพาณิชย์ นิติกรรมที่ผู้เยาว์ทำโดยไม่ได้รับความยินยอมเป็นโมฆียะ คือมีผลอยู่จนกว่าผู้มีสิทธิ์ เช่น ผู้แทนโดยชอบธรรม จะบอกล้าง เมื่อบอกล้างแล้วจะถือว่าเป็นโมฆะมาตั้งแต่ต้น",
more: [
["บุคคลจะบรรลุนิติภาวะตามประมวลกฎหมายแพ่งและพาณิชย์เมื่อใด", ["อายุครบ 20 ปีบริบูรณ์ หรือสมรสตามที่กฎหมายกำหนด", "อายุครบ 15 ปีและมีบัตรประชาชน", "อายุครบ 18 ปีและมีสิทธิเลือกตั้ง", "เรียนจบชั้นมัธยมศึกษาตอนปลาย", "มีรายได้เป็นของตนเอง"], "บรรลุนิติภาวะเมื่ออายุครบ 20 ปีบริบูรณ์ หรือเมื่อทำการสมรสตามกฎหมาย ซึ่งต่างจากอายุที่มีสิทธิเลือกตั้ง (18 ปี)"],
["นิติกรรมข้อใดที่ผู้เยาว์ทำได้เองโดยไม่ต้องได้รับความยินยอม", ["ซื้ออาหารกลางวันและหนังสือเรียนที่จำเป็นต่อการดำรงชีพตามสมควร", "ทำสัญญาซื้อรถยนต์แบบผ่อนชำระ", "กู้ยืมเงินจากบริษัทสินเชื่อ", "ขายที่ดินที่ได้รับมรดก", "ค้ำประกันหนี้ของเพื่อน"], "นิติกรรมที่สมแก่ฐานานุรูปและจำเป็นในการดำรงชีพ ผู้เยาว์ทำเองได้ ส่วนข้ออื่นสร้างภาระผูกพันสูง"],
["ผู้เยาว์ได้รับมอบทุนการศึกษาโดยไม่มีเงื่อนไขหรือภาระใด ๆ การรับทุนนี้มีผลอย่างไร", ["ทำได้เองโดยลำพัง เพราะเป็นนิติกรรมที่ได้สิทธิประโยชน์โดยไม่มีภาระ", "เป็นโมฆะเพราะผู้เยาว์ทำนิติกรรมไม่ได้", "ต้องรอให้อายุครบ 20 ปีก่อน", "ต้องได้รับอนุญาตจากศาล", "เป็นโมฆียะเสมอ"], "การรับประโยชน์โดยไม่มีภาระผูกพันเป็นข้อยกเว้นที่ผู้เยาว์ทำได้เอง"],
["ถ้าผู้บริโภคต้องการร้องเรียนว่าถูกเอาเปรียบจากการซื้อสินค้า หน่วยงานใดเกี่ยวข้องโดยตรงที่สุด", ["สำนักงานคณะกรรมการคุ้มครองผู้บริโภค (สคบ.)", "คณะกรรมการการเลือกตั้ง (กกต.)", "สำนักงานการตรวจเงินแผ่นดิน", "กรมอุตุนิยมวิทยา", "ศาลรัฐธรรมนูญ"], "สคบ. มีหน้าที่คุ้มครองสิทธิของผู้บริโภคและรับเรื่องร้องเรียนเกี่ยวกับสินค้าและบริการ"],
["ข้อเรียกร้องให้แพลตฟอร์มตรวจสอบอายุผู้ใช้และดูแลข้อมูลบัตรประชาชนของผู้เยาว์ สอดคล้องกับกฎหมายใดมากที่สุด", ["กฎหมายคุ้มครองข้อมูลส่วนบุคคล", "กฎหมายจราจรทางบก", "กฎหมายภาษีเงินได้", "กฎหมายป่าไม้", "กฎหมายการเลือกตั้ง"], "ข้อมูลบัตรประชาชนและข้อมูลติดต่อเป็นข้อมูลส่วนบุคคล การเก็บและใช้ต้องเป็นไปตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล"]
]
},
english: {
cat: ["ความคิดหลักและรายละเอียด", "Main idea and details"],
h: "AI tutors arrive in classrooms, but teachers say they are not a replacement",
body: [
"Twenty secondary schools across the country have begun a one-year pilot in which students use an artificial intelligence tutor for mathematics homework. The program gives step-by-step hints rather than final answers, and it adjusts the difficulty of each question according to how well a student performed on the previous one.",
"Early results are encouraging. After the first term, students in the pilot schools improved their test scores by an average of 8 percent, compared with 3 percent in a group of similar schools that did not use the tool. Students who had previously failed the most tests showed the largest gains. “It never gets tired of explaining the same thing,” one student said. “I'm not embarrassed to ask it a ‘stupid’ question.”",
"Teachers, however, have raised several concerns. Some students copy the hints without trying to understand them, and the program occasionally makes mistakes when a question is worded unusually. There are also worries about data: the system records every answer a student gives, and parents have asked who can see this information and how long it will be kept.",
"Supporters and critics agree on one point. The tool works best when a teacher checks the data, notices which students are struggling, and talks to them in person. As one head teacher put it, “The software can tell me who is stuck. Only I can find out why.”"
],
steps: [
["หาความคิดหลัก", "ประโยคที่สรุปทั้งบทความ: AI ช่วยได้จริง แต่ต้องใช้คู่กับครู", "Find the main idea", "The idea that sums up the whole text: AI helps, but works best alongside teachers."],
["แยกรายละเอียดสนับสนุน", "ตัวเลขคะแนน ข้อกังวลเรื่องการลอกและข้อมูล เป็นรายละเอียดที่สนับสนุนความคิดหลัก", "Separate supporting details", "Score figures and concerns about copying and data support the main idea."],
["ระวังตัวเลือกที่แคบเกินไป", "ตัวเลือกที่พูดถึงแค่ย่อหน้าเดียวไม่ใช่ใจความของทั้งเรื่อง", "Watch for options that are too narrow", "An option about one paragraph only is not the main idea of the whole text."]
],
q: "Which statement best expresses the main idea of the passage?",
o: ["AI tutors should replace mathematics teachers in all schools", "An AI tutor has shown promising results, but it is most effective when used with teachers' guidance", "AI tutors make too many mistakes to be useful", "Students prefer asking AI questions because teachers are unkind", "Schools should stop collecting any data about students"],
a: 1,
ex: ["บทความเสนอทั้งผลดี (คะแนนดีขึ้น) และข้อจำกัด แล้วสรุปว่าได้ผลดีที่สุดเมื่อครูใช้ข้อมูลช่วยดูแลนักเรียน ข้อ A ขัดกับหัวข่าว ข้อ C และ E สุดโต่ง", "The passage gives benefits and limits, then concludes the tool works best with teachers. A contradicts the headline; C and E are extreme."],
more: [
["How does the AI tutor decide how difficult the next question should be?", ["It looks at how well the student did on the previous question", "The teacher chooses every question", "It always gives the hardest question first", "Students choose their own level", "It picks questions at random"], "It adjusts difficulty according to performance on the previous question."],
["Which group of students improved the most?", ["Students who had previously failed the most tests", "Students who already had the highest scores", "Students in schools without the tool", "Students who never used the hints", "Teachers who used the program"], "Paragraph 2 says students who had previously failed most showed the largest gains."],
["What concern about data do parents have?", ["Who can see their children's answers and how long the records are kept", "The tool is too expensive to download", "The data shows the wrong test scores", "Teachers cannot access any data", "Students delete their own data"], "Parents ask who can see the information and how long it will be kept."],
["The word “pilot” in paragraph 1 is closest in meaning to", ["a small-scale trial before wider use", "a person who flies aircraft", "a permanent national program", "a type of computer", "an exam"], "A pilot program tests something on a small scale first."],
["What does the head teacher mean by “Only I can find out why”?", ["Understanding the reasons behind a student's difficulty needs human contact", "The software cannot record any answers", "Teachers should replace the software", "Students never tell the software the truth", "The head teacher does not trust the data"], "The software shows who is stuck; a teacher talking to the student discovers the cause."]
]
}
};
window.STN_EXAM[8] = {
social: {
cat: "ประวัติศาสตร์",
h: "บทความพิเศษ: 170 ปีสนธิสัญญาเบาว์ริง จุดเปลี่ยนเศรษฐกิจสยาม",
body: [
"ในปี พ.ศ. 2398 สมัยพระบาทสมเด็จพระจอมเกล้าเจ้าอยู่หัว รัชกาลที่ 4 สยามลงนามในสนธิสัญญาทางไมตรีและการพาณิชย์กับสหราชอาณาจักร ซึ่งรู้จักกันในชื่อสนธิสัญญาเบาว์ริง ตามชื่อเซอร์จอห์น เบาว์ริง ผู้แทนของอังกฤษ ในเวลานั้นมหาอำนาจตะวันตกกำลังขยายอิทธิพลในเอเชีย และจีนเพิ่งพ่ายแพ้ในสงครามฝิ่น ชนชั้นนำของสยามจึงตระหนักว่าการปฏิเสธการเจรจาอาจนำไปสู่การใช้กำลัง",
"สาระสำคัญของสนธิสัญญาคือ การยกเลิกระบบการค้าผูกขาดโดยพระคลังสินค้า เปิดให้พ่อค้าต่างชาติค้าขายกับราษฎรได้โดยตรง กำหนดอัตราภาษีขาเข้าไว้ที่ร้อยละ 3 และให้คนในบังคับอังกฤษอยู่ใต้อำนาจศาลกงสุลของอังกฤษ ไม่ต้องขึ้นศาลสยาม หรือที่เรียกว่าสิทธิสภาพนอกอาณาเขต หลังจากนั้นสยามต้องทำสนธิสัญญาลักษณะเดียวกันกับชาติตะวันตกอีกหลายประเทศ",
"ผลทางเศรษฐกิจเกิดขึ้นอย่างรวดเร็ว ข้าวกลายเป็นสินค้าส่งออกหลัก ชาวนาในภาคกลางขยายพื้นที่ปลูกข้าวเพื่อขาย มีการขุดคลองเพื่อการเพาะปลูกและการคมนาคม เศรษฐกิจของสยามเปลี่ยนจากการผลิตเพื่อยังชีพเป็นหลัก ไปสู่การผลิตเพื่อการค้ามากขึ้น ขณะเดียวกัน รัฐสูญเสียรายได้จากการผูกขาดการค้า และต้องหาแหล่งรายได้ใหม่",
"นักประวัติศาสตร์ยังถกเถียงกันว่าสนธิสัญญานี้เป็น “การเสียเปรียบ” หรือ “การปรับตัวอย่างชาญฉลาด” ฝ่ายหนึ่งชี้ว่าสยามเสียอำนาจทางศาลและอำนาจในการกำหนดภาษี อีกฝ่ายเห็นว่าการยอมเปิดประเทศช่วยลดข้ออ้างในการใช้กำลังของมหาอำนาจ และเปิดทางให้เกิดการปฏิรูปในรัชกาลต่อมา ทั้งนี้ สยามใช้เวลาหลายสิบปีในการเจรจาแก้ไขสนธิสัญญาที่ไม่เท่าเทียมเหล่านี้"
],
steps: [
["จับประเด็น", "สยามเปิดการค้าเสรีกับตะวันตกภายใต้แรงกดดันจากลัทธิจักรวรรดินิยม แลกกับการเสียอำนาจบางส่วน"],
["โยงเข้ากับแนวคิด", "สาเหตุ (บริบทจักรวรรดินิยม สงครามฝิ่น) → สาระสำคัญ (เลิกพระคลังสินค้า ภาษีร้อยละ 3 สิทธิสภาพนอกอาณาเขต) → ผลกระทบ (ข้าวเป็นสินค้าออกหลัก เศรษฐกิจเพื่อการค้า)"],
["ระวังกับดักข้อสอบ", "สนธิสัญญาเบาว์ริงเกิดสมัยรัชกาลที่ 4 ไม่ใช่รัชกาลที่ 5 และสิทธิสภาพนอกอาณาเขตคือคนในบังคับต่างชาติไม่ต้องขึ้นศาลสยาม"]
],
q: "ข้อใดเป็นผลกระทบทางเศรษฐกิจที่สำคัญที่สุดของสนธิสัญญาเบาว์ริงต่อสยาม",
o: ["สยามเลิกปลูกข้าวและหันไปทำอุตสาหกรรมหนัก", "เศรษฐกิจเปลี่ยนจากการผลิตเพื่อยังชีพไปสู่การผลิตเพื่อการค้า โดยมีข้าวเป็นสินค้าส่งออกหลัก", "พระคลังสินค้าผูกขาดการค้ามากขึ้นกว่าเดิม", "สยามปิดประเทศไม่ค้าขายกับชาติตะวันตก", "ภาษีขาเข้าเพิ่มขึ้นเป็นร้อยละ 30"],
a: 1,
ex: "การค้าเสรีทำให้ความต้องการข้าวจากต่างประเทศเพิ่มขึ้น ชาวนาขยายพื้นที่ปลูกเพื่อขาย ข้าวจึงเป็นสินค้าออกหลัก และเศรษฐกิจเปลี่ยนไปสู่การผลิตเพื่อการค้า ข้อ ค ตรงข้ามกับความจริง เพราะสนธิสัญญายกเลิกการผูกขาด",
more: [
["สิทธิสภาพนอกอาณาเขตตามสนธิสัญญาเบาว์ริง หมายถึงข้อใด", ["คนในบังคับอังกฤษอยู่ใต้อำนาจศาลกงสุลอังกฤษ ไม่ต้องขึ้นศาลสยาม", "สยามมีสิทธิตั้งศาลในอังกฤษ", "อังกฤษได้ดินแดนของสยามไปปกครอง", "สยามต้องใช้กฎหมายอังกฤษกับคนไทยทุกคน", "พ่อค้าอังกฤษได้รับยกเว้นภาษีทุกชนิด"], "สิทธิสภาพนอกอาณาเขตทำให้สยามไม่มีอำนาจพิจารณาคดีคนในบังคับของชาติที่ได้สิทธินี้ ถือเป็นการเสียอธิปไตยทางศาล"],
["สนธิสัญญาเบาว์ริงทำขึ้นในรัชสมัยใด", ["พระบาทสมเด็จพระจอมเกล้าเจ้าอยู่หัว (รัชกาลที่ 4)", "พระบาทสมเด็จพระพุทธยอดฟ้าจุฬาโลกมหาราช (รัชกาลที่ 1)", "พระบาทสมเด็จพระนั่งเกล้าเจ้าอยู่หัว (รัชกาลที่ 3)", "พระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว (รัชกาลที่ 5)", "พระบาทสมเด็จพระมงกุฎเกล้าเจ้าอยู่หัว (รัชกาลที่ 6)"], "สนธิสัญญาเบาว์ริงลงนามเมื่อ พ.ศ. 2398 (ค.ศ. 1855) ในรัชกาลที่ 4"],
["ปัจจัยภายนอกใดที่ทำให้ชนชั้นนำสยามเลือกเจรจาแทนการปฏิเสธ", ["การที่จีนพ่ายแพ้ในสงครามฝิ่น แสดงให้เห็นอำนาจทางทหารของตะวันตก", "การที่สยามต้องการส่งออกน้ำมัน", "การที่อังกฤษเสนอให้ทุนการศึกษา", "การเกิดสงครามโลกครั้งที่ 1", "การที่ญี่ปุ่นยึดครองสยาม"], "ความพ่ายแพ้ของจีนทำให้เห็นว่ามหาอำนาจพร้อมใช้กำลังบังคับเปิดการค้า สยามจึงเลือกเจรจาเพื่อลดความเสี่ยง"],
["ข้อใดเป็นผลกระทบต่อรายได้ของรัฐสยามหลังทำสนธิสัญญา", ["รัฐสูญเสียรายได้จากการผูกขาดการค้า และต้องหาแหล่งรายได้ใหม่", "รัฐมีรายได้จากพระคลังสินค้าเพิ่มขึ้นเป็นเท่าตัว", "รัฐเลิกเก็บภาษีทุกประเภท", "รัฐได้รับเงินชดเชยจากอังกฤษทุกปี", "รายได้ของรัฐไม่เปลี่ยนแปลงเลย"], "การยกเลิกพระคลังสินค้าและการจำกัดภาษีขาเข้าที่ร้อยละ 3 ทำให้รัฐเสียรายได้เดิม"],
["ย่อหน้าสุดท้ายแสดงลักษณะสำคัญของการศึกษาประวัติศาสตร์ข้อใด", ["เหตุการณ์เดียวกันอาจถูกตีความต่างกันได้ ขึ้นอยู่กับหลักฐานและมุมมองของผู้ศึกษา", "ประวัติศาสตร์มีคำตอบที่ถูกต้องเพียงคำตอบเดียวเสมอ", "นักประวัติศาสตร์ไม่ควรแสดงความเห็น", "เหตุการณ์ในอดีตไม่ส่งผลต่อปัจจุบัน", "ควรเชื่อมุมมองของชาติตะวันตกเท่านั้น"], "การถกเถียงว่าเป็นการเสียเปรียบหรือการปรับตัวอย่างชาญฉลาด แสดงว่าการตีความประวัติศาสตร์มีได้หลายมุมมอง"]
]
},
english: {
cat: ["การอ่านบทความวิทยาศาสตร์", "Reading science texts"],
h: "Why teenagers can't fall asleep early, and why it matters",
body: [
"Parents often complain that teenagers stay up too late and then struggle to get out of bed. Many assume this is simply a bad habit caused by phones and games. Scientists, however, say the problem is partly biological. During puberty, the body's internal clock, known as the circadian rhythm, shifts later by up to two hours. As a result, the brain starts releasing melatonin, the hormone that makes us feel sleepy, later in the evening than it does in children or adults.",
"This shift would not be a serious problem if teenagers could also wake up later. Yet most secondary schools start classes between 7.30 and 8.00 a.m., which means many students sleep only six or seven hours a night. Experts recommend eight to ten hours for people aged 13 to 18. A lack of sleep has been linked to poorer memory, lower concentration, more frequent illness and a higher risk of depression.",
"Screens make the situation worse. The blue light from phones and tablets can delay the release of melatonin even further, and exciting content keeps the brain alert. For this reason, doctors advise teenagers to stop using screens at least an hour before bed and to keep the same sleep schedule at weekends, so that the body clock does not drift.",
"Some schools abroad have tried starting the day later. In several studies, a delay of just 30 to 60 minutes led to longer sleep, better attendance and slightly higher grades. Critics point out that later start times can be difficult for parents' work schedules and school bus services, but supporters argue that the benefits for students' health and learning are worth the inconvenience."
],
steps: [
["หาเหตุทางวิทยาศาสตร์", "นาฬิกาชีวภาพเลื่อนช้าลงในวัยรุ่น เมลาโทนินหลั่งช้า จึงง่วงช้า", "Find the scientific cause", "The body clock shifts later in puberty; melatonin is released later, so sleepiness comes later."],
["ไล่ผลกระทบ", "เข้าเรียนเช้า + ง่วงช้า = นอนน้อย → ความจำ สมาธิ สุขภาพแย่ลง", "Trace the effects", "Early classes + late sleepiness = short sleep → worse memory, focus and health."],
["ดูข้อโต้แย้งสองฝั่ง", "ย่อหน้าสุดท้ายมีทั้งผลดีของการเลื่อนเวลาเข้าเรียน และข้อเสียต่อผู้ปกครองกับรถรับส่ง", "Note both sides", "The last paragraph gives benefits of later starts and problems for parents and buses."]
],
q: "According to the passage, why do teenagers often feel sleepy later at night than children?",
o: ["They drink more coffee than children", "Their internal body clock shifts later during puberty, delaying the release of melatonin", "They have more homework than children", "Their schools start later in the morning", "They do not produce melatonin at all"],
a: 1,
ex: ["ย่อหน้าแรกอธิบายว่านาฬิกาชีวภาพของวัยรุ่นเลื่อนช้าลงถึงสองชั่วโมง ร่างกายจึงหลั่งเมลาโทนินช้ากว่าเด็กและผู้ใหญ่ ข้อ E ผิดเพราะยังหลั่ง เพียงแต่หลั่งช้ากว่า", "Paragraph 1 says the teenage body clock shifts later, so melatonin is released later. E is wrong: it is released, just later."],
more: [
["How many hours of sleep do experts recommend for people aged 13 to 18?", ["Eight to ten hours", "Six to seven hours", "Four to five hours", "Exactly twelve hours", "Two hours less than adults"], "Paragraph 2 recommends eight to ten hours."],
["The word “drift” in paragraph 3 most nearly means", ["move gradually away from a regular pattern", "fall asleep suddenly", "become completely fixed", "wake up early", "float on water"], "Keeping the same schedule at weekends stops the body clock from slowly shifting."],
["Which advice is given to reduce the effect of screens?", ["Stop using screens at least an hour before bed", "Use phones only with the brightness turned up", "Watch exciting videos to feel tired", "Sleep with the tablet nearby", "Use screens only on weekdays"], "Doctors advise stopping screen use at least an hour before bed."],
["What were the results of starting school 30 to 60 minutes later in some studies?", ["Longer sleep, better attendance and slightly higher grades", "Lower grades and worse attendance", "No change in sleep at all", "More students arriving late", "Parents changing their jobs"], "The last paragraph lists longer sleep, better attendance and slightly higher grades."],
["Which statement would the writer most likely agree with?", ["Teenagers' late bedtimes are not only a matter of bad habits", "Teenagers should sleep less to study more", "Phones have no effect on sleep", "Schools should start classes at 6 a.m.", "Sleep has no link with mental health"], "The writer says the problem is partly biological, not simply a bad habit."]
]
}
};

window.STN_EXAM[9] = {
social: {
cat: "เศรษฐศาสตร์",
h: "ฤดูยื่นภาษี คนรุ่นใหม่ถาม “ทำไมคนรายได้สูงจ่ายภาษีในอัตราสูงกว่า”",
body: [
"ช่วงต้นปีเป็นฤดูยื่นแบบแสดงรายการภาษีเงินได้บุคคลธรรมดา กรมสรรพากรรายงานว่าปีนี้มีผู้ยื่นแบบผ่านระบบออนไลน์เพิ่มขึ้นมาก โดยเฉพาะคนทำงานอายุต่ำกว่า 30 ปี ซึ่งหลายคนเพิ่งเริ่มเสียภาษีเป็นปีแรก และตั้งคำถามในสื่อสังคมออนไลน์ว่า ทำไมคนที่มีรายได้สูงจึงต้องจ่ายภาษีในอัตราที่สูงกว่า",
"นักเศรษฐศาสตร์อธิบายว่า ภาษีเงินได้บุคคลธรรมดาของไทยใช้อัตราก้าวหน้า แบ่งเงินได้สุทธิเป็นขั้น ขั้นแรก 150,000 บาทได้รับยกเว้นภาษี จากนั้นอัตราจะเพิ่มขึ้นเป็นลำดับตั้งแต่ร้อยละ 5 ไปจนถึงร้อยละ 35 สำหรับส่วนที่เกิน 5 ล้านบาท แนวคิดคือผู้มีความสามารถในการจ่ายมากกว่าควรรับภาระมากกว่า เพื่อลดความเหลื่อมล้ำของรายได้",
"ขณะเดียวกัน ทุกคนไม่ว่ารวยหรือจนต้องจ่ายภาษีมูลค่าเพิ่มในอัตราเดียวกันเมื่อซื้อสินค้าและบริการ ภาษีประเภทนี้เป็นภาษีทางอ้อม เพราะผู้ขายเป็นผู้เก็บแล้วนำส่งรัฐ แต่ภาระตกอยู่กับผู้บริโภค นักวิชาการบางคนชี้ว่าภาษีมูลค่าเพิ่มเป็นภาระต่อคนรายได้น้อยมากกว่าเมื่อคิดเป็นสัดส่วนของรายได้ เพราะคนกลุ่มนี้ใช้รายได้เกือบทั้งหมดไปกับการบริโภค",
"รัฐบาลนำรายได้จากภาษีไปใช้จ่ายด้านการศึกษา สาธารณสุข โครงสร้างพื้นฐาน และสวัสดิการ ในปีที่เศรษฐกิจชะลอตัว รัฐอาจลดภาษีหรือเพิ่มการใช้จ่ายเพื่อกระตุ้นเศรษฐกิจ แม้จะทำให้งบประมาณขาดดุล ส่วนในปีที่เศรษฐกิจร้อนแรงเกินไป รัฐอาจทำในทางกลับกัน"
],
steps: [
["จับประเด็น", "เปรียบเทียบภาษีเงินได้ (อัตราก้าวหน้า ภาษีทางตรง) กับภาษีมูลค่าเพิ่ม (อัตราเดียว ภาษีทางอ้อม) และการใช้ภาษีเป็นเครื่องมือของรัฐ"],
["โยงเข้ากับแนวคิด", "ภาษีทางตรง/ทางอ้อม · อัตราก้าวหน้า/คงที่/ถดถอย · นโยบายการคลังแบบขยายตัวและหดตัว"],
["ระวังกับดักข้อสอบ", "ภาษีทางอ้อมคือภาษีที่ผลักภาระให้ผู้อื่นได้ ไม่ได้แปลว่าจ่ายอ้อม ๆ ผ่านเว็บ และการลดภาษีหรือเพิ่มการใช้จ่ายของรัฐเป็นนโยบายการคลัง ไม่ใช่นโยบายการเงิน"]
],
q: "ข้อใดอธิบายความแตกต่างระหว่างภาษีเงินได้บุคคลธรรมดากับภาษีมูลค่าเพิ่มตามข่าวได้ถูกต้อง",
o: ["ภาษีเงินได้เป็นภาษีทางอ้อม ส่วนภาษีมูลค่าเพิ่มเป็นภาษีทางตรง", "ภาษีเงินได้เป็นภาษีทางตรงที่ใช้อัตราก้าวหน้า ส่วนภาษีมูลค่าเพิ่มเป็นภาษีทางอ้อมที่ใช้อัตราเดียว", "ทั้งสองประเภทใช้อัตราก้าวหน้าเหมือนกัน", "ภาษีมูลค่าเพิ่มเก็บเฉพาะคนรายได้สูง", "ภาษีเงินได้ผลักภาระไปให้ผู้บริโภคได้"],
a: 1,
ex: "ภาษีเงินได้ผู้มีเงินได้จ่ายเองและผลักภาระไม่ได้ จึงเป็นภาษีทางตรง และอัตราเพิ่มตามขั้นเงินได้ ส่วนภาษีมูลค่าเพิ่มผู้ขายเก็บจากผู้บริโภคแล้วนำส่ง จึงเป็นภาษีทางอ้อม และทุกคนจ่ายในอัตราเดียวกัน",
more: [
["นาย ก มีเงินได้สุทธิ 300,000 บาท ถ้าขั้นแรก 150,000 บาทยกเว้นภาษี และส่วน 150,001–300,000 บาทเสียภาษีร้อยละ 5 นาย ก ต้องเสียภาษีเท่าใด", ["7,500 บาท", "15,000 บาท", "3,000 บาท", "30,000 บาท", "0 บาท"], "ส่วนที่เสียภาษีคือ 300,000 − 150,000 = 150,000 บาท คูณร้อยละ 5 ได้ 7,500 บาท อัตราก้าวหน้าคิดเฉพาะส่วนที่อยู่ในแต่ละขั้น"],
["เหตุใดนักวิชาการจึงเห็นว่าภาษีมูลค่าเพิ่มเป็นภาระต่อคนรายได้น้อยมากกว่า เมื่อคิดเป็นสัดส่วนของรายได้", ["คนรายได้น้อยใช้รายได้เกือบทั้งหมดไปกับการบริโภค ภาษีที่จ่ายจึงเป็นสัดส่วนที่สูงของรายได้", "คนรายได้น้อยต้องจ่ายภาษีมูลค่าเพิ่มในอัตราที่สูงกว่า", "คนรายได้สูงได้รับยกเว้นภาษีมูลค่าเพิ่ม", "ภาษีมูลค่าเพิ่มเก็บจากเงินออม", "คนรายได้น้อยไม่ได้ซื้อสินค้าเลย"], "อัตราเท่ากัน แต่คนรายได้น้อยบริโภคเป็นสัดส่วนสูงของรายได้ ภาระภาษีต่อรายได้จึงสูงกว่า ลักษณะนี้เรียกว่ามีผลแบบถดถอย"],
["ในปีที่เศรษฐกิจชะลอตัว รัฐลดภาษีและเพิ่มการลงทุนในโครงสร้างพื้นฐาน เป็นนโยบายแบบใด", ["นโยบายการคลังแบบขยายตัว", "นโยบายการคลังแบบหดตัว", "นโยบายการเงินแบบเข้มงวด", "นโยบายกีดกันทางการค้า", "นโยบายตรึงราคาสินค้า"], "การลดภาษีและเพิ่มรายจ่ายของรัฐเพื่อกระตุ้นการใช้จ่ายรวม คือนโยบายการคลังแบบขยายตัว"],
["หลักการ “ผู้มีความสามารถในการจ่ายมากกว่าควรรับภาระมากกว่า” สนับสนุนเป้าหมายใดของการเก็บภาษี", ["การกระจายรายได้และลดความเหลื่อมล้ำ", "การเพิ่มราคาสินค้า", "การส่งเสริมการผูกขาด", "การลดจำนวนผู้เสียภาษี", "การเพิ่มอัตราดอกเบี้ย"], "ภาษีอัตราก้าวหน้าเก็บจากผู้มีรายได้สูงในสัดส่วนที่มากกว่า แล้วนำไปจัดบริการสาธารณะ จึงช่วยกระจายรายได้"],
["งบประมาณขาดดุลหมายถึงข้อใด", ["รายจ่ายของรัฐบาลสูงกว่ารายได้ในปีงบประมาณนั้น", "รายได้ของรัฐบาลสูงกว่ารายจ่าย", "รัฐบาลไม่มีรายจ่ายเลย", "ประเทศส่งออกมากกว่านำเข้า", "ธนาคารกลางขึ้นอัตราดอกเบี้ย"], "ขาดดุลคือใช้จ่ายมากกว่ารายรับ รัฐต้องกู้เงินมาชดเชยส่วนต่าง"]
]
},
english: {
cat: ["การเรียงลำดับและเหตุผล", "Sequence and reasoning"],
h: "Coral reefs turn white as ocean temperatures hit record highs",
body: [
"Divers in the Andaman Sea have reported that large areas of coral have turned white over the past two months, a sign of a process known as coral bleaching. Marine scientists say sea surface temperatures in the region have stayed more than 1°C above the normal summer maximum for several weeks, the longest period ever recorded.",
"Corals are animals, not plants, but they depend on tiny algae that live inside their tissues. The algae provide the coral with food through photosynthesis and give it its bright colours. When the water becomes too warm for too long, the corals become stressed and expel the algae. Without them, the corals' white skeletons become visible through their transparent tissue.",
"Bleached corals are not dead, but they are starving. If temperatures fall within a few weeks, the algae can return and the corals may recover. If the heat continues, many corals die and are slowly covered by seaweed. Because reefs provide food and shelter for around a quarter of all marine species, their loss affects fish populations, local fishermen and the tourism industry that depends on clear, colourful water.",
"To give the reefs a better chance, authorities have temporarily closed several popular diving sites and asked tour operators to avoid touching or standing on coral. Scientists stress, however, that these local measures can only help in the short term. In the long run, protecting reefs will depend on reducing the greenhouse gas emissions that are warming the world's oceans."
],
steps: [
["ไล่ลำดับกระบวนการ", "น้ำอุ่นนานเกินไป → ปะการังเครียด → ขับสาหร่ายออก → ขาวซีด → ถ้าร้อนต่อ ตาย", "Follow the process", "Warm water for too long → stress → algae expelled → white → if heat continues, death."],
["แยกข้อเท็จจริงทางวิทยาศาสตร์", "ปะการังเป็นสัตว์ ไม่ใช่พืช และฟอกขาวยังไม่ตาย", "Note key science facts", "Corals are animals, not plants, and bleached does not mean dead."],
["แยกการแก้ปัญหาระยะสั้นและระยะยาว", "ปิดจุดดำน้ำช่วยระยะสั้น ลดก๊าซเรือนกระจกคือทางแก้ระยะยาว", "Short-term vs long-term", "Closing sites helps briefly; cutting emissions is the long-term answer."]
],
q: "Which sequence correctly describes coral bleaching according to the passage?",
o: ["Corals die → water warms → algae arrive → corals turn white", "Water stays too warm → corals become stressed → corals expel algae → white skeletons show through", "Algae multiply → corals grow faster → water cools → corals turn white", "Seaweed covers corals → algae leave → water warms → corals recover", "Divers touch corals → corals turn white → water cools"],
a: 1,
ex: ["ย่อหน้าที่ 2 อธิบายลำดับว่าน้ำอุ่นนานเกินไป ปะการังเครียดและขับสาหร่ายออก จึงเห็นโครงสร้างสีขาว", "Paragraph 2 gives the order: water too warm, stress, algae expelled, white skeletons visible."],
more: [
["Why are bleached corals described as “starving”?", ["They have lost the algae that provide them with food", "Fish have eaten all their food", "Divers have stopped feeding them", "Seaweed blocks their mouths", "The water contains too much food"], "The algae supply food through photosynthesis; without them, corals lack food."],
["What does the word “expel” in paragraph 2 mean?", ["force out", "welcome", "eat", "protect", "colour"], "Stressed corals push the algae out of their tissues."],
["Under what condition might bleached corals recover?", ["If water temperatures fall within a few weeks", "If more divers visit the reef", "If seaweed covers them quickly", "If the algae are removed permanently", "If the sun becomes stronger"], "Paragraph 3 says the algae can return if temperatures fall within a few weeks."],
["Why does the loss of reefs affect people as well as marine life?", ["Fishing and tourism depend on healthy reefs", "Reefs produce most of the world's drinking water", "People live on coral reefs", "Reefs control the weather on land", "Coral is the main food for humans"], "Reefs support fish populations, fishermen and tourism."],
["According to scientists, what is the most important long-term solution?", ["Reducing greenhouse gas emissions that warm the oceans", "Closing all beaches permanently", "Painting corals to restore their colour", "Banning all fishing worldwide", "Building artificial reefs from plastic"], "Local measures only help briefly; long-term protection depends on cutting emissions."]
]
}
};

window.STN_EXAM[10] = {
social: {
cat: "ภูมิศาสตร์",
h: "ฝุ่น PM2.5 ภาคเหนือพุ่งเกินมาตรฐานหลายเท่า ทั้งไฟป่าในประเทศและหมอกควันข้ามแดน",
body: [
"ในช่วงเดือนกุมภาพันธ์ถึงเมษายน หลายจังหวัดในภาคเหนือของไทยมีค่าฝุ่นละอองขนาดไม่เกิน 2.5 ไมครอน หรือ PM2.5 สูงเกินค่ามาตรฐานหลายเท่าติดต่อกันหลายวัน โรงพยาบาลรายงานผู้ป่วยโรคระบบทางเดินหายใจเพิ่มขึ้น และโรงเรียนบางแห่งต้องให้นักเรียนเรียนออนไลน์",
"ผู้เชี่ยวชาญอธิบายว่าสาเหตุหลักคือการเผาในที่โล่ง ทั้งไฟป่า การเผาเศษวัสดุทางการเกษตรเพื่อเตรียมพื้นที่เพาะปลูก และหมอกควันข้ามแดนจากประเทศเพื่อนบ้าน ประกอบกับลักษณะภูมิประเทศของเมืองสำคัญหลายแห่งในภาคเหนือที่เป็นแอ่งที่ราบระหว่างหุบเขา ทำให้อากาศถ่ายเทได้ยาก",
"ในช่วงปลายฤดูหนาวต่อฤดูร้อน มักเกิดปรากฏการณ์อุณหภูมิผกผัน ซึ่งอากาศชั้นบนอุ่นกว่าอากาศใกล้พื้นดิน ต่างจากปกติที่อุณหภูมิจะลดลงเมื่อสูงขึ้น อากาศอุ่นชั้นบนจึงทำหน้าที่เหมือนฝาปิด กักฝุ่นและควันไว้ใกล้พื้นดิน ฝุ่นจะสะสมหนาแน่นโดยเฉพาะในช่วงเช้า",
"ภาครัฐใช้หลายมาตรการ เช่น ประกาศห้ามเผาในช่วงวิกฤต ใช้ข้อมูลจุดความร้อนจากดาวเทียมติดตามการเผา ส่งเสริมให้เกษตรกรไถกลบหรือขายเศษวัสดุแทนการเผา และเจรจาความร่วมมือกับประเทศเพื่อนบ้านภายใต้ความตกลงอาเซียนว่าด้วยมลพิษจากหมอกควันข้ามแดน นักวิชาการเห็นว่าการแก้ปัญหาต้องทำทั้งในประเทศและระดับภูมิภาค เพราะควันไม่รู้จักพรมแดน"
],
steps: [
["จับประเด็น", "ฝุ่นมาจากการเผา (ในประเทศและข้ามแดน) และถูกกักไว้ด้วยภูมิประเทศแบบแอ่งกับอุณหภูมิผกผัน"],
["โยงเข้ากับแนวคิด", "ปัจจัยมนุษย์ + ปัจจัยกายภาพ · อุณหภูมิผกผัน · เทคโนโลยีภูมิสารสนเทศ (จุดความร้อนจากดาวเทียม) · ความร่วมมือระหว่างประเทศ"],
["ระวังกับดักข้อสอบ", "อุณหภูมิผกผันคืออากาศชั้นบนอุ่นกว่าชั้นล่าง ไม่ใช่เย็นกว่า และภูมิประเทศแบบแอ่งไม่ได้สร้างฝุ่น แต่ทำให้ฝุ่นระบายออกยาก"]
],
q: "ปรากฏการณ์อุณหภูมิผกผันทำให้ปัญหาฝุ่นรุนแรงขึ้นได้อย่างไร",
o: ["ทำให้ฝนตกหนักจนฝุ่นฟุ้งกระจาย", "อากาศอุ่นชั้นบนทำหน้าที่เหมือนฝาปิด กักฝุ่นไว้ใกล้พื้นดิน", "ทำให้ลมพัดแรงและพาฝุ่นมาจากทะเล", "ทำให้อากาศใกล้พื้นร้อนจนลอยตัวขึ้นอย่างรวดเร็ว", "ทำให้ต้นไม้ดูดซับฝุ่นได้น้อยลง"],
a: 1,
ex: "ปกติอากาศใกล้พื้นอุ่นกว่าและลอยตัวขึ้น พาฝุ่นขึ้นไปกระจาย แต่เมื่อเกิดอุณหภูมิผกผัน อากาศชั้นบนอุ่นกว่า อากาศเย็นที่หนักกว่าจึงค้างอยู่ด้านล่าง ฝุ่นถูกกักไว้ใกล้พื้นดิน",
more: [
["เหตุใดเมืองที่ตั้งอยู่ในแอ่งที่ราบระหว่างหุบเขาจึงมีปัญหาฝุ่นสะสมมาก", ["ภูเขาโดยรอบทำให้อากาศถ่ายเทออกจากพื้นที่ได้ยาก", "แอ่งที่ราบมีฝนตกชุกตลอดปี", "ภูเขาเป็นแหล่งกำเนิดฝุ่น PM2.5 โดยตรง", "แอ่งที่ราบอยู่ใกล้ทะเล", "แอ่งที่ราบมีลมพัดแรงตลอดเวลา"], "ภูเขาล้อมรอบเหมือนกำแพง ลมพัดผ่านได้ยาก ฝุ่นจึงสะสมอยู่ในแอ่ง"],
["การใช้ข้อมูลจุดความร้อนจากดาวเทียมติดตามการเผา เป็นการใช้เครื่องมือทางภูมิศาสตร์ประเภทใด", ["การรับรู้จากระยะไกล", "เข็มทิศ", "แผนที่เล่ม", "เครื่องวัดความชื้นในบ้าน", "ลูกโลกจำลอง"], "การรับรู้จากระยะไกลคือการเก็บข้อมูลพื้นผิวโลกจากดาวเทียมหรืออากาศยาน เช่น ตรวจจับจุดความร้อน"],
["ข้อใดเป็นปัจจัยทางกายภาพ ไม่ใช่ปัจจัยจากการกระทำของมนุษย์", ["ภูมิประเทศแบบแอ่งและอุณหภูมิผกผัน", "การเผาเศษวัสดุทางการเกษตร", "ไฟป่าที่เกิดจากการลักลอบเผา", "หมอกควันจากการเผาในประเทศเพื่อนบ้าน", "การเผาเพื่อเตรียมพื้นที่เพาะปลูก"], "ภูมิประเทศและสภาพอากาศเป็นปัจจัยทางธรรมชาติ ส่วนการเผาทุกรูปแบบในข่าวเกิดจากมนุษย์"],
["เหตุใดการแก้ปัญหาหมอกควันจึงต้องอาศัยความร่วมมือระดับภูมิภาค", ["ควันจากการเผาในประเทศหนึ่งเคลื่อนข้ามพรมแดนไปกระทบประเทศอื่นได้", "ประเทศไทยไม่มีการเผาเลย", "อาเซียนเป็นผู้สร้างฝุ่นทั้งหมด", "มีเพียงประเทศเดียวที่ได้รับผลกระทบ", "การเผาในประเทศไม่มีผลต่อคุณภาพอากาศ"], "หมอกควันข้ามแดนเป็นปัญหาร่วม ประเทศเดียวแก้ไม่ได้ จึงต้องมีข้อตกลงร่วมกันในภูมิภาค"],
["มาตรการใดเป็นการแก้ปัญหาที่ต้นเหตุจากภาคเกษตรได้ยั่งยืนที่สุด", ["ส่งเสริมให้เกษตรกรไถกลบหรือขายเศษวัสดุทางการเกษตรแทนการเผา", "ให้นักเรียนเรียนออนไลน์", "แจกหน้ากากอนามัย", "ติดเครื่องฟอกอากาศในห้องเรียน", "ประกาศวันหยุดราชการ"], "การให้ทางเลือกที่มีรายได้หรือต้นทุนต่ำแทนการเผา ช่วยลดการเผาที่ต้นเหตุ ส่วนข้ออื่นเป็นการป้องกันผลกระทบที่ปลายเหตุ"]
]
},
english: {
cat: ["ทัศนคติผู้เขียน", "Writer's attitude"],
h: "Delivery riders: flexible jobs or a new kind of insecurity?",
body: [
"Over the past five years, the number of people working as food and parcel delivery riders through mobile apps has grown dramatically. For many, the work offers something traditional jobs do not: the freedom to choose their own hours. Students ride in the evenings, parents work while their children are at school, and some riders use the job to earn extra money on top of another income.",
"Yet this flexibility comes at a price. Because the platforms classify riders as independent partners rather than employees, most riders receive no sick pay, no paid holidays and limited accident insurance. They also pay for their own motorbikes, fuel and phones. When a platform lowers the fee it pays per delivery, as several did last year, riders have little power to negotiate. Many respond simply by working longer hours, often late into the night.",
"Platform companies argue that treating riders as employees would force them to set fixed shifts, which would destroy the flexibility that riders value. They also point out that the apps have created income opportunities for hundreds of thousands of people who might otherwise struggle to find work.",
"It seems to me that both sides are partly right, and that the choice between “flexible” and “protected” is a false one. Several countries are now testing a middle path, in which riders keep control over their hours but receive basic accident insurance and a minimum fee per hour of active work. Such a model will not satisfy everyone, but it deserves serious consideration here."
],
steps: [
["ดูว่าผู้เขียนพูดเองตรงไหน", "ย่อหน้าสุดท้ายมี It seems to me และ deserves serious consideration เป็นความเห็นของผู้เขียน", "Find the writer's own voice", "The last paragraph uses It seems to me and deserves serious consideration: the writer's view."],
["แยกความเห็นของคนอื่น", "ย่อหน้า 3 เป็นความเห็นของบริษัทแพลตฟอร์ม ไม่ใช่ของผู้เขียน", "Separate others' views", "Paragraph 3 gives the platforms' view, not the writer's."],
["เลือกคำบรรยายที่พอดี", "ผู้เขียนไม่เข้าข้างฝ่ายใดสุดทาง แต่เสนอทางสายกลาง", "Choose a balanced word", "The writer does not fully side with either party but proposes a middle way."]
],
q: "Which best describes the writer's attitude towards the issue?",
o: ["Completely opposed to delivery platforms", "Balanced, recognising both sides and supporting a middle path", "Uninterested in the debate", "Strongly in favour of fixed shifts for all riders", "Convinced that riders need no protection"],
a: 1,
ex: ["ผู้เขียนบอกว่าทั้งสองฝ่ายถูกบางส่วน และเสนอให้พิจารณาทางสายกลาง จึงเป็นทัศนคติแบบสมดุล", "The writer says both sides are partly right and supports considering a middle path: a balanced attitude."],
more: [
["Why do many people choose to work as delivery riders?", ["They can choose their own working hours", "They receive generous paid holidays", "The platforms provide free motorbikes", "The job requires a university degree", "They are guaranteed a fixed monthly salary"], "Paragraph 1 says the work offers the freedom to choose their own hours."],
["Why do most riders not receive sick pay?", ["Platforms classify them as independent partners, not employees", "They work only in the evenings", "They are all students", "They refuse to accept it", "The government has banned sick pay"], "As independent partners, they are not entitled to employee benefits."],
["How do many riders respond when the fee per delivery is lowered?", ["By working longer hours", "By going on strike permanently", "By buying cars", "By negotiating higher fees successfully", "By leaving the city"], "Riders have little power to negotiate, so many work longer hours."],
["What is the platforms' main argument against treating riders as employees?", ["Fixed shifts would destroy the flexibility riders value", "Riders do not want any income", "Employees cannot ride motorbikes", "Insurance is illegal", "Apps would become free to use"], "Platforms say employment would require fixed shifts, removing flexibility."],
["What does the writer mean by calling the choice “a false one”?", ["It is not necessary to choose only one; flexibility and protection can be combined", "Neither option has ever existed", "The writer believes the riders are lying", "Both options are illegal", "The writer refuses to discuss the topic"], "The writer suggests a model that keeps flexibility and adds basic protection."]
]
}
};
window.STN_EXAM[11] = {
social: {
cat: "ศาสนา ศีลธรรม จริยธรรม",
h: "กระแสฝึกสติในโรงเรียน: นักวิชาการชวนมองผ่านหลักอริยสัจ 4",
body: [
"โรงเรียนหลายแห่งเริ่มจัดกิจกรรมฝึกสติ 5–10 นาทีก่อนเข้าเรียน ครูรายงานว่านักเรียนสงบขึ้น ตั้งใจเรียนมากขึ้น และทะเลาะวิวาทน้อยลง นักวิชาการด้านพระพุทธศาสนาให้สัมภาษณ์ว่า การฝึกสติจะมีความหมายมากขึ้นหากผู้เรียนเข้าใจกรอบคิดเบื้องหลัง ซึ่งพระพุทธเจ้าทรงวางไว้ในหลักอริยสัจ 4",
"อริยสัจ 4 คือความจริงอันประเสริฐ 4 ประการ ได้แก่ ทุกข์ คือสภาพที่บีบคั้น ทนได้ยาก สมุทัย คือเหตุแห่งทุกข์ ได้แก่ตัณหา หรือความทะยานอยาก นิโรธ คือความดับทุกข์ และมรรค คือทางปฏิบัติให้ถึงความดับทุกข์ นักวิชาการเปรียบว่าโครงสร้างนี้คล้ายกับการทำงานของแพทย์ ที่ต้องรู้อาการ หาสาเหตุ ตั้งเป้าหมายว่าหายได้ และลงมือรักษา",
"มรรคมีองค์ 8 ประการ ได้แก่ สัมมาทิฏฐิ สัมมาสังกัปปะ สัมมาวาจา สัมมากัมมันตะ สัมมาอาชีวะ สัมมาวายามะ สัมมาสติ และสัมมาสมาธิ ซึ่งสามารถจัดกลุ่มเป็นไตรสิกขา คือ ศีล (สัมมาวาจา สัมมากัมมันตะ สัมมาอาชีวะ) สมาธิ (สัมมาวายามะ สัมมาสติ สัมมาสมาธิ) และปัญญา (สัมมาทิฏฐิ สัมมาสังกัปปะ) การฝึกสติในห้องเรียนจึงเป็นเพียงส่วนหนึ่งของมรรค",
"นักวิชาการยกตัวอย่างนักเรียนที่เครียดเพราะคะแนนสอบตก ว่าทุกข์คือความเครียด สมุทัยอาจเป็นความอยากได้คะแนนสูงเพื่อให้คนอื่นยอมรับ นิโรธคือภาวะที่ใจไม่ถูกความอยากนั้นบีบคั้น และมรรคคือการวางแผนอ่านหนังสืออย่างมีเป้าหมาย ฝึกสติรู้ทันอารมณ์ และมองความล้มเหลวอย่างเข้าใจเหตุผล ทั้งนี้ หลักธรรมไม่ได้สอนให้เลิกพยายาม แต่สอนให้พยายามโดยไม่ถูกความอยากครอบงำ"
],
steps: [
["จับประเด็น", "อริยสัจ 4 เป็นกรอบการแก้ปัญหาอย่างเป็นเหตุเป็นผล และการฝึกสติเป็นส่วนหนึ่งของมรรค"],
["โยงเข้ากับแนวคิด", "ทุกข์ (ผล) ← สมุทัย (เหตุ) · นิโรธ (ผล) ← มรรค (เหตุ) · มรรค 8 จัดเป็นศีล สมาธิ ปัญญา"],
["ระวังกับดักข้อสอบ", "สัมมาสติอยู่หมวดสมาธิ ไม่ใช่ปัญญา และสัมมาอาชีวะอยู่หมวดศีล ข้อสอบชอบสลับหมวด"]
],
q: "ในตัวอย่างนักเรียนที่เครียดเพราะคะแนนสอบ “ความอยากได้คะแนนสูงเพื่อให้คนอื่นยอมรับ” ตรงกับอริยสัจข้อใด",
o: ["ทุกข์", "สมุทัย", "นิโรธ", "มรรค", "ไม่ตรงกับข้อใดเลย"],
a: 1,
ex: "สมุทัยคือเหตุแห่งทุกข์ ได้แก่ตัณหา ความอยากที่บีบคั้นจนเกิดความเครียดจึงเป็นสมุทัย ส่วนความเครียดเองเป็นทุกข์",
more: [
["ในมรรคมีองค์ 8 สัมมาสติจัดอยู่ในหมวดใดของไตรสิกขา", ["สมาธิ", "ศีล", "ปัญญา", "ทาน", "ภาวนา"], "หมวดสมาธิประกอบด้วยสัมมาวายามะ สัมมาสติ และสัมมาสมาธิ"],
["การเปรียบอริยสัจ 4 กับการทำงานของแพทย์ ข้อใดจับคู่ได้ถูกต้อง", ["มรรค คือการลงมือรักษา", "ทุกข์ คือการลงมือรักษา", "สมุทัย คือการตั้งเป้าหมายว่าหายได้", "นิโรธ คือการหาสาเหตุของโรค", "มรรค คือการรู้อาการของโรค"], "ทุกข์ = รู้อาการ สมุทัย = หาสาเหตุ นิโรธ = เป้าหมายว่าหายได้ มรรค = วิธีรักษา"],
["ข้อใดจัดเป็นองค์มรรคในหมวดศีลทั้งหมด", ["สัมมาวาจา สัมมากัมมันตะ สัมมาอาชีวะ", "สัมมาทิฏฐิ สัมมาสังกัปปะ สัมมาวาจา", "สัมมาวายามะ สัมมาสติ สัมมาสมาธิ", "สัมมาทิฏฐิ สัมมาสติ สัมมาอาชีวะ", "สัมมาสังกัปปะ สัมมากัมมันตะ สัมมาสมาธิ"], "ศีลคือการควบคุมกายและวาจา ได้แก่ พูดชอบ ทำการงานชอบ และเลี้ยงชีพชอบ"],
["ในอริยสัจ 4 คู่ใดเป็นความสัมพันธ์แบบเหตุและผล โดยเรียงจากผลไปหาเหตุ", ["ทุกข์ – สมุทัย", "สมุทัย – ทุกข์", "มรรค – นิโรธ", "ทุกข์ – มรรค", "นิโรธ – สมุทัย"], "ทุกข์เป็นผล มีสมุทัยเป็นเหตุ ส่วนนิโรธเป็นผลที่มีมรรคเป็นเหตุ"],
["ประโยคสุดท้ายของบทความสื่อความหมายใด", ["ควรทำความเพียรต่อไป โดยไม่ปล่อยให้ความอยากควบคุมจิตใจ", "ควรเลิกเรียนหนังสือเพื่อไม่ให้เกิดทุกข์", "ความพยายามทุกรูปแบบเป็นสมุทัย", "ไม่ควรตั้งเป้าหมายในชีวิต", "การฝึกสติทำให้ไม่ต้องอ่านหนังสือ"], "หลักธรรมไม่ได้ให้เลิกพยายาม สัมมาวายามะเองก็เป็นองค์มรรค แต่ให้พยายามโดยไม่ถูกตัณหาครอบงำ"]
]
},
english: {
cat: ["การอ่านเพื่อหาใจความสำคัญ", "Finding the main idea"],
h: "Should museums return objects taken during the colonial era?",
body: [
"Last month, the fictional National Museum of Westmoor announced that it would return twelve bronze statues to the country from which they were removed more than 150 years ago. The statues were taken by soldiers during a military campaign and later sold to collectors before reaching the museum. The decision follows years of requests from the statues' country of origin and pressure from historians.",
"Supporters of repatriation argue that such objects are not simply works of art but part of a community's identity and religious life. Keeping them in a foreign museum, they say, continues an injustice that began with the way the objects were taken. Returning them can also help to build trust between nations and allow local people to study their own history.",
"Some museum directors are more cautious. They worry that if every object with an uncertain history must be returned, major museums could lose large parts of their collections. Others argue that world museums allow millions of visitors to see cultures from across the globe, and that some objects may be safer in well-funded institutions. Critics reply that this argument has been used for too long to justify keeping objects that were never fairly obtained.",
"A growing number of museums are now choosing a case-by-case approach. They research how each object was acquired, talk to communities of origin and, in some cases, agree to long-term loans or shared exhibitions instead of a full transfer. The Westmoor decision suggests that the debate is no longer about whether museums should act, but about how."
],
steps: [
["อ่านย่อหน้าสุดท้ายก่อน", "ประโยคสุดท้ายสรุปว่าคำถามเปลี่ยนจาก ควรทำไหม เป็น ทำอย่างไร", "Read the conclusion first", "The last sentence says the question is now how museums should act, not whether."],
["จัดกลุ่มความเห็น", "ย่อหน้า 2 ฝ่ายสนับสนุน ย่อหน้า 3 ฝ่ายระมัดระวังและคำโต้แย้ง", "Group the opinions", "Paragraph 2 supporters; paragraph 3 cautious directors and critics."],
["ตัดตัวเลือกแคบหรือกว้างเกินไป", "ตัวเลือกที่พูดถึงรูปปั้น 12 ชิ้นอย่างเดียวคือรายละเอียด ไม่ใช่ใจความหลัก", "Cut options too narrow or too wide", "An option about only the twelve statues is a detail, not the main idea."]
],
q: "What is the main idea of the passage?",
o: ["Twelve bronze statues are very valuable", "The debate over returning colonial-era objects is shifting from whether museums should act to how they should do so", "All museums should close their collections to the public", "Soldiers should not join military campaigns", "Museums are always the safest place for historical objects"],
a: 1,
ex: ["บทความนำเสนอข้อถกเถียงทั้งสองฝ่าย แล้วสรุปว่าพิพิธภัณฑ์เริ่มพิจารณารายกรณี และคำถามกลายเป็น ทำอย่างไร ข้อ A เป็นเพียงรายละเอียด", "The passage presents both sides and concludes that the question is now how to act. A is only a detail."],
more: [
["What does “repatriation” most likely mean in this passage?", ["returning objects to their country of origin", "buying new objects for a museum", "repairing old statues", "selling objects to collectors", "displaying objects online"], "The passage is about returning objects to the country they came from."],
["According to supporters, why are such objects important to their communities?", ["They are part of the community's identity and religious life", "They are worth a lot of money", "They attract tourists to foreign museums", "They were made by famous European artists", "They are easy to transport"], "Paragraph 2 says the objects are part of identity and religious life."],
["What worry do some museum directors have?", ["Museums could lose large parts of their collections", "Visitors will stop coming to all museums", "The statues will be damaged by visitors", "Historians will stop studying art", "Soldiers will return to take objects back"], "Directors fear losing much of their collections if every uncertain object must be returned."],
["What do critics say about the argument that objects are safer in well-funded museums?", ["It has been used too long to justify keeping unfairly obtained objects", "It is completely correct", "It proves that the statues are fake", "It is supported by every country", "It was invented by the countries of origin"], "Critics reply that the argument has long been used as an excuse."],
["Which is NOT mentioned as part of the case-by-case approach?", ["Destroying objects whose history is unclear", "Researching how each object was acquired", "Talking to communities of origin", "Agreeing to long-term loans", "Holding shared exhibitions"], "Research, dialogue, loans and shared exhibitions are mentioned; destroying objects is not."]
]
}
};

window.STN_EXAM[12] = {
social: {
cat: "ประวัติศาสตร์และความสัมพันธ์ระหว่างประเทศ",
h: "อาเซียนในวัยเกือบ 60 ปี: จากปฏิญญากรุงเทพฯ สู่ประชาคม 3 เสา",
body: [
"สมาคมประชาชาติแห่งเอเชียตะวันออกเฉียงใต้ หรืออาเซียน ก่อตั้งขึ้นเมื่อวันที่ 8 สิงหาคม พ.ศ. 2510 (ค.ศ. 1967) ด้วยการลงนามในปฏิญญากรุงเทพฯ โดยรัฐมนตรีต่างประเทศของประเทศผู้ก่อตั้ง 5 ประเทศ ได้แก่ ไทย อินโดนีเซีย มาเลเซีย ฟิลิปปินส์ และสิงคโปร์ ในช่วงเวลานั้นภูมิภาคอยู่ท่ามกลางสงครามเย็นและความขัดแย้งระหว่างประเทศเพื่อนบ้าน ผู้ก่อตั้งจึงหวังใช้ความร่วมมือเพื่อสร้างสันติภาพ เสถียรภาพ และความเจริญทางเศรษฐกิจ",
"ต่อมา อาเซียนขยายสมาชิก โดยบรูไนดารุสซาลามเข้าร่วมในปี พ.ศ. 2527 ตามด้วยเวียดนาม ลาว เมียนมา และกัมพูชาในช่วงทศวรรษ 2540 ทำให้มีสมาชิก 10 ประเทศ หลักการสำคัญที่อาเซียนยึดถือมาตลอด คือการไม่แทรกแซงกิจการภายในของกันและกัน และการตัดสินใจโดยฉันทามติ ซึ่งช่วยให้ประเทศที่มีระบอบการเมืองต่างกันอยู่ร่วมกันได้",
"ในปี พ.ศ. 2558 อาเซียนประกาศจัดตั้งประชาคมอาเซียน ประกอบด้วย 3 เสาหลัก ได้แก่ ประชาคมการเมืองและความมั่นคงอาเซียน ประชาคมเศรษฐกิจอาเซียน และประชาคมสังคมและวัฒนธรรมอาเซียน ประชาคมเศรษฐกิจมุ่งให้ภูมิภาคเป็นตลาดและฐานการผลิตเดียว โดยลดภาษีศุลกากรระหว่างสมาชิก และอำนวยความสะดวกให้แรงงานฝีมือบางสาขาเคลื่อนย้ายได้",
"นักวิชาการบางคนวิจารณ์ว่า หลักการไม่แทรกแซงทำให้อาเซียนตอบสนองต่อวิกฤตภายในประเทศสมาชิกได้ช้า ขณะที่อีกฝ่ายเห็นว่า หลักการนี้เองที่ทำให้อาเซียนรักษาความเป็นเอกภาพไว้ได้นานเกือบ 60 ปี โดยไม่มีสงครามระหว่างประเทศสมาชิก"
],
steps: [
["จับประเด็น", "อาเซียนเกิดในบริบทสงครามเย็น เติบโตเป็น 10 ประเทศ และพัฒนาเป็นประชาคม 3 เสาในปี 2558"],
["โยงเข้ากับแนวคิด", "ข้อมูลพื้นฐาน (วันที่ ผู้ก่อตั้ง) · หลักการไม่แทรกแซงและฉันทามติ · 3 เสาหลักของประชาคม · ข้อดีข้อเสียของหลักการ"],
["ระวังกับดักข้อสอบ", "บรูไนไม่ใช่ผู้ก่อตั้ง เข้าร่วม พ.ศ. 2527 และปฏิญญากรุงเทพฯ ลงนามที่ไทย ไม่ใช่จาการ์ตา"]
],
q: "ข้อใดเป็นบริบททางประวัติศาสตร์ที่สำคัญของการก่อตั้งอาเซียน",
o: ["หลังสงครามโลกครั้งที่ 1 สิ้นสุดลงไม่นาน", "ช่วงสงครามเย็นและความขัดแย้งระหว่างประเทศเพื่อนบ้าน", "หลังการล่มสลายของสหภาพโซเวียต", "ช่วงวิกฤตเศรษฐกิจโลก พ.ศ. 2551", "หลังการก่อตั้งสหภาพยุโรป"],
a: 1,
ex: "อาเซียนก่อตั้งปี พ.ศ. 2510 ซึ่งอยู่ในช่วงสงครามเย็น ภูมิภาคมีความตึงเครียดทั้งจากการแข่งขันของมหาอำนาจและความขัดแย้งระหว่างเพื่อนบ้าน",
more: [
["ประเทศใดไม่ใช่ผู้ก่อตั้งอาเซียน", ["บรูไนดารุสซาลาม", "ไทย", "อินโดนีเซีย", "ฟิลิปปินส์", "สิงคโปร์"], "ผู้ก่อตั้งมี 5 ประเทศ คือ ไทย อินโดนีเซีย มาเลเซีย ฟิลิปปินส์ และสิงคโปร์ บรูไนเข้าร่วมปี พ.ศ. 2527"],
["การลดภาษีศุลกากรระหว่างประเทศสมาชิก เป็นเป้าหมายของเสาหลักใด", ["ประชาคมเศรษฐกิจอาเซียน", "ประชาคมการเมืองและความมั่นคงอาเซียน", "ประชาคมสังคมและวัฒนธรรมอาเซียน", "สหประชาชาติ", "องค์การนาโต"], "ประชาคมเศรษฐกิจมุ่งสู่ตลาดและฐานการผลิตเดียว จึงลดภาษีศุลกากรระหว่างกัน"],
["ปฏิญญากรุงเทพฯ ลงนามในปี ค.ศ. ใด", ["1967", "1945", "1984", "1997", "2015"], "พ.ศ. 2510 − 543 = ค.ศ. 1967"],
["ข้อวิจารณ์ต่อหลักการไม่แทรกแซงตามบทความคือข้อใด", ["ทำให้อาเซียนตอบสนองต่อวิกฤตภายในประเทศสมาชิกได้ช้า", "ทำให้เกิดสงครามระหว่างประเทศสมาชิกบ่อยครั้ง", "ทำให้สมาชิกต้องใช้ระบอบการเมืองเดียวกัน", "ทำให้ไม่มีการค้าระหว่างสมาชิก", "ทำให้อาเซียนต้องยุบตัวลง"], "นักวิชาการบางคนเห็นว่าเมื่อไม่แทรกแซง อาเซียนจึงจัดการวิกฤตภายในของสมาชิกได้ช้า"],
["การตัดสินใจโดยฉันทามติช่วยให้อาเซียนอยู่ร่วมกันได้อย่างไร", ["ทุกประเทศต้องเห็นพ้อง จึงไม่มีประเทศใดถูกบังคับให้ยอมรับมติที่ขัดผลประโยชน์ของตน", "ประเทศใหญ่ที่สุดตัดสินใจแทนทุกประเทศ", "ใช้เสียงข้างมากสองในสามเสมอ", "ให้สหประชาชาติตัดสินแทน", "สมาชิกใหม่ไม่มีสิทธิออกเสียง"], "ฉันทามติหมายถึงความเห็นพ้องร่วมกัน จึงช่วยให้ประเทศที่มีระบอบต่างกันยอมรับข้อตกลงได้ แม้จะทำให้ตัดสินใจช้า"]
]
},
english: {
cat: ["การอ่านเชิงวิเคราะห์ข้อมูล", "Reading data in texts"],
h: "Cities are hotter than the countryside. Green roofs could help",
body: [
"On a hot afternoon, the centre of a large city can be 3 to 7°C warmer than the farmland just outside it. Scientists call this the urban heat island effect. Concrete, asphalt and dark rooftops absorb sunlight during the day and release the heat slowly at night, so cities often stay warm long after sunset. Air conditioners add to the problem by pumping hot air out of buildings, and tall buildings block the wind that might otherwise cool the streets.",
"The effect is more than uncomfortable. Hot nights make it harder for people to sleep, and long periods of heat increase the risk of heat stroke, especially for elderly people and outdoor workers. Higher temperatures also mean more electricity is used for cooling, which can raise both household bills and greenhouse gas emissions.",
"One solution that is becoming popular is the green roof: a layer of soil and plants on top of a building. Plants shade the roof and cool the air through evapotranspiration, the process in which water evaporates from leaves. Measurements from one study showed that the surface of a green roof was around 30°C cooler than a nearby black roof at midday. Green roofs can also absorb rainwater, reducing flooding during heavy storms.",
"Green roofs are not a perfect solution. They cost more to build than ordinary roofs, they need regular watering and maintenance, and older buildings may not be strong enough to support the weight of wet soil. Experts therefore suggest combining them with other measures, such as planting street trees, painting roofs in light colours and designing streets that allow air to flow."
],
steps: [
["หาตัวเลขและสิ่งที่ตัวเลขอ้างถึง", "3–7°C คือเมืองกับชนบท ส่วน 30°C คือผิวหลังคาเขียวกับหลังคาดำ อย่าสลับกัน", "Match numbers to what they compare", "3–7°C is city vs countryside; 30°C is green roof surface vs black roof. Don't mix them up."],
["ไล่สาเหตุ", "วัสดุดูดความร้อน แอร์ปล่อยลมร้อน ตึกสูงบังลม", "List the causes", "Heat-absorbing materials, air conditioners, buildings blocking wind."],
["ชั่งข้อดีข้อเสีย", "ข้อดี: เย็นลง ซับน้ำฝน ข้อเสีย: แพง ต้องดูแล น้ำหนักมาก", "Weigh pros and cons", "Pros: cooling, rain absorption. Cons: cost, maintenance, weight."]
],
q: "According to the passage, what does the figure “around 30°C” refer to?",
o: ["The difference between city and countryside temperatures", "How much cooler the surface of a green roof was than a nearby black roof at midday", "The average temperature of a city at night", "The temperature at which heat stroke occurs", "The amount of electricity saved by air conditioners"],
a: 1,
ex: ["ย่อหน้าที่ 3 ระบุว่าผิวหลังคาเขียวเย็นกว่าหลังคาดำที่อยู่ใกล้กันราว 30°C ตอนเที่ยง ส่วนความต่างระหว่างเมืองกับชนบทคือ 3–7°C", "Paragraph 3 says the green roof surface was about 30°C cooler than a black roof at midday; the city–countryside gap is 3–7°C."],
more: [
["Why do cities often stay warm long after sunset?", ["Concrete and asphalt release heat they absorbed during the day slowly at night", "The sun sets later in cities", "Cities have more rain at night", "Farmland sends warm air into cities", "Street lights produce most of the heat"], "Paragraph 1 explains that materials absorb heat by day and release it slowly at night."],
["What is “evapotranspiration”, as explained in the passage?", ["Water evaporating from leaves, which cools the air", "Rain falling on concrete", "Wind blowing through tall buildings", "Soil becoming heavy when wet", "Electricity used for cooling"], "The passage defines it as the process in which water evaporates from leaves."],
["Which group is mentioned as being especially at risk from long periods of heat?", ["Elderly people and outdoor workers", "Office workers in air-conditioned rooms", "Farmers in cool regions", "Children who stay indoors", "Tourists in the mountains"], "Paragraph 2 names elderly people and outdoor workers."],
["Which is a disadvantage of green roofs mentioned in the passage?", ["Older buildings may not support the weight of wet soil", "They make buildings hotter", "They increase flooding", "They need no maintenance", "They block all sunlight from streets"], "Paragraph 4 lists cost, maintenance and weight problems for older buildings."],
["What do experts suggest in the final paragraph?", ["Combining green roofs with other cooling measures", "Building green roofs on every building immediately", "Banning air conditioners completely", "Moving all people to the countryside", "Painting all roofs black"], "Experts suggest combining green roofs with street trees, light-coloured roofs and better street design."]
]
}
};

window.STN_EXAM[13] = {
social: {
cat: "หน้าที่พลเมือง",
h: "นับถอยหลังเลือกตั้ง: นักเรียนมัธยมปลายตั้งวงคุยเรื่องอำนาจอธิปไตยและสภาผู้แทนราษฎร",
body: [
"เมื่อใกล้วันเลือกตั้งทั่วไป ชมรมพลเมืองของโรงเรียนแห่งหนึ่งจัดวงเสวนาให้นักเรียนที่อายุครบ 18 ปีและจะได้ใช้สิทธิเลือกตั้งครั้งแรก วิทยากรเริ่มจากหลักการพื้นฐานว่า ระบอบประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข อำนาจอธิปไตยเป็นของปวงชนชาวไทย โดยพระมหากษัตริย์ทรงใช้อำนาจนั้นทางรัฐสภา คณะรัฐมนตรี และศาล",
"การแบ่งอำนาจเป็นอำนาจนิติบัญญัติ อำนาจบริหาร และอำนาจตุลาการ มีเป้าหมายเพื่อให้แต่ละฝ่ายตรวจสอบและถ่วงดุลกัน ไม่ให้อำนาจรวมศูนย์อยู่ที่ฝ่ายใดฝ่ายหนึ่ง ตัวอย่างเช่น สภาผู้แทนราษฎรสามารถตั้งกระทู้ถามและเปิดอภิปรายไม่ไว้วางใจรัฐมนตรีหรือนายกรัฐมนตรีได้ ขณะที่ศาลรัฐธรรมนูญมีอำนาจวินิจฉัยว่ากฎหมายขัดหรือแย้งต่อรัฐธรรมนูญหรือไม่",
"ในการเลือกตั้งครั้งนี้ สภาผู้แทนราษฎรมีสมาชิก 500 คน มาจากการเลือกตั้งแบบแบ่งเขต 400 คน และแบบบัญชีรายชื่อ 100 คน ผู้มีสิทธิจึงได้รับบัตรเลือกตั้ง 2 ใบ ใบหนึ่งเลือกผู้สมัครในเขต อีกใบเลือกพรรคการเมือง การเลือกตั้งอยู่ภายใต้การดูแลของคณะกรรมการการเลือกตั้ง ซึ่งเป็นองค์กรอิสระตามรัฐธรรมนูญ มีหน้าที่จัดหรือควบคุมการเลือกตั้งให้สุจริตและเที่ยงธรรม",
"วิทยากรย้ำว่าการเลือกตั้งเป็นทั้งสิทธิและหน้าที่ของพลเมือง แต่การมีส่วนร่วมไม่ได้จบที่คูหา พลเมืองยังติดตามการทำงานของผู้แทน เข้าชื่อเสนอกฎหมาย และแสดงความคิดเห็นอย่างสันติได้ นักเรียนคนหนึ่งสรุปว่า “ประชาธิปไตยไม่ใช่แค่เลือกคนมาตัดสินใจแทน แต่คือการที่เรายังคอยตรวจสอบเขาอยู่”"
],
steps: [
["จับประเด็น", "อำนาจอธิปไตยแบ่งเป็น 3 ฝ่ายเพื่อถ่วงดุล และการเลือกตั้งกับการตรวจสอบเป็นการมีส่วนร่วมของพลเมือง"],
["โยงเข้ากับแนวคิด", "นิติบัญญัติ (รัฐสภา) บริหาร (คณะรัฐมนตรี) ตุลาการ (ศาล) · กลไกตรวจสอบ: อภิปรายไม่ไว้วางใจ ศาลรัฐธรรมนูญ องค์กรอิสระ"],
["ระวังกับดักข้อสอบ", "อภิปรายไม่ไว้วางใจคือฝ่ายนิติบัญญัติตรวจสอบฝ่ายบริหาร ไม่ใช่ศาลตรวจสอบ และ กกต. เป็นองค์กรอิสระ ไม่ได้ขึ้นกับรัฐบาล"]
],
q: "การที่สภาผู้แทนราษฎรเปิดอภิปรายไม่ไว้วางใจนายกรัฐมนตรี เป็นตัวอย่างของหลักการใด",
o: ["ฝ่ายตุลาการตรวจสอบฝ่ายนิติบัญญัติ", "ฝ่ายนิติบัญญัติตรวจสอบและถ่วงดุลฝ่ายบริหาร", "ฝ่ายบริหารควบคุมฝ่ายตุลาการ", "องค์กรอิสระควบคุมการเลือกตั้ง", "การรวมอำนาจไว้ที่ฝ่ายเดียว"],
a: 1,
ex: "สภาผู้แทนราษฎรเป็นฝ่ายนิติบัญญัติ ส่วนนายกรัฐมนตรีและรัฐมนตรีเป็นฝ่ายบริหาร การอภิปรายไม่ไว้วางใจจึงเป็นการที่นิติบัญญัติตรวจสอบบริหาร",
more: [
["ตามบทความ สภาผู้แทนราษฎรมีสมาชิกจากการเลือกตั้งแบบแบ่งเขตกี่คน", ["400 คน", "100 คน", "500 คน", "250 คน", "350 คน"], "สมาชิก 500 คน มาจากแบบแบ่งเขต 400 คน และแบบบัญชีรายชื่อ 100 คน"],
["เหตุใดผู้มีสิทธิเลือกตั้งจึงได้รับบัตรเลือกตั้ง 2 ใบ", ["ใบหนึ่งเลือกผู้สมัครแบบแบ่งเขต อีกใบเลือกพรรคการเมืองแบบบัญชีรายชื่อ", "ใบหนึ่งเลือกนายกรัฐมนตรี อีกใบเลือกวุฒิสภา", "ใบหนึ่งใช้เลือกตั้ง อีกใบสำรองไว้ถ้าทำผิด", "ใบหนึ่งเลือก กกต. อีกใบเลือกศาล", "ใบหนึ่งเลือกระดับจังหวัด อีกใบเลือกระดับตำบล"], "ระบบมี ส.ส. 2 ประเภท จึงใช้บัตรแยกกันสำหรับแบบแบ่งเขตและแบบบัญชีรายชื่อ"],
["ศาลรัฐธรรมนูญวินิจฉัยว่ากฎหมายขัดต่อรัฐธรรมนูญหรือไม่ แสดงบทบาทใด", ["ฝ่ายตุลาการตรวจสอบการใช้อำนาจของฝ่ายนิติบัญญัติ", "ฝ่ายบริหารออกกฎหมาย", "ฝ่ายนิติบัญญัติตัดสินคดีอาญา", "ประชาชนเข้าชื่อเสนอกฎหมาย", "กกต. ควบคุมการเลือกตั้ง"], "กฎหมายออกโดยฝ่ายนิติบัญญัติ เมื่อศาลตรวจว่าขัดรัฐธรรมนูญหรือไม่ จึงเป็นการถ่วงดุลโดยฝ่ายตุลาการ"],
["ข้อใดเป็นการมีส่วนร่วมทางการเมืองหลังวันเลือกตั้ง ตามที่วิทยากรกล่าวถึง", ["เข้าชื่อเสนอกฎหมายและติดตามการทำงานของผู้แทน", "ขายสิทธิเลือกตั้ง", "ไม่สนใจการเมืองจนถึงการเลือกตั้งครั้งหน้า", "ใช้ความรุนแรงเพื่อเปลี่ยนรัฐบาล", "ฉีกบัตรเลือกตั้ง"], "วิทยากรกล่าวถึงการติดตามผู้แทน เข้าชื่อเสนอกฎหมาย และแสดงความเห็นอย่างสันติ"],
["คำกล่าวของนักเรียนในตอนท้ายสะท้อนหลักการใดมากที่สุด", ["ประชาชนเป็นเจ้าของอำนาจอธิปไตยและมีบทบาทตรวจสอบผู้แทนอย่างต่อเนื่อง", "ผู้แทนมีอำนาจเด็ดขาดหลังได้รับเลือก", "การเลือกตั้งไม่มีความสำคัญ", "ประชาชนควรมอบอำนาจทั้งหมดให้รัฐบาล", "การตรวจสอบเป็นหน้าที่ของศาลเท่านั้น"], "อำนาจอธิปไตยเป็นของปวงชน การเลือกตั้งจึงเป็นการมอบอำนาจที่ประชาชนยังต้องติดตามตรวจสอบ"]
]
},
english: {
cat: ["การอนุมานและคำศัพท์", "Inference and vocabulary"],
h: "Does speaking two languages change the brain?",
body: [
"For much of the twentieth century, many parents and teachers believed that raising a child with two languages would cause confusion and slow down learning. Some families were even advised to speak only the main language of the country at home. Research over the past few decades has painted a very different picture.",
"Bilingual people constantly have both languages active in their minds, even when they are using only one. To speak the right language at the right moment, the brain must suppress the other one. Some researchers believe that this daily practice strengthens executive function, the set of mental skills that helps us focus attention, switch between tasks and ignore distractions. In several experiments, bilingual children performed better than monolingual children on tasks that required them to change rules quickly.",
"Other studies suggest that bilingualism may help the brain later in life. Research in some countries has found that bilingual adults, on average, showed symptoms of dementia several years later than monolingual adults with similar brain changes. Scientists think that years of managing two languages may build a kind of “cognitive reserve” that helps the brain cope with damage.",
"Not all findings agree, however. Some large studies have found little or no difference in executive function between bilingual and monolingual people, and researchers warn that factors such as education and income may affect the results. What is clear is that learning a second language does not harm children's development. Even if its effects on the brain are smaller than once claimed, a second language still opens doors to new people, cultures and opportunities."
],
steps: [
["ดูว่าความเชื่อเดิมคืออะไร", "ย่อหน้าแรก: คนเคยเชื่อว่าสองภาษาทำให้เด็กสับสน แต่งานวิจัยพบตรงกันข้าม", "Spot the old belief", "Paragraph 1: people once thought two languages confused children; research shows otherwise."],
["แยกสิ่งที่ยังไม่แน่นอน", "ผลต่อสมองยังถกเถียงกันอยู่ แต่ที่แน่นอนคือภาษาที่สองไม่เป็นผลเสีย", "Separate the uncertain from the certain", "Brain effects are debated; what is clear is that a second language does no harm."],
["คำบอกระดับความมั่นใจ", "may, suggest, some researchers believe แปลว่ายังไม่ยืนยัน", "Notice hedging words", "May, suggest and some researchers believe show the claim is not yet confirmed."]
],
q: "Which conclusion is best supported by the final paragraph?",
o: ["Bilingualism has been proven to prevent dementia completely", "Learning a second language does not harm children, even if its effects on the brain may be smaller than once claimed", "Monolingual people have better executive function", "Education and income have no effect on research results", "Children should learn only one language"],
a: 1,
ex: ["ย่อหน้าสุดท้ายบอกว่าผลการวิจัยยังไม่ตรงกัน แต่ที่ชัดเจนคือภาษาที่สองไม่ทำร้ายพัฒนาการเด็ก และยังมีประโยชน์ด้านอื่น ข้อ A เกินจริงเพราะบทความบอกเพียงว่าอาการมาช้ากว่า", "The final paragraph says findings disagree, but a second language clearly does not harm children. A overstates: symptoms only appeared later."],
more: [
["What did many people believe about bilingual children in the twentieth century?", ["Two languages would confuse them and slow their learning", "They would become better at mathematics", "They would forget their first language completely", "They would learn faster than other children", "They would not be able to read"], "Paragraph 1 says people believed two languages would cause confusion and slow learning."],
["The word “suppress” in paragraph 2 is closest in meaning to", ["hold back", "translate", "remember", "teach", "speak loudly"], "To use one language, the brain must hold back the other."],
["What is “executive function”, according to the passage?", ["Mental skills that help us focus, switch tasks and ignore distractions", "The ability to speak many languages fluently", "A type of memory for vocabulary", "The part of the brain that controls muscles", "A job in a large company"], "The passage defines it as skills for focusing attention, switching tasks and ignoring distractions."],
["What does the term “cognitive reserve” suggest?", ["Years of mental activity may help the brain cope with damage", "The brain stores extra vocabulary for emergencies", "Bilingual people never get dementia", "The brain stops growing after childhood", "Learning languages uses up the brain's energy"], "Scientists think managing two languages may build reserve that helps the brain cope with damage."],
["Why do researchers warn that some results should be treated carefully?", ["Factors such as education and income may affect the results", "All the studies were done on adults only", "Bilingual people refused to take part", "The experiments were too easy", "Dementia cannot be measured"], "Paragraph 4 warns that education and income may influence findings."]
]
}
};

/* Where to study next when a social-studies question is missed: a lesson id from the globe (Lessons · Globe).
   Index = exam day. Leave a day out to show no lesson button. */
(function () {
  var LEARN = [
    'e_phuket',  // 0 supply, demand and prices
    'c_parl',    // 1 democracy, majority rule, local government
    'g_flood',   // 2 floods, monkey cheeks, GIS
    'sbc',       // 3 time, evidence and the historical method
    'r_sarnath', // 4 religious teachings
    'e_bot',     // 5 inflation, exchange rate, policy rate
    'g_tsunami', // 6 storms and the disaster cycle
    'c_parl',    // 7 law, rights and consumers
    'h_rtn',     // 8 Bowring Treaty, Rattanakosin and reform
    'e_bot',     // 9 taxes and fiscal policy
    'g_inthanon',// 10 PM2.5, basins, temperature inversion
    'r_sarnath', // 11 Four Noble Truths
    'c_asean',   // 12 ASEAN
    'c_parl'     // 13 constitution and elections
  ];
  LEARN.forEach(function (id, i) { if (window.STN_EXAM[i]) window.STN_EXAM[i].social.learn = id; });
})();
