/* Schritte plus Neu A1 · Lektion 1–2. Cấu trúc theo sách (mục A–E, ngữ pháp, giao tiếp, mục tiêu).
   Hội thoại, nhân vật và bài tập do tác giả soạn lại, không sao chép từ sách. */
window.COURSE_S=`
#M 1 | Schritte plus Neu A1 · Lektion 1–2 | Chào hỏi, tên, quê quán, chữ cái, danh thiếp và mẫu đăng ký; hỏi thăm, gia đình, tình trạng hôn nhân, số đếm và số điện thoại. Ngữ pháp: heißen, kommen, sprechen, sein, haben; mein/dein/Ihr; câu hỏi W.
#W 1 | Lektion 1 · Bắt đầu | Chào hỏi, tên, quê quán, chữ cái, danh thiếp và mẫu đăng ký.

## 1.A Begrüßung und Abschied
goal: Chào và tạm biệt đúng lúc trong ngày, phân biệt lịch sự và thân mật.
words: Guten Tag; Hallo; Guten Morgen; Guten Abend; Gute Nacht; Auf Wiedersehen; Tschüss; Willkommen; Frau; Herr
+w: phr | - | Guten Tag | | Chào (ban ngày) | [Guten Tag], Frau Kern! | Chào bà Kern!
+w: phr | - | Hallo | | Chào (thân mật) | [Hallo], Jonas! | Chào Jonas!
+w: phr | - | Guten Morgen | | Chào buổi sáng | [Guten Morgen]! | Chào buổi sáng!
+w: phr | - | Guten Abend | | Chào buổi tối | [Guten Abend], meine Damen! | Chào buổi tối, các quý bà!
+w: phr | - | Gute Nacht | | Chúc ngủ ngon | [Gute Nacht], Mama. | Chúc mẹ ngủ ngon.
+w: phr | - | Auf Wiedersehen | | Tạm biệt (lịch sự) | [Auf Wiedersehen], Herr Kern. | Tạm biệt ông Kern.
+w: phr | - | Tschüss | | Tạm biệt (thân mật) | [Tschüss], bis morgen! | Tạm biệt, hẹn mai nhé!
+w: phr | - | Willkommen | | Chào mừng | [Willkommen] in Berlin! | Chào mừng đến Berlin!
+w: n | die | Frau | die Frauen | bà, cô | [Frau] Kern | Bà Kern
+w: n | der | Herr | die Herren | ông, anh | [Herr] Kern | Ông Kern
ig: Chào và tạm biệt
i: Jonas | Guten Morgen, Frau Kern! | Chào buổi sáng, bà Kern!
i: Frau Kern | Hallo, Jonas! Gut geschlafen? | Chào Jonas! Ngủ ngon không?
i: Jonas | Danke, gut. Auf Wiedersehen! | Cảm ơn, ngủ ngon. Tạm biệt!
iq: Ai nói câu chào buổi sáng đầu tiên? | Jonas | Frau Kern | Herr Kern
iq: Câu nào dùng để tạm biệt lịch sự? | Auf Wiedersehen | Tschüss | Hallo
g: <b>Thân mật</b> (bạn bè, trẻ em): Hallo, Tschüss. <b>Lịch sự</b> (người lạ, người lớn tuổi): Guten Tag, Auf Wiedersehen.
x: mc: 🌅 Bạn gặp đồng nghiệp lúc 8 giờ sáng. | Guten Morgen! | Gute Nacht! | Guten Abend!
x: mc: 🌙 Bạn chúc mẹ ngủ ngon trước khi đi ngủ. | Gute Nacht! | Guten Morgen! | Auf Wiedersehen!
x: fill: Guten ___! (chào buổi chiều) | Tag | (Tag)
x: fill: Auf ___! (tạm biệt, lịch sự) | Wiedersehen | (Wiedersehen)
x: art: Frau | die
x: art: Herr | der
x: tr: Chào bà Kern! | Guten Tag, Frau Kern!
lt: Chào hỏi ở cửa hàng
l: Jonas | Guten Tag, Herr Berger! | Chào ông Berger!
l: Herr Berger | Hallo, Jonas! Willkommen im Laden! | Chào Jonas! Chào mừng đến cửa hàng!
lq: Ông Berger chào ai? | Jonas | Frau Kern | Mia
t: Mia | Guten Abend, meine Damen und Herren. | Chào buổi tối, quý bà và quý ông.
ans: Chào người khác và tạm biệt đúng cách. | Guten Tag! Auf Wiedersehen! | Lịch sự với người lạ, thân mật với bạn bè.
ld: Guten Morgen, Frau Kern!
ld: Auf Wiedersehen, Herr Kern.
ld: Gute Nacht, Mama.

## 1.B Wie heißen Sie?
goal: Hỏi và trả lời tên, dùng heißen và sein.
words: heißen; Vorname; Nachname; Name; Wer
+w: v | - | heißen | | được gọi là | Ich [heiße] Anna. | Tôi tên là Anna.
+w: n | der | Name | die Namen | tên | Mein [Name] ist Karim. | Tên tôi là Karim.
+w: n | der | Vorname | die Vornamen | tên gọi | Mein [Vorname] ist Anna. | Tên gọi của tôi là Anna.
+w: n | der | Nachname | die Nachnamen | họ | Mein [Nachname] ist Schulz. | Họ của tôi là Schulz.
+w: qw | - | Wer | | ai | [Wer] bist du? | Bạn là ai?
ig: Tên và cách hỏi tên
i: Karim | Hallo, wer bist du? | Chào, bạn là ai?
i: Anna | Ich bin Anna. Wie heißt du? | Tôi là Anna. Bạn tên gì?
i: Karim | Ich heiße Karim. Schön, dich kennenzulernen. | Tôi tên Karim. Rất vui được làm quen.
iq: Anna hỏi tên Karim bằng câu nào? | Wie heißt du? | Wer bist du nicht? | Wie bist du?
iq: Karim nói "Ich heiße" nghĩa là gì? | Tôi tên là | Tôi đến từ | Tôi sống ở
g: Nói tên: <b>Ich heiße …</b> hoặc <b>Ich bin …</b>. Hỏi tên: <b>Wie heißt du?</b> (bạn) / <b>Wie heißen Sie?</b> (ông, bà).
gt: Đại từ | heißen | sein
gt: ich | heiße | bin
gt: du | heißt | bist
gt: Sie | heißen | sind
x: fill: Ich ___ Anna. (tên là) | heiße | (heiße)
x: fill: Wie ___ du? | heißt | (heißt)
x: mc: Bạn hỏi tên một bà lớn tuổi. | Wie heißen Sie? | Wie heißt du? | Wer bist du?
x: ord: Ich heiße Karim. | Tôi tên là Karim.
x: tr: Mình tên là Anna. | Ich heiße Anna.
lt: Giới thiệu tên trong lớp
l: Lehrerin | Wie heißen Sie? | Bà tên là gì?
l: Karim | Ich heiße Karim Yildiz. | Tôi tên là Karim Yildiz.
lq: Họ của Karim là gì? | Yildiz | Karim | Anna
rt: Thẻ học viên
r: Thẻ học viên | Vorname: Anna. Nachname: Schulz. | Tên gọi: Anna. Họ: Schulz.
rq: Họ của Anna là Schulz. | R
rq: Tên gọi của Karim là Yildiz. | F
t: Anna | Ich bin Anna Schulz. Und du? | Tôi là Anna Schulz. Còn bạn?
ans: Giới thiệu tên và hỏi tên người khác. | Ich heiße … Und wie heißt du? | Dùng du với bạn, Sie với người lạ.
ld: Ich heiße Karim.
ld: Ich bin Anna Schulz.
ld: Wie heißt du?

## 1.C Woher kommst du?
goal: Nói quê quán và ngôn ngữ mình nói, dùng kommen aus và sprechen.
words: kommen; sprechen; aus; Land; Sprache; Deutschland; Österreich; Schweiz; Türkei; Polen
+w: v | - | kommen | | đến từ | Ich [komme] aus Polen. | Tôi đến từ Ba Lan.
+w: v | - | sprechen | | nói (ngôn ngữ) | Ich [spreche] Deutsch. | Tôi nói tiếng Đức.
+w: prep | - | aus | | từ (nơi xuất phát) | Wir kommen [aus] der Schweiz. | Chúng tôi đến từ Thụy Sĩ.
+w: n | das | Land | die Länder | đất nước | Deutschland ist ein [Land]. | Đức là một đất nước.
+w: n | die | Sprache | die Sprachen | ngôn ngữ | Meine [Sprache] ist Polnisch. | Tiếng mẹ đẻ của tôi là tiếng Ba Lan.
+w: n | das | Deutschland | - | nước Đức | Ich komme aus [Deutschland]. | Tôi đến từ nước Đức.
+w: n | die | Schweiz | - | Thụy Sĩ | Sie kommt aus der [Schweiz]. | Cô ấy đến từ Thụy Sĩ.
+w: n | die | Türkei | - | Thổ Nhĩ Kỳ | Er kommt aus der [Türkei]. | Anh ấy đến từ Thổ Nhĩ Kỳ.
ig: Quê quán và ngôn ngữ
i: Dana | Woher kommst du? | Bạn đến từ đâu?
i: Ali | Ich komme aus der Türkei. Und du? | Tôi đến từ Thổ Nhĩ Kỳ. Còn bạn?
i: Dana | Ich komme aus Polen. Ich spreche Polnisch und Deutsch. | Tôi đến từ Ba Lan. Tôi nói tiếng Ba Lan và tiếng Đức.
iq: Dana đến từ đâu? | Polen | Türkei | Schweiz
iq: Ali đến từ đâu? | Türkei | Polen | Österreich
g: <b>kommen aus</b> + nước: aus Polen, aus Deutschland. Trước <b>die Schweiz, die Türkei</b> dùng <b>aus der</b>.
gt: Đại từ | kommen | sprechen
gt: ich | komme | spreche
gt: du | kommst | sprichst
gt: er/sie | kommt | spricht
gt: Sie | kommen | sprechen
x: fill: Ich ___ aus Polen. | komme | (komme)
x: fill: Du ___ Deutsch. | sprichst | (sprichst)
x: fmc: Er kommt ___ der Türkei. | aus | in | von
x: mc: Bạn muốn nói bạn nói tiếng Việt. | Ich spreche Vietnamesisch. | Ich komme Vietnamesisch. | Ich bin Vietnamesisch.
x: ord: Woher kommst du? | Bạn đến từ đâu?
x: tr: Tôi nói tiếng Đức. | Ich spreche Deutsch.
lt: Hỏi quê quán lịch sự
l: Herr Yildiz | Woher kommen Sie, Frau Kern? | Bà đến từ đâu, bà Kern?
l: Frau Kern | Ich komme aus Österreich. | Tôi đến từ Áo.
lq: Bà Kern đến từ đâu? | Österreich | Deutschland | Schweiz
t: Dana | Ich komme aus Polen. Und wie heißt du? | Tôi đến từ Ba Lan. Còn bạn tên gì?
ans: Nói bạn đến từ đâu và bạn nói tiếng gì. | Ich komme aus … Ich spreche … | Mô hình: kommen aus + nước.
ld: Ich komme aus der Türkei.
ld: Ich spreche Polnisch und Deutsch.
ld: Woher kommst du?

## 1.D Das Alphabet
goal: Đọc bảng chữ cái và đánh vần tên bằng tiếng Đức.
words: Buchstabe; buchstabieren; Alphabet; wiederholen
+w: n | der | Buchstabe | die Buchstaben | chữ cái | Das ist ein [Buchstabe]. | Đây là một chữ cái.
+w: v | - | buchstabieren | | đánh vần | Können Sie das [buchstabieren]? | Bạn đánh vần được không?
+w: n | das | Alphabet | - | bảng chữ cái | Das deutsche [Alphabet] hat 26 Buchstaben. | Bảng chữ cái tiếng Đức có 26 chữ cái.
+w: v | - | wiederholen | | nhắc lại | Können Sie das bitte [wiederholen]? | Bạn nhắc lại được không?
ig: Đánh vần
i: Mia | Wie buchstabiert man Ihren Namen? | Tên bạn đánh vần thế nào?
i: Herr Yildiz | Y-I-L-D-I-Z. | Y-I-L-D-I-Z.
i: Mia | Danke. Können Sie das bitte wiederholen? | Cảm ơn. Bạn nhắc lại được không?
iq: Mia hỏi gì? | cách đánh vần tên | số điện thoại | ngày sinh
iq: Yildiz đánh vần thế nào? | Y-I-L-D-I-Z | Y-L-I-D-I-Z | I-Y-L-D-Z-I
g: <b>Chữ cái tiếng Đức</b> có thêm ä, ö, ü và ß (eszett). Đọc: a (a), b (be), c (tse), d (de), e (e), f (ef), g (ge), h (ha), i (i), j (jot), k (ka), l (el), m (em), n (en), o (o), p (pe), q (ku), r (er), s (es), t (te), u (u), v (fau), w (we), x (iks), y (üpsilon), z (tsett).
x: mc: Mia cần làm gì để hiểu tên? | Đánh vần | Viết số | Hát bài hát
x: fill: Können Sie das ___? (nhắc lại) | wiederholen | (wiederholen)
x: tr: Bạn đánh vần từ đó được không? | Können Sie das buchstabieren?
x: ord: Können Sie das buchstabieren? | Bạn đánh vần từ đó được không?
lt: Đánh vần tên khi nói chuyện
l: Mia | Wie buchstabiert man das? | Đánh vần từ đó thế nào?
l: Karim | A-N-N-A. | A-N-N-A.
lq: Karim đánh vần tên gì? | ANNA | ANNE | NANA
t: Karim | Ich buchstabiere: K-A-R-I-M. | Tôi đánh vần: K-A-R-I-M.
ans: Đánh vần tên mình và hỏi người khác nhắc lại. | Ich buchstabiere … Können Sie das wiederholen? | Dùng khi nghe không rõ.
ld: Können Sie das bitte wiederholen?
ld: Ich buchstabiere: K-A-R-I-M.
ld: Wie buchstabiert man das?

## 1.E Visitenkarten und Formulare
goal: Đọc danh thiếp và điền mẫu đăng ký: tên, họ, nơi ở, quốc gia.
words: Straße; Stadt; Land; Adresse; Formular; ausfüllen; Visitenkarte
+w: n | die | Straße | die Straßen | đường | Ich wohne in der [Straße] Lindenweg. | Tôi sống ở đường Lindenweg.
+w: n | die | Stadt | die Städte | thành phố | Berlin ist eine große [Stadt]. | Berlin là một thành phố lớn.
+w: n | das | Land | die Länder | đất nước | Österreich ist ein [Land]. | Áo là một đất nước.
+w: n | die | Adresse | die Adressen | địa chỉ | Meine [Adresse] ist neu. | Địa chỉ của tôi là mới.
+w: n | das | Formular | die Formulare | mẫu đơn | Das [Formular] ist leer. | Mẫu đơn còn trống.
+w: n | die | Visitenkarte | die Visitenkarten | danh thiếp | Hier ist meine [Visitenkarte]. | Đây là danh thiếp của tôi.
+w: v | - | ausfüllen | | điền (mẫu đơn) | Bitte [füllen] Sie das Formular aus. | Vui lòng điền mẫu đơn.
ig: Danh thiếp và mẫu đơn
i: Anna | Hier ist meine Visitenkarte. | Đây là danh thiếp của tôi.
i: Herr Yildiz | Danke. Sie wohnen in Wien? | Cảm ơn. Bạn sống ở Wien à?
i: Anna | Ja, in der Lindenstraße 4. | Vâng, ở số 4 đường Lindenstraße.
iq: Trên danh thiếp có gì? | Name und Adresse | Essen und Trinken | Das Wetter
iq: Anna sống ở thành phố nào? | Wien | Berlin | Zürich
g: Trên mẫu đơn: <b>Vorname</b> (tên gọi), <b>Nachname</b> (họ), <b>Straße</b> (đường), <b>Stadt</b> (thành phố), <b>Land</b> (quốc gia).
x: mc: "Ich wohne in der Straße" nghĩa là? | Tôi sống ở đường … | Tôi đến từ đường … | Tôi tên là đường …
x: fill: Ich wohne in der ___ (đường) | Lindenstraße | (Lindenstraße)
x: fill: Bitte ___ Sie das Formular aus. | füllen | (füllen)
x: tr: Đây là danh thiếp của tôi. | Hier ist meine Visitenkarte.
x: ord: Mein Vorname ist Anna. | Tên gọi của tôi là Anna.
lt: Điền mẫu đăng ký
l: Beamtin | Ihr Nachname, bitte? | Họ của bạn là gì?
l: Anna | Schulz. | Schulz.
lq: Nhân viên hỏi gì trước? | Nachname | Telefonnummer | Geburtstag
rt: Mẫu nhỏ
r: Mẫu đăng ký | Vorname: Anna. Nachname: Schulz. Stadt: Wien. Land: Österreich. | Tên gọi: Anna. Họ: Schulz. Thành phố: Wien. Quốc gia: Áo.
rq: Anna sống ở Österreich. | R
rq: Anna đến từ Deutschland. | F
t: Anna | Ich wohne in Wien in Österreich. | Tôi sống ở Wien, Áo.
ans: Điền thông tin cá nhân vào mẫu. | Mein Vorname ist … Ich wohne in … | Vorname và Nachname là hai mục khác nhau.
ld: Ich wohne in Wien in Österreich.
ld: Hier ist meine Visitenkarte.
ld: Bitte füllen Sie das Formular aus.

#W 2 | Lektion 2 · Familie und Zahlen | Hỏi thăm, gia đình, tình trạng hôn nhân, số đếm và số điện thoại.

## 2.A Wie geht's?
goal: Hỏi thăm và trả lời về sức khoẻ, dùng du và Sie.
words: gehen; gut; super; Danke; Ihnen; dir
+w: v | - | gehen | | đi; (sức khoẻ) ra sao | Wie [geht] es dir? | Bạn thế nào?
+w: adj | - | gut | | tốt | Danke, [gut]. | Cảm ơn, khoẻ.
+w: adj | - | super | | tuyệt | Das ist [super]! | Tuyệt!
+w: pron | - | Ihnen | | ông/bà (tân ngữ) | Wie geht es [Ihnen]? | Ông/bà thế nào?
+w: pron | - | dir | | bạn (tân ngữ) | Wie geht es [dir]? | Bạn thế nào?
ig: Hỏi thăm
i: Jonas | Hallo, wie geht's? | Chào, khoẻ không?
i: Mia | Danke, gut. Und dir? | Cảm ơn, khoẻ. Còn bạn?
i: Jonas | Na ja, es geht. | Cũng tạm được.
iq: Mia trả lời thế nào? | Danke, gut. | Auf Wiedersehen. | Guten Abend.
iq: Jonas nói "Na ja, es geht" nghĩa là? | Cũng tạm được | Rất tốt | Tạm biệt
g: Hỏi bạn: <b>Wie geht es dir?</b> / <b>Wie geht's?</b>. Hỏi lịch sự: <b>Wie geht es Ihnen?</b> Trả lời: <b>Danke, gut.</b> / <b>Super.</b> / <b>Na ja, es geht.</b>
gt: Hỏi | du | Sie
gt: Câu hỏi | Wie geht es dir? | Wie geht es Ihnen?
gt: Đại từ | dir | Ihnen
x: mc: Bạn hỏi một bà lớn tuổi "Khoẻ không?". | Wie geht es Ihnen? | Wie geht es dir? | Wie heißt du?
x: fill: Wie ___ es dir? | geht | (geht)
x: tr: Khoẻ không? (bạn) | Wie geht es dir?
x: ord: Danke, gut. | Cảm ơn, khoẻ.
lt: Hỏi thăm đồng nghiệp
l: Herr Kaya | Guten Morgen, Frau Berg. Wie geht es Ihnen? | Chào bà Berg, bà khoẻ không?
l: Frau Berg | Danke, sehr gut. Und Ihnen? | Cảm ơn, rất khoẻ. Còn ông?
lq: Bà Berg trả lời thế nào? | Danke, sehr gut. | Ach, nicht so gut. | Guten Abend.
t: Mia | Wie geht's? – Super! | Khoẻ không? – Tuyệt!
ans: Hỏi thăm và trả lời về sức khoẻ. | Wie geht es dir? – Danke, gut. | Dùng du với bạn, Sie với người lạ.
ld: Wie geht es dir?
ld: Danke, sehr gut. Und Ihnen?
ld: Na ja, es geht.

## 2.B Wer ist das?
goal: Giới thiệu người thân và hỏi ai là ai, dùng mein/dein/Ihr.
words: Familie; Mutter; Vater; Schwester; Bruder; Sohn; Tochter; Oma; Opa
+w: n | die | Familie | die Familien | gia đình | Meine [Familie] wohnt in Wien. | Gia đình tôi sống ở Wien.
+w: n | die | Mutter | die Mütter | mẹ | [Meine Mutter] ist Ärztin. | Mẹ tôi là bác sĩ.
+w: n | der | Vater | die Väter | bố | [Mein Vater] ist Lehrer. | Bố tôi là giáo viên.
+w: n | die | Schwester | die Schwestern | chị/em gái | [Meine Schwester] heißt Lena. | Em gái tôi tên Lena.
+w: n | der | Bruder | die Brüder | anh/em trai | [Mein Bruder] ist klein. | Em trai tôi còn nhỏ.
+w: n | die | Oma | die Omas | bà | [Meine Oma] wohnt in Graz. | Bà tôi sống ở Graz.
+w: n | der | Opa | die Opas | ông | [Mein Opa] kommt aus Polen. | Ông tôi đến từ Ba Lan.
+w: n | die | Tochter | die Töchter | con gái | Herr Kaya hat eine [Tochter]. | Ông Kaya có một con gái.
+w: n | der | Sohn | die Söhne | con trai | Frau Berg hat einen [Sohn]. | Bà Berg có một con trai.
ig: Gia đình
i: Lena | Wer ist das auf dem Foto? | Ai trong ảnh vậy?
i: Jonas | Das ist meine Oma. Und das ist mein Opa. | Đó là bà tôi. Còn đó là ông tôi.
i: Lena | Wohnt deine Familie in Wien? | Gia đình bạn sống ở Wien à?
iq: Ai trong ảnh là bà của Jonas? | Oma | Mutter | Tochter
iq: Jonas nói "Opa" nghĩa là gì? | Ông | Bà | Con trai
g: <b>mein</b> (của tôi), <b>dein</b> (của bạn), <b>Ihr</b> (của ông/bà). Đuôi đổi theo giống từ: der/das → mein; die → meine. Số nhiều luôn là meine.
gt: Đại từ | der/das | die | số nhiều
gt: ich | mein | meine | meine
gt: du | dein | deine | deine
gt: Sie | Ihr | Ihre | Ihre
x: fill: Das ist ___ Mutter. (của tôi) | meine | (meine)
x: fill: Wer ist ___ Vater? (của bạn) | dein | (dein)
x: mc: Hỏi bà Berg "Đây có phải con gái của bà không?" | Ist das Ihre Tochter? | Ist das deine Tochter? | Ist das mein Sohn?
x: art: Vater | der
x: tr: Đây là em trai tôi. | Das ist mein Bruder.
lt: Giới thiệu người thân
l: Lena | Das ist meine Schwester. Sie heißt Mira. | Đây là em gái tôi. Con bé tên Mira.
l: Jonas | Und wer ist das? | Còn người đó là ai?
lq: Em gái của Lena tên gì? | Mira | Oma | Lehrer
t: Lena | Meine Familie ist klein. Wir sind vier Personen. | Gia đình tôi nhỏ. Chúng tôi có bốn người.
ans: Giới thiệu người thân và hỏi ai là ai. | Das ist mein/meine … | Đổi mein → meine theo giống từ.
ld: Das ist meine Oma.
ld: Das ist mein Opa.
ld: Meine Familie ist klein.

## 2.C Personalien
goal: Điền thông tin cá nhân: tình trạng hôn nhân, con cái, nơi sinh và nơi ở.
words: Geburtsort; Wohnort; Familienstand; verheiratet; ledig; geschieden; verwitwet; Telefonnummer
+w: n | der | Geburtsort | die Geburtsorte | nơi sinh | Mein [Geburtsort] ist Graz. | Nơi sinh của tôi là Graz.
+w: n | der | Wohnort | die Wohnorte | nơi ở | Mein [Wohnort] ist Wien. | Nơi ở của tôi là Wien.
+w: n | der | Familienstand | - | tình trạng hôn nhân | Der [Familienstand] steht im Formular. | Tình trạng hôn nhân có trong mẫu đơn.
+w: adj | - | ledig | | độc thân | Ich bin [ledig]. | Tôi độc thân.
+w: adj | - | verheiratet | | đã kết hôn | Sie ist [verheiratet]. | Cô ấy đã kết hôn.
+w: adj | - | geschieden | | đã ly hôn | Er ist [geschieden]. | Anh ấy đã ly hôn.
+w: n | die | Telefonnummer | die Telefonnummern | số điện thoại | Meine [Telefonnummer] ist 0664 1234. | Số điện thoại của tôi là 0664 1234.
ig: Thông tin cá nhân
i: Beamtin | Sind Sie verheiratet? | Bà đã kết hôn chưa?
i: Frau Berg | Nein, ich bin geschieden. Ich habe einen Sohn. | Không, tôi đã ly hôn. Tôi có một con trai.
i: Beamtin | Und wo sind Sie geboren? | Còn bà sinh ở đâu?
iq: Bà Berg có tình trạng hôn nhân gì? | geschieden | ledig | verheiratet
iq: Bà Berg có mấy con? | einen Sohn | zwei Töchter | keine Kinder
g: Hỏi: <b>Sind Sie verheiratet?</b> Trả lời: <b>Ja, ich bin verheiratet.</b> / <b>Nein, ich bin ledig / geschieden / verwitwet.</b>
g: Hỏi nơi sinh: <b>Wo sind Sie geboren?</b> Trả lời: <b>Ich bin in Graz geboren.</b>
x: mc: Mục "Familienstand" trong mẫu đơn hỏi gì? | Tình trạng hôn nhân | Số điện thoại | Nơi sinh
x: fill: Ich bin ___. (đã kết hôn) | verheiratet | (verheiratet)
x: tr: Tôi sinh ở Graz. | Ich bin in Graz geboren.
x: ord: Ich bin ledig. | Tôi độc thân.
lt: Điền mẫu đăng ký
l: Beamtin | Wo wohnen Sie? | Bà sống ở đâu?
l: Herr Kaya | Ich wohne in Wien. | Tôi sống ở Wien.
lq: Ông Kaya sống ở đâu? | Wien | Graz | Berlin
rt: Thông tin
r: Mẫu đăng ký | Geburtsort: Graz. Wohnort: Wien. Familienstand: ledig. | Nơi sinh: Graz. Nơi ở: Wien. Tình trạng hôn nhân: độc thân.
rq: Người này sinh ở Wien. | F
rq: Người này độc thân. | R
t: Herr Kaya | Ich bin ledig und wohne in Wien. | Tôi độc thân và sống ở Wien.
ans: Nói tình trạng hôn nhân, nơi sinh và nơi ở. | Ich bin ledig. Ich wohne in … | Chia đúng: ich bin verheiratet.
ld: Sind Sie verheiratet?
ld: Ich bin ledig und wohne in Wien.
ld: Ich bin in Graz geboren.

## 2.D Zahlen und Telefonnummern
goal: Đọc số đếm và số điện thoại, dùng haben và sein.
words: haben; null; zwei; zehn; zwölf; zwanzig
+w: v | - | haben | | có | Ich [habe] zwei Kinder. | Tôi có hai con.
+w: num | - | null | | 0 | Die Nummer beginnt mit [null]. | Số bắt đầu bằng số 0.
+w: num | - | zwölf | | 12 | Ich habe [zwölf] Bücher. | Tôi có 12 cuốn sách.
+w: num | - | zwanzig | | 20 | Das kostet [zwanzig] Euro. | Cái này giá 20 euro.
ig: Số và số điện thoại
i: Mia | Wie ist deine Telefonnummer? | Số điện thoại của bạn là gì?
i: Jonas | Null, eins, sieben, sechs, vier, zwölf. | Không, một, bảy, sáu, bốn, mười hai.
i: Mia | Hast du Geschwister? | Bạn có anh chị em không?
iq: Số điện thoại của Jonas bắt đầu bằng số mấy? | 0 (null) | 2 (zwei) | 9 (neun)
iq: "zwölf" nghĩa là số mấy? | 12 | 20 | 2
g: Số đếm 0–20: null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf, dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn, zwanzig.
gt: Đại từ | haben | sein
gt: ich | habe | bin
gt: du | hast | bist
gt: er/sie | hat | ist
gt: wir | haben | sind
x: fill: Ich ___ zwei Kinder. | habe | (habe)
x: fill: Du ___ Lehrer. | bist | (bist)
x: mc: "Ich habe zehn Euro." nghĩa là gì? | Tôi có 10 euro. | Tôi là 10 euro. | Tôi sống ở 10 euro.
x: tr: Số điện thoại của tôi là 0664 1234. | Meine Telefonnummer ist 0664 1234.
x: ord: Ich habe zwei Kinder. | Tôi có hai con.
lt: Đọc số điện thoại
l: Mia | Ihre Telefonnummer, bitte? | Số điện thoại của bạn?
l: Herr Kaya | Null-sechs-sechs-vier, eins-zwei-drei-vier. | 0664 1234.
lq: Số điện thoại của ông Kaya bắt đầu bằng gì? | null-sechs-sechs-vier | eins-zwei | zwanzig
t: Mia | Meine Nummer ist null-sechs-vier-zwei. | Số của tôi là 0642.
ans: Đọc số điện thoại và số lượng đồ vật. | Meine Telefonnummer ist … | Đọc từng chữ số.
ld: Ich habe zwei Kinder.
ld: Meine Telefonnummer ist 0664 1234.
ld: Das kostet zwanzig Euro.
## 1.F Film · Folge 1: Ein Kaffee in Wien
goal: Xem đoạn phim ngắn về hai người gặp nhau ở quán cà phê; nhận biết chào hỏi, tên và quê quán qua hình ảnh.
words: Café; Gast; Kellnerin; Kaffee; Freund
+w: n | das | Café | die Cafés | quán cà phê | Wir treffen uns im [Café]. | Chúng tôi gặp nhau ở quán cà phê.
+w: n | der | Gast | die Gäste | khách | Der [Gast] bestellt einen Tee. | Khách gọi một ly trà.
+w: n | die | Kellnerin | die Kellnerinnen | nữ phục vụ | Die [Kellnerin] bringt den Kaffee. | Cô phục vụ mang cà phê đến.
+w: n | der | Kaffee | die Kaffees | cà phê | Ein [Kaffee], bitte. | Một cà phê, làm ơn.
+w: n | der | Freund | die Freunde | bạn (nam) | Das ist mein [Freund] Karim. | Đây là bạn tôi Karim.
ig: Folge 1 · Scene A–C
i: Anna | Hallo! Ich bin Anna. Und du? | Chào! Tôi là Anna. Còn bạn?
i: Karim | Ich heiße Karim. Ich komme aus Istanbul. | Tôi tên Karim. Tôi đến từ Istanbul.
i: Kellnerin | Was möchten Sie trinken? | Hai bạn muốn uống gì?
i: Anna | Einen Kaffee, bitte. Und für ihn einen Tee. | Cho tôi một cà phê, làm ơn. Và cho anh ấy một trà.
i: Karim | Danke, Anna. Woher kommst du? | Cảm ơn, Anna. Bạn đến từ đâu?
i: Anna | Ich komme aus Graz. Ich spreche Deutsch und Englisch. | Tôi đến từ Graz. Tôi nói tiếng Đức và tiếng Anh.
iq: Karim đến từ đâu? | Istanbul | Graz | Wien
iq: Anna gọi đồ uống gì? | Kaffee | Tee | Wasser
iq: Anna nói được mấy ngôn ngữ trong đoạn này? | Hai (Đức, Anh) | Một | Ba
g: Đoạn phim dùng <b>du</b> giữa bạn bè (Hallo! Und du?) và <b>Sie</b> với nhân viên phục vụ (Was möchten Sie trinken?).
x: mc: Bạn chào nhân viên trong quán cà phê. | Guten Tag! | Gute Nacht! | Tschüss!
x: mc: Anna hỏi Karim "Bạn đến từ đâu?" bằng câu nào? | Woher kommst du? | Wie heißt du? | Wer bist du?
x: fill: Ich ___ einen Kaffee. (gọi, lịch sự) | möchte | (möchte)
x: tr: Bạn đến từ đâu? (thân mật) | Woher kommst du?
x: tr: Cho tôi một cà phê, làm ơn. | Einen Kaffee, bitte.
lt: Hỏi và trả lời trong quán
l: Karim | Hallo, ist hier frei? | Chào, chỗ này còn trống không?
l: Anna | Ja, bitte. Setz dich! | Có, mời bạn ngồi!
lq: Anna mời Karim làm gì? | ngồi xuống | đi về | trả tiền
rt: Ghi chú phim
r: Scene C | Karim sitzt am Tisch und trinkt seinen Tee. | Karim ngồi bên bàn và uống trà.
rq: Karim đang ngồi bên bàn. | R
rq: Anna đang nấu ăn trong bếp. | F
t: Karim | Danke, das ist nett. Ich heiße Karim. | Cảm ơn, bạn tốt quá. Tôi tên là Karim.
ans: Kể lại đoạn phim: ai, đến từ đâu, gọi gì. | Anna kommt aus Graz. Karim kommt aus Istanbul. | Dùng ngôi thứ ba: er/sie kommt, er/sie trinkt.

## 1.G Landeskunde · Grüße in drei Ländern
goal: Biết cách chào và tạm biệt ở Đức, Áo và Thụy Sĩ; nhận ra từ khác vùng.
words: Gruß; Abschied; Region
+w: n | der | Gruß | die Grüße | lời chào | Ein freundlicher [Gruß]! | Lời chào thân thiện!
+w: n | der | Abschied | die Abschiede | lời tạm biệt | Zum [Abschied] winken wir. | Khi chia tay chúng tôi vẫy tay.
+w: n | die | Region | die Regionen | vùng | In dieser [Region] spricht man Bairisch. | Ở vùng này người ta nói tiếng Bavaria.
ig: Chào hỏi theo vùng
i: Ben | Wie sagt man Guten Tag in Österreich? | Ở Áo người ta chào "Guten Tag" thế nào?
i: Lukas | Man sagt oft "Servus" – auch zum Abschied. | Người ta hay nói "Servus", cả khi tạm biệt.
i: Ben | Und in der Schweiz? | Còn ở Thụy Sĩ thì sao?
i: Lukas | Dort sagt man "Grüezi" oder "Tschüss". | Ở đó người ta nói "Grüezi" hoặc "Tschüss".
iq: Người Áo hay dùng từ nào để chào? | Servus | Moin | Grüezi
iq: Ở Thụy Sĩ người ta chào bằng từ nào? | Grüezi | Servus | Grüß Gott
g: <b>Đức</b>: Guten Tag, Hallo, Tschüss (khắp nơi); <b>Bắc Đức</b>: Moin; <b>Áo, Bavaria</b>: Grüß Gott, Servus; <b>Thụy Sĩ</b>: Grüezi, Tschüss.
x: mc: Ở miền Bắc nước Đức, người ta hay chào bằng từ nào? | Moin | Servus | Grüezi
x: mc: "Grüß Gott" là lời chào thường thấy ở đâu? | Áo và Bavaria | Bắc Đức | Thụy Sĩ
x: fill: In Österreich sagt man oft "___". (Servus) | Servus | (Servus)
x: tr: Chào buổi sáng (lịch sự) | Guten Morgen
lt: Chọn lời chào phù hợp
l: Ben | Ich fahre nach Wien. Was sage ich zum Abschied? | Tôi đi Wien. Tôi nói gì khi tạm biệt?
l: Lukas | Sag einfach "Servus"! | Cứ nói "Servus"!
lq: Ben nên nói gì ở Wien khi tạm biệt? | Servus | Moin | Grüezi
rt: Bảng vùng
r: Bảng chào | Norddeutschland: Moin. Österreich: Servus. Schweiz: Grüezi. | Bắc Đức: Moin. Áo: Servus. Thụy Sĩ: Grüezi.
rq: Ở Áo, người ta chào bằng "Grüezi". | F
rq: Ở Thụy Sĩ, người ta chào bằng "Grüezi". | R
t: Ben | Auf Wiedersehen in Wien! Servus! | Tạm biệt ở Wien nhé! Servus!
ans: Nêu hai cách chào khác nhau và nơi dùng. | Moin – Norddeutschland. Servus – Österreich. | Lịch sự với người lạ, thân mật với bạn.

## 1.H Kommunikation · Begrüßen, verabschieden, fragen
goal: Ôn các mẫu câu giao tiếp của bài: chào, tạm biệt, hỏi và trả lời tên, quê quán, ngôn ngữ.
words: Begrüßung; Verabschiedung
+w: n | die | Begrüßung | die Begrüßungen | sự chào hỏi | Die [Begrüßung] ist kurz. | Lời chào rất ngắn.
+w: n | die | Verabschiedung | die Verabschiedungen | sự tạm biệt | Die [Verabschiedung] ist freundlich. | Lời tạm biệt rất thân thiện.
g: <b>CHÀO</b>: Hallo! / Guten Morgen, Frau Kern. / Guten Tag, Herr Yildiz. / Freut mich! (Rất vui được gặp)
g: <b>TẠM BIỆT</b>: Auf Wiedersehen. / Tschüss! / Gute Nacht.
g: <b>TÊN</b>: Wie heißen Sie? – Ich heiße Anna. / Wie heißt du? – Ich bin Karim.
g: <b>QUÊ QUÁN</b>: Woher kommen Sie? – Ich komme aus Polen. / Woher kommst du? – Aus der Türkei.
g: <b>NGÔN NGỮ</b>: Was sprichst du? – Ich spreche Deutsch und ein bisschen Englisch.
gt: Câu hỏi | Bạn (du) | Ông/bà (Sie)
gt: Tên | Wie heißt du? | Wie heißen Sie?
gt: Quê quán | Woher kommst du? | Woher kommen Sie?
gt: Ngôn ngữ | Was sprichst du? | Was sprechen Sie?
x: mc: Người lạ hỏi tên bạn lịch sự: | Wie heißen Sie? | Wie heißt du? | Wer bist du?
x: mc: Chọn câu trả lời cho "Woher kommst du?" | Ich komme aus Polen. | Ich heiße Polen. | Ich spreche Polen.
x: fill: Was ___ du? (nói) | sprichst | (sprichst)
x: ord: Freut mich! | Rất vui được gặp!
lt: Hội thoại ngắn
l: Lena | Guten Tag, Herr Weber. Freut mich! | Chào ông Weber. Rất vui được gặp!
l: Herr Weber | Freut mich auch, Lena. Woher kommen Sie? | Tôi cũng vậy, Lena. Cô đến từ đâu?
lq: Ông Weber hỏi Lena điều gì? | Quê quán | Tên tuổi | Số điện thoại
t: Lena | Ich komme aus Polen. Ich spreche Polnisch und Deutsch. | Tôi đến từ Ba Lan. Tôi nói tiếng Ba Lan và tiếng Đức.
ans: Hỏi tên, quê quán và ngôn ngữ của người đối diện. | Wie heißen Sie? / Woher kommen Sie? / Was sprechen Sie? | Chọn du hoặc Sie đúng với người nghe.

## 1.I Spiel · Buchstabenspiel
goal: Chơi đoán từ bằng cách đánh vần; luyện các chữ cái đặc biệt (ä, ö, ü, ß).
words: Spiel; Wort; raten
+w: n | das | Spiel | die Spiele | trò chơi | Das [Spiel] beginnt jetzt. | Trò chơi bắt đầu ngay bây giờ.
+w: n | das | Wort | die Wörter | từ | Das [Wort] ist schwer. | Từ này khó.
+w: v | - | raten | | đoán | Kannst du das Wort [raten]? | Bạn đoán được từ này không?
ig: Chơi đánh vần
i: Mia | Ich habe ein Wort: S-C-H-Ö-N. | Tôi có một từ: S-C-H-Ö-N.
i: Karim | Schön! Das heißt "đẹp". | Schön! Nghĩa là "đẹp".
i: Mia | Richtig! Jetzt du. | Đúng rồi! Giờ đến bạn.
iq: Mia đánh vần từ gì? | schön | Tschüss | Danke
iq: Chữ "ö" đọc gần giống gì? | ô có chấm | o không chấm | e
x: mc: Chữ ß trong tiếng Đức gọi là gì? | Eszett | Umlaut | Alphabet
x: mc: "schön" nghĩa là gì? | đẹp | to | nhỏ
x: fill: Das ist ein ___. (chữ cái) | Buchstabe | (Buchstabe)
x: tr: Chơi đoán từ với tôi. | Spielen wir ein Ratespiel.
lt: Đánh vần và đoán từ
l: Karim | Ist das "Gruß"? | Có phải là "Gruß" không?
l: Mia | Ja, richtig! Buchstabiere es. | Đúng rồi! Đánh vần đi.
lq: Từ đang đoán là gì? | Gruß | Tschüss | Danke
t: Karim | Ich buchstabiere: G-R-U-S-S. | Tôi đánh vần: G-R-U-S-S.
ans: Đánh vần và đoán từ. | Ich buchstabiere … / Ist das …? | Ghi nhớ chữ ß (eszett) và các umlaut.

## 1.J Projekt · Meine Visitenkarte
goal: Làm danh thiếp cho chính mình và đổi cho bạn học để đọc.
words: Projekt; Partner; austauschen
+w: n | das | Projekt | die Projekte | dự án | Das [Projekt] ist lustig. | Dự án này vui.
+w: n | der | Partner | die Partner | bạn cặp đôi | Mein [Partner] heißt Karim. | Bạn cùng cặp của tôi tên Karim.
+w: v | - | austauschen | | đổi (cho nhau) | Wir [tauschen] die Karten aus. | Chúng tôi đổi danh thiếp cho nhau.
ig: Các bước làm danh thiếp
i: Lehrerin | Schreiben Sie: Name, Adresse, Land. | Viết: tên, địa chỉ, quốc gia.
i: Anna | Ich schreibe: Anna Schulz, Wien, Österreich. | Tôi viết: Anna Schulz, Wien, Österreich.
i: Lehrerin | Gut. Tauschen Sie die Karten mit Ihrem Partner aus. | Tốt. Đổi danh thiếp với bạn cặp.
iq: Bước đầu tiên khi làm danh thiếp là gì? | Viết tên và địa chỉ | Đổi danh thiếp | Chụp ảnh
iq: Bạn đổi danh thiếp với ai? | mit Ihrem Partner | mit dem Lehrer allein | mit niemandem
g: Danh thiếp thường có: <b>Name</b>, <b>Adresse</b> (Straße, Stadt), <b>Land</b>, <b>Telefonnummer</b>, <b>E-Mail</b>.
x: mc: Trên danh thiếp không thể thiếu gì? | Name | Hobby | Lieblingsessen
x: fill: Tauschen Sie die ___ aus. | Karten | (Karten)
x: tr: Đổi danh thiếp với bạn cặp. | Tauschen Sie die Karten mit Ihrem Partner aus.
lt: Hỏi bạn cặp
l: Anna | Wie heißt du? | Bạn tên gì?
l: Karim | Ich heiße Karim. Ich wohne in Berlin. | Tôi tên Karim. Tôi sống ở Berlin.
lq: Karim sống ở đâu? | Berlin | Wien | Graz
t: Anna | Danke, Karim! Ich habe deine Karte. | Cảm ơn Karim! Tôi đã nhận danh thiếp của bạn.
ans: Viết danh thiếp và đọc danh thiếp của bạn. | Ich wohne in … / Hier ist meine Karte. | Điền đủ 4 mục: tên, đường, thành phố, quốc gia.

## 1.K Lernziele · Ich kann jetzt …
goal: Tự kiểm tra: chào hỏi, giới thiệu tên, quê quán, đánh vần, điền mẫu đăng ký.
words: können; kennen
+w: v | - | können | | có thể | Ich [kann] meinen Namen buchstabieren. | Tôi có thể đánh vần tên mình.
+w: v | - | kennen | | biết (người, nơi) | Ich [kenne] Wien. | Tôi biết Wien.
g: Mục tiêu bài 1: chào và tạm biệt; giới thiệu tên và quê quán; đánh vần; điền danh thiếp và mẫu đăng ký; hỏi lịch sự.
x: mc: Bạn muốn nói "Tôi có thể đánh vần tên mình." | Ich kann meinen Namen buchstabieren. | Ich kenne meinen Namen. | Ich heiße buchstabieren.
x: mc: Hỏi tên một bà lớn tuổi, dùng: | Wie heißen Sie? | Wie heißt du? | Wer heißt du?
x: fill: Ich ___ aus Polen. (đến từ) | komme | (komme)
x: tr: Tôi đến từ Áo. | Ich komme aus Österreich.
x: ord: Ich wohne in Wien. | Tôi sống ở Wien.
lt: Tự kiểm tra
l: Lehrerin | Was können Sie jetzt? | Bây giờ bạn làm được gì?
l: Anna | Ich kann mich vorstellen und buchstabieren. | Tôi có thể giới thiệu bản thân và đánh vần.
lq: Anna làm được gì? | giới thiệu và đánh vần | làm bánh | đi du lịch
ans: Tự trả lời 3 câu: tên, quê quán, đánh vần. | Ich heiße … Ich komme aus … Ich kann buchstabieren. | Nếu chưa chắc, quay lại buổi tương ứng.

## 2.E Film · Folge 2: Das Familienfoto
goal: Xem đoạn phim về bức ảnh gia đình; nói ai là ai trong ảnh.
words: Foto; zeigen; Bild
+w: n | das | Foto | die Fotos | ảnh | Das [Foto] ist sehr schön. | Bức ảnh này rất đẹp.
+w: v | - | zeigen | | cho xem | Ich [zeige] dir meine Familie. | Tôi cho bạn xem gia đình tôi.
+w: n | das | Bild | die Bilder | tranh, hình | Das [Bild] hängt im Flur. | Bức tranh treo ở hành lang.
ig: Folge 2 · Ein Foto
i: Mira | Schau mal, das ist mein Foto. | Nhìn này, đây là ảnh của tôi.
i: Karim | Wer ist das neben dir? | Ai ở bên cạnh bạn vậy?
i: Mira | Das ist meine Mutter. Und das ist mein Bruder. | Đó là mẹ tôi. Còn đó là em trai tôi.
i: Karim | Wohnt ihr alle in Graz? | Mọi người đều sống ở Graz à?
i: Mira | Nein, mein Bruder wohnt in Wien. | Không, em trai tôi sống ở Wien.
iq: Ai đứng cạnh Mira? | Mutter | Vater | Oma
iq: Em trai của Mira sống ở đâu? | Wien | Graz | Istanbul
g: Khi giới thiệu người trong ảnh, dùng <b>das ist + mein/meine + người</b>: Das ist meine Mutter. / Das ist mein Bruder.
x: mc: Mira nói "Schau mal" nghĩa là gì? | Nhìn này | Chào buổi sáng | Tạm biệt
x: fill: Das ist mein ___. (anh/em trai) | Bruder | (Bruder)
x: tr: Đây là mẹ tôi. | Das ist meine Mutter.
x: ord: Das ist mein Bruder. | Đây là em trai tôi.
lt: Hỏi về ảnh
l: Karim | Wer ist das? | Đó là ai vậy?
l: Mira | Das ist meine Oma. | Đó là bà tôi.
lq: Mira giới thiệu ai? | Oma | Opa | Tochter
rt: Ghi chú ảnh
r: Ảnh gia đình | Mutter, Bruder, Oma. | Mẹ, em trai, bà.
rq: Trong ảnh có bà. | R
rq: Trong ảnh không có mẹ. | F
t: Karim | Das ist eine schöne Familie. | Đây là một gia đình đẹp.
ans: Giới thiệu hai người trong ảnh. | Das ist meine … / Das ist mein … | Đổi mein/meine theo giống của từ.

## 2.F Landeskunde · Städte und Hauptstädte
goal: Biết các thủ đô của Đức, Áo, Thụy Sĩ và vị trí các thành phố lớn.
words: Hauptstadt; Großstadt; Norden; Süden
+w: n | die | Hauptstadt | die Hauptstädte | thủ đô | Berlin ist die [Hauptstadt]. | Berlin là thủ đô.
+w: n | die | Großstadt | die Großstädte | thành phố lớn | Hamburg ist eine [Großstadt]. | Hamburg là một thành phố lớn.
+w: n | der | Norden | - | phía Bắc | Kiel liegt im [Norden]. | Kiel nằm ở phía Bắc.
+w: n | der | Süden | - | phía Nam | München liegt im [Süden]. | München nằm ở phía Nam.
ig: Bản đồ ba nước
i: Ben | Ist Wien die Hauptstadt von Österreich? | Wien có phải là thủ đô của Áo không?
i: Lukas | Ja. Und Bern ist die Hauptstadt der Schweiz. | Đúng vậy. Còn Bern là thủ đô của Thụy Sĩ.
i: Ben | Und Hamburg? Liegt das im Norden? | Còn Hamburg? Nó nằm ở phía Bắc à?
i: Lukas | Ja, Hamburg liegt im Norden von Deutschland. | Đúng, Hamburg nằm ở phía Bắc nước Đức.
iq: Thủ đô của Áo là gì? | Wien | Graz | Salzburg
iq: Hamburg nằm ở đâu? | Norden | Süden | Osten
g: <b>die Hauptstadt von + Land</b> (Hauptstadt von Österreich); <b>die Hauptstadt der Schweiz</b> (giống nữ dùng der). Vị trí: <b>im Norden / im Süden</b>.
x: mc: Berlin ist die Hauptstadt von: | Deutschland | Österreich | Schweiz
x: mc: München liegt im: | Süden | Norden | Westen
x: fill: Bern ist die Hauptstadt ___ Schweiz. | der | (der)
x: tr: Hamburg liegt im Norden. | Hamburg liegt im Norden.
lt: Hỏi vị trí trên bản đồ
l: Ben | Wo liegt Zürich? | Zürich nằm ở đâu?
l: Lukas | Zürich liegt im Norden der Schweiz. | Zürich nằm ở phía Bắc Thụy Sĩ.
lq: Zürich nằm ở đâu? | Norden der Schweiz | Süden von Deutschland | Österreich
rt: Thủ đô
r: Hauptstädte | Deutschland: Berlin. Österreich: Wien. Schweiz: Bern. | Đức: Berlin. Áo: Wien. Thụy Sĩ: Bern.
rq: Thủ đô của Thụy Sĩ là Zürich. | F
rq: Thủ đô của Đức là Berlin. | R
t: Ben | Berlin ist die Hauptstadt von Deutschland. | Berlin là thủ đô của nước Đức.
ans: Nêu thủ đô của ba nước và một thành phố ở phía Bắc hoặc Nam. | Berlin ist die Hauptstadt von Deutschland. | Nhớ der/die/das khi dùng với Hauptstadt.

## 2.G Kommunikation · Personalien und Zahlen
goal: Ôn câu hỏi thông tin cá nhân và cách đọc số điện thoại, tuổi, số con.
words: Alter; Jahr; Kind
+w: n | das | Alter | - | tuổi | Was ist Ihr [Alter]? | Tuổi của bạn là bao nhiêu?
+w: n | das | Jahr | die Jahre | năm (tuổi) | Ich bin zwanzig [Jahre] alt. | Tôi hai mươi tuổi.
+w: n | das | Kind | die Kinder | đứa trẻ, con | Haben Sie [Kinder]? | Bạn có con không?
g: <b>THÔNG TIN</b>: Wie ist Ihre Telefonnummer? / Wie alt bist du? – Ich bin zwanzig Jahre alt.
g: <b>GIA ĐÌNH</b>: Haben Sie Kinder? – Ja, zwei. / Nein. / Wie alt ist Ihr Kind? – Acht.
g: <b>NƠI SINH & Ở</b>: Wo sind Sie geboren? – In Graz. / Wo wohnen Sie? – In Wien.
gt: Hỏi | Bạn (du) | Ông/bà (Sie)
gt: Tuổi | Wie alt bist du? | Wie alt sind Sie?
gt: Con cái | Hast du Kinder? | Haben Sie Kinder?
gt: Số điện thoại | Wie ist deine Telefonnummer? | Wie ist Ihre Telefonnummer?
x: mc: Hỏi tuổi người lớn tuổi lịch sự: | Wie alt sind Sie? | Wie alt bist du? | Wie heißt du?
x: mc: Trả lời "Haben Sie Kinder?" | Ja, zwei. | Ich bin ledig. | Aus Wien.
x: fill: Wie ___ Sie? (tuổi) | alt | (alt)
x: tr: Bạn có mấy con? (thân mật) | Hast du Kinder?
lt: Hỏi thông tin
l: Beamtin | Wie ist Ihre Telefonnummer? | Số điện thoại của bạn là gì?
l: Frau Berg | Null-sechs-sechs-vier, eins-zwei-drei-vier. | Không-sáu-sáu-bốn, một-hai-ba-bốn.
lq: Số điện thoại của bà Berg bắt đầu bằng gì? | null-sechs-sechs-vier | eins-zwei | zwanzig
t: Frau Berg | Ich habe einen Sohn. Er ist acht Jahre alt. | Tôi có một con trai. Cháu được tám tuổi.
ans: Hỏi và trả lời về tuổi, con cái, số điện thoại. | Wie alt bist du? – Ich bin … Jahre alt. | Chọn du/Sie đúng với người nghe.

## 2.H Spiel · Zahlen-Bingo
goal: Chơi bingo bằng số đếm 0–20 và đọc to từng số.
words: Zahl; Runde; gewinnen
+w: n | die | Zahl | die Zahlen | con số | Die [Zahl] ist fünfzehn. | Con số là mười lăm.
+w: n | die | Runde | die Runden | vòng chơi | Eine neue [Runde] beginnt. | Vòng mới bắt đầu.
+w: v | - | gewinnen | | thắng | Wer [gewinnt] die Runde? | Ai thắng vòng này?
ig: Chơi bingo
i: Mia | Ich habe die Zahl sechzehn. | Tôi có số mười sáu.
i: Karim | Ich habe nur elf und zwölf. | Tôi chỉ có mười một và mười hai.
i: Mia | Achtzehn? Nein, ich habe neunzehn. | Mười tám à? Không, tôi có mười chín.
iq: Mia có số nào? | sechzehn | sechs | sechzig
iq: Karim có những số nào? | elf und zwölf | zwanzig und neun | eins und zwei
g: Số đếm: <b>elf</b> (11), <b>zwölf</b> (12), <b>dreizehn</b> (13) … <b>zwanzig</b> (20). Đuôi <b>-zehn</b> là 13–19 (dreizehn–neunzehn).
x: mc: Số nào là "fünfzehn"? | 15 | 50 | 16
x: mc: "zwanzig" là số mấy? | 20 | 12 | 2
x: fill: Ich habe die Zahl ___ (16). | sechzehn | (sechzehn)
x: tr: Tôi có số mười hai. | Ich habe die Zahl zwölf.
lt: Gọi số trong vòng chơi
l: Mia | Die Zahl ist siebzehn. | Số là mười bảy.
l: Karim | Ich habe siebzehn! Ich gewinne! | Tôi có mười bảy! Tôi thắng!
lq: Karim nói gì khi thắng? | Ich gewinne! | Ich bin gewinnt! | Ich habe null!
t: Mia | Eins, zwei, drei – los! | Một, hai, ba – bắt đầu nào!
ans: Đọc to một số và nói ai thắng. | Die Zahl ist … / Ich gewinne! | Đọc đúng số đếm và phát âm rõ.

## 2.I Projekt · Kursstatistik
goal: Hỏi các bạn trong lớp và làm bảng thống kê ngôn ngữ, quê quán.
words: Statistik; Kurs; Fragebogen; sammeln
+w: n | die | Statistik | die Statistiken | thống kê | Die [Statistik] zeigt die Sprachen. | Bảng thống kê cho thấy các ngôn ngữ.
+w: n | der | Kurs | die Kurse | lớp học | Im [Kurs] sind zehn Leute. | Trong lớp có mười người.
+w: n | der | Fragebogen | die Fragebögen | bảng câu hỏi | Den [Fragebogen] füllen wir aus. | Chúng tôi điền bảng câu hỏi.
+w: v | - | sammeln | | thu thập | Wir [sammeln] die Informationen. | Chúng tôi thu thập thông tin.
ig: Hỏi bạn trong lớp
i: Anna | Woher kommst du? | Bạn đến từ đâu?
i: Karim | Ich komme aus der Türkei. Und du? | Tôi đến từ Thổ Nhĩ Kỳ. Còn bạn?
i: Anna | Ich komme aus Österreich. Sprichst du Englisch? | Tôi đến từ Áo. Bạn nói tiếng Anh không?
i: Karim | Ja, ein bisschen. | Có, một chút.
iq: Karim đến từ đâu? | Türkei | Österreich | Polen
iq: Karim nói được tiếng Anh không? | Ja, ein bisschen | Nein | Ja, sehr gut
g: Đếm trong lớp: ghi bằng vạch đếm, năm vạch là một nhóm: |||| |  (5).
x: mc: Bảng câu hỏi dùng để làm gì? | Thu thập thông tin | Nấu ăn | Đi học bơi
x: fill: Wir ___ die Informationen. (thu thập) | sammeln | (sammeln)
x: tr: Bạn nói tiếng Anh không? | Sprichst du Englisch?
lt: Hỏi và ghi lại
l: Anna | Welche Sprachen sprichst du? | Bạn nói những ngôn ngữ nào?
l: Karim | Türkisch, Deutsch und ein bisschen Englisch. | Tiếng Thổ, tiếng Đức và một chút tiếng Anh.
lq: Karim nói được những tiếng nào? | Türkisch, Deutsch, Englisch | Polnisch, Deutsch | Französisch
t: Anna | Ich schreibe: Türkisch, Deutsch, Englisch. | Tôi ghi: tiếng Thổ, tiếng Đức, tiếng Anh.
ans: Hỏi bạn cùng lớp và ghi lại kết quả. | Woher kommst du? / Welche Sprachen sprichst du? | Ghi lại bằng vạch đếm.

## 2.J Lernziele · Ich kann jetzt …
goal: Tự kiểm tra: hỏi thăm, nói về gia đình, điền thông tin cá nhân, đọc số điện thoại, nói tuổi.
words: Familie; Telefonnummer; Familienstand
+w: adj | - | fertig | | xong, hoàn thành | Ich bin mit der Übung [fertig]. | Tôi đã làm xong bài tập.
g: Mục tiêu bài 2: hỏi thăm (wie geht es?); giới thiệu người thân (mein/dein/Ihr); thông tin cá nhân (verheiratet, ledig, geschieden); số đếm 0–20 và số điện thoại.
x: mc: Bạn muốn nói "Tôi đã kết hôn." | Ich bin verheiratet. | Ich bin Ihnen. | Ich habe verheiratet.
x: mc: Chọn "Người này là mẹ tôi" | Das ist meine Mutter. | Das ist mein Mutter. | Das ist mich Mutter.
x: fill: Ich ___ zwei Kinder. | habe | (habe)
x: ord: Wie geht es dir? | Bạn khoẻ không?
lt: Tự kiểm tra
l: Beamtin | Haben Sie Kinder? | Bà có con không?
l: Frau Berg | Ja, einen Sohn. Er ist acht Jahre alt. | Có, một con trai. Cháu tám tuổi.
lq: Bà Berg có mấy con? | einen Sohn | zwei Töchter | keine Kinder
ans: Trả lời ba câu: tình trạng hôn nhân, số con, tuổi con. | Ich bin ledig. / Ich habe einen Sohn. / Er ist acht Jahre alt. | Nếu chưa chắc, quay lại buổi 2.C.
`;
