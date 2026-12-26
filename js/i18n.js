/* =========================================================
   🌐 الترجمة الإنجليزية للواجهة فقط
   نصوص القرآن والأذكار والأحاديث والأدعية والتفسير تبقى بالعربية
   ========================================================= */
function currentLang(){
  try { return localStorage.getItem("lang") === "en" ? "en" : "ar"; } catch (e) { return "ar"; }
}
function setLang(v){
  try { localStorage.setItem("lang", v === "en" ? "en" : "ar"); } catch (e) {}
  location.reload();
}

const SURAH_EN = ["Al-Fatiha","Al-Baqarah","Ali 'Imran","An-Nisa","Al-Ma'idah","Al-An'am","Al-A'raf","Al-Anfal","At-Tawbah","Yunus","Hud","Yusuf","Ar-Ra'd","Ibrahim","Al-Hijr","An-Nahl","Al-Isra","Al-Kahf","Maryam","Taha","Al-Anbiya","Al-Hajj","Al-Mu'minun","An-Nur","Al-Furqan","Ash-Shu'ara","An-Naml","Al-Qasas","Al-'Ankabut","Ar-Rum","Luqman","As-Sajdah","Al-Ahzab","Saba","Fatir","Ya-Sin","As-Saffat","Sad","Az-Zumar","Ghafir","Fussilat","Ash-Shura","Az-Zukhruf","Ad-Dukhan","Al-Jathiyah","Al-Ahqaf","Muhammad","Al-Fath","Al-Hujurat","Qaf","Adh-Dhariyat","At-Tur","An-Najm","Al-Qamar","Ar-Rahman","Al-Waqi'ah","Al-Hadid","Al-Mujadilah","Al-Hashr","Al-Mumtahanah","As-Saff","Al-Jumu'ah","Al-Munafiqun","At-Taghabun","At-Talaq","At-Tahrim","Al-Mulk","Al-Qalam","Al-Haqqah","Al-Ma'arij","Nuh","Al-Jinn","Al-Muzzammil","Al-Muddaththir","Al-Qiyamah","Al-Insan","Al-Mursalat","An-Naba","An-Nazi'at","'Abasa","At-Takwir","Al-Infitar","Al-Mutaffifin","Al-Inshiqaq","Al-Buruj","At-Tariq","Al-A'la","Al-Ghashiyah","Al-Fajr","Al-Balad","Ash-Shams","Al-Layl","Ad-Duha","Ash-Sharh","At-Tin","Al-'Alaq","Al-Qadr","Al-Bayyinah","Az-Zalzalah","Al-'Adiyat","Al-Qari'ah","At-Takathur","Al-'Asr","Al-Humazah","Al-Fil","Quraysh","Al-Ma'un","Al-Kawthar","Al-Kafirun","An-Nasr","Al-Masad","Al-Ikhlas","Al-Falaq","An-Nas"];
const JUZ_AR = ["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر","الثالث عشر","الرابع عشر","الخامس عشر","السادس عشر","السابع عشر","الثامن عشر","التاسع عشر","العشرون","الحادي والعشرون","الثاني والعشرون","الثالث والعشرون","الرابع والعشرون","الخامس والعشرون","السادس والعشرون","السابع والعشرون","الثامن والعشرون","التاسع والعشرون","الثلاثون"];
const PRAYER_EN = { "الفجر":"Fajr", "الشروق":"Sunrise", "الظهر":"Dhuhr", "العصر":"Asr", "المغرب":"Maghrib", "العشاء":"Isha" };

function surahEnName(ar){
  if (typeof quranSurahs === "undefined") return ar;
  const i = quranSurahs.findIndex(x => x.n === ar.trim());
  return i >= 0 ? SURAH_EN[i] : ar;
}
function surahListEn(ar){ return ar.split(" · ").map(surahEnName).join(" · "); }
const ampm = t => t.replace(/(\d{1,2}:\d{2}) ص/g, "$1 AM").replace(/(\d{1,2}:\d{2}) م/g, "$1 PM");

const I18N_EN = {
"قيام رمضان": "Night prayer in Ramadan", "«من قام رمضان إيمانًا واحتسابًا…»": "“Whoever stands in prayer in Ramadan out of faith…”", "ليلة القدر": "Laylat al-Qadr", "«تحروا ليلة القدر في الوتر من العشر الأواخر»": "“Seek Laylat al-Qadr in the odd nights of the last ten”", "إحياء الليل والاعتكاف": "Night worship and i'tikaf",
"سبحان الله العظيم، سبحان الله وبحمده": "Glorified is Allāh the Most Great; Exalted is Allah and to Him is praise due", "«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان»": "“Two phrases light on the tongue, heavy on the Scale”", "لا حول ولا قوة إلا بالله": "There is no power and no might except by Allāh", "«كنز من كنوز الجنة»": "“A treasure from the treasures of Paradise”", "سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر": "Glory be to Allāh, praise be to Allāh, there is no deity worthy of worship except Allāh, Allah is the Greatest", "«أحب الكلام إلى الله»": "“The most beloved words to Allah”", "«من صلى علي واحدة صلى الله عليه عشرًا»": "“Whoever sends one salah upon me, Allah sends ten upon him”", "سبحان الله وبحمده، مئة مرة": "Exalted is Allah and all praise is due to Him — 100 times", "«حطت خطاياه وإن كانت مثل زبد البحر»": "“His sins are wiped away even if like the foam of the sea”", "الاستغفار": "Seeking forgiveness", "كان النبي ﷺ يستغفر الله ويتوب إليه في اليوم أكثر من سبعين مرة": "The Prophet ﷺ sought Allah’s forgiveness more than seventy times a day", "اكتب كلمة للبحث في الأدعية والأحاديث والأذكار وأسماء الله الحسنى، أو جرّب:": "Type a word to search duas, hadiths, adhkar and the Names of Allah, or try:",
"قراءة سورة الكهف، والإكثار من الصلاة على النبي ﷺ والدعاء": "Reading Surat Al-Kahf, and abundant salawat and dua", "قراءتها قبل النوم": "Reading it before sleep", "الاجتهاد في العشر الأواخر، وبركة السحور": "Striving in the last ten nights, and the blessing of suhoor", "بركة السحور، وتعجيل الفطر": "The blessing of suhoor, and hastening iftar", "غدًا يوم عرفة: صيامه والإكثار من الدعاء": "Arafah is tomorrow: fasting it and abundant dua", "صيامه، والإكثار من الدعاء والذكر": "Fasting it, and abundant dua and dhikr", "فضل العمل الصالح والذكر، وصيام يوم عرفة": "The virtue of good deeds, dhikr, and fasting Arafah", "قراءتها في يوم الجمعة أو ليلتها": "Reading it on Friday or its eve", "الإكثار من الدعاء في هذا اليوم": "Abundant dua on this day", "الإكثار من ذكر الله في هذه الأيام": "Remembering Allah often in these days",
"الثلث الأخير من الليل": "The last third of the night", "وقت نزول الرب واستجابة الدعاء": "When the Lord descends and dua is answered", "اقرأ سورة الكهف، وأكثر من الصلاة على النبي ﷺ والدعاء": "Read Surat Al-Kahf, and send abundant salawat and dua", "اقرأها قبل النوم": "Read it before sleeping", "اجتهد في العشر الأواخر، ولا تترك السحور": "Strive in the last ten nights, and don't skip suhoor", "تسحّر فإن في السحور بركة، وعجّل الفطر": "Take suhoor, for it is blessed, and hasten iftar", "غدًا يوم عرفة: صيامه وكثرة الدعاء": "Arafah is tomorrow: fast it and make plenty of dua", "صُمه وأكثر من الدعاء والذكر": "Fast it, and make plenty of dua and dhikr", "أكثر من العمل الصالح والذكر، وصيام عرفة": "Do more good deeds and dhikr, and fast Arafah", "غدًا الإثنين": "Tomorrow is Monday", "غدًا الخميس": "Tomorrow is Thursday", "يُسنّ صيامه": "A recommended day to fast",
"رمضان": "Ramadan", "السحور · الإفطار · العشر الأواخر": "Suhoor · Iftar · Last ten nights", "السحور · الإفطار · الصيام": "Suhoor · Iftar · Fasting", "يوم عرفة": "Day of Arafah", "غدًا عرفة · العمل الصالح · الذكر": "Arafah tomorrow · Good deeds · Dhikr", "الصيام · الدعاء · العمل الصالح": "Fasting · Dua · Good deeds", "العمل الصالح · صيام عرفة · الذكر": "Good deeds · Arafah fast · Dhikr", "🌙 رمضان": "🌙 Ramadan", "السحور": "Suhoor", "«تسحروا؛ فإن في السحور بركة»": "“Take suhoor, for in suhoor there is blessing”", "تعجيل الإفطار": "Hastening iftar", "«لا يزال الناس بخير ما عجلوا الفطر»": "“People remain upon good as long as they hasten iftar”", "فضل صيام رمضان": "Virtue of fasting Ramadan", "«من صام رمضان إيمانًا واحتسابًا…»": "“Whoever fasts Ramadan out of faith and hope of reward…”", "العشر الأواخر": "The last ten nights", "الاعتكاف والاجتهاد في العبادة": "I'tikaf and striving in worship", "أحاديث الصيام": "Fasting hadiths", "كل أحاديث القسم": "All hadiths in this section", "🤲 يوم عرفة": "🤲 Day of Arafah", "✨ عشر ذي الحجة": "✨ First ten of Dhul-Hijjah", "العمل الصالح": "Good deeds", "«ما العمل في أيام العشر أفضل من العمل في هذه»": "“No deeds are better than those done in these ten days”", "اليوم": "Today", "يوم ٩ ذي الحجة": "9th of Dhul-Hijjah", "فضل يوم عرفة": "Virtue of the Day of Arafah", "«ما من يوم أكثر من أن يعتق الله فيه عبدًا من النار…»": "“There is no day on which Allah frees more people from the Fire…”", "التكبير والتهليل والذكر": "Takbir, tahlil and dhikr", "أكثر من ذكر الله في هذه الأيام": "Remember Allah often in these days", "أحاديث الحج والعمرة": "Hajj & Umrah hadiths",
"الكهف · الصلاة على النبي · الدعاء": "Al-Kahf · Salawat · Dua", "🕌 يوم الجمعة": "🕌 Friday", "🕌 ليلة الجمعة": "🕌 Friday eve", "اقرأها في يوم الجمعة أو ليلتها": "Read it on Friday or its eve", "«من صلى علي واحدة صلى الله عليه عشرًا» — مسلم": "“Whoever sends one salah upon me, Allah sends ten upon him” — Muslim", "أكثر من الدعاء في هذا اليوم": "Make plenty of dua today", "فضل يوم الجمعة": "Virtue of Friday", "خير يوم طلعت عليه الشمس": "The best day the sun rises on", "أحاديث يوم الجمعة": "Friday hadiths", "الغسل والتبكير والإنصات": "Ghusl, coming early, listening",
"الثلث الأخير": "Last third of the night", "وقت استجابة الدعاء": "A time when dua is answered", "أكثر من الدعاء اليوم": "Make plenty of dua today", "ليلة الجمعة": "Friday eve", "أكثر منها": "Say it often", "قبل النوم": "Before sleep", "شهر رمضان": "Ramadan", "المبارك": "The blessed month", "عيد الفطر مبارك": "Eid al-Fitr Mubarak", "تقبّل الله منا ومنكم": "May Allah accept from us and you", "ست من شوال": "Six days of Shawwal", "عشر ذي الحجة": "First ten of Dhul-Hijjah", "أكثر من العمل الصالح": "Do more good deeds", "صيام يوم عرفة": "Fast the Day of Arafah", "أكثر من الدعاء": "Make plenty of dua", "عيد الأضحى مبارك": "Eid al-Adha Mubarak", "أيام التشريق": "Days of Tashreeq", "أيام أكل وشرب وذكر لله": "Days of eating, drinking and remembering Allah", "اليوم تاسوعاء": "Today is Tasu'a", "وغدًا عاشوراء": "Ashura is tomorrow", "تبدأ غدًا": "Start tomorrow", "صيام الإثنين": "Monday fast", "صيام الخميس": "Thursday fast", "غدًا": "Tomorrow",
"سورة الكهف": "Surat Al-Kahf", "الصلاة على النبي ﷺ": "Salawat upon the Prophet ﷺ", "ساعة الإجابة": "The hour of answered prayer", "سورة الملك": "Surat Al-Mulk", "غدًا الأيام البيض": "White Days start tomorrow", "الأيام البيض": "The White Days", "صيام غدٍ الإثنين": "Fast tomorrow (Monday)", "صيام غدٍ الخميس": "Fast tomorrow (Thursday)",
"كل فضائل السور": "All surah virtues",
"يوم الجمعة": "Friday", "فضائل الأعمال": "Virtues of deeds", "الدعاء من القرآن": "Supplication from the Quran", "حفظ جديد كل يوم مع مراجعة القريب والبعيد، والاستماع والتكرار بصوت الحصري.": "A new portion to memorize every day, with near and far review, listening and repetition in Al-Husary’s voice.", "السنن الرواتب: ١٢ ركعة في اليوم": "Regular Sunnah prayers: 12 rak‘ahs a day", "لا إله إلا الله وحده لا شريك له، مئة مرة": "There is no deity worthy of worship except Allāh alone, without partner — 100 times", "سبحان الله وبحمده، عدد خلقه… ثلاث مرات": "Glory is to Allāh and praise is to Him, by the number of His creation… — 3 times", "يقول الله تعالى": "Allah the Exalted says", "فضل ذكر الله": "The virtue of remembering Allah", "ساعة الإجابة يوم الجمعة": "The hour of answered prayer on Friday", "صيام رمضان": "Fasting Ramadan", "العمل الصالح في عشر ذي الحجة": "Good deeds in the first ten of Dhul-Hijjah", "صيام يوم عرفة (اليوم)": "Fasting the Day of Arafah (today)", "صيام يوم عرفة (٩ ذي الحجة)": "Fasting the Day of Arafah (9th of Dhul-Hijjah)", "📖 افتحه في الأحاديث": "📖 Open in hadiths", "✕ إغلاق البحث": "✕ Close search", "إغلاق البحث": "Close search", "تلقائي": "Auto", "جارٍ البحث في القرآن…": "Searching the Quran…", "ابحث في القرآن والأحاديث والأدعية والأذكار": "Search in Arabic…", "من تفسير «تيسير الكريم الرحمن» للشيخ عبد الرحمن بن ناصر السعدي رحمه الله": "From the tafsir “Taysir al-Karim al-Rahman” by Sheikh Abdul-Rahman bin Nasir al-Sa‘di", "المصدر:": "Source:", "⬅ الرئيسية": "⬅ Home", "الشيخ عبد الرحمن السعدي": "Sheikh Abdul-Rahman al-Sa‘di", "الشيخ سعيد بن وهف القحطاني": "Sheikh Sa‘id bin Wahf al-Qahtani", "غدًا الإثنين ومن الأيام البيض": "Tomorrow is Monday and one of the White Days", "غدًا الخميس ومن الأيام البيض": "Tomorrow is Thursday and one of the White Days", "غدًا من الأيام البيض": "Tomorrow is one of the White Days", "صيام يوم ١٣ من الشهر": "Fasting the 13th of the month", "صيام يوم ١٤ من الشهر": "Fasting the 14th of the month", "صيام يوم ١٥ من الشهر": "Fasting the 15th of the month", "غدًا عاشوراء": "Tomorrow is Ashura (10th Muharram)", "سبحان الله وبحمده، سبحان الله العظيم": "Exalted is Allah and to Him is praise due; Glorified is Allāh the Most Great", "🔢 العدّاد الرقمي (بدون ذكر ولا عدد)": "🔢 Digital counter (no dhikr, no limit)", "العدّاد الرقمي": "Digital counter", "بلا حد": "No limit", "الحد:": "Limit:", "الحد": "Limit", "«حصن المسلم من أذكار الكتاب والسنة» للشيخ سعيد بن علي بن وهف القحطاني رحمه الله": "“Hisn al-Muslim min Adhkar al-Kitab wa al-Sunnah” by Sheikh Sa‘id ibn Ali ibn Wahf al-Qahtani", "أذكار الصباح والمساء والصلاة والنوم، وحصن المسلم: من كتاب «حصن المسلم من أذكار الكتاب والسنة» للشيخ سعيد بن علي بن وهف القحطاني رحمه الله.": "Morning, evening, prayer and bedtime adhkar, and Hisn al-Muslim: from “Hisn al-Muslim min Adhkar al-Kitab wa al-Sunnah” by Sheikh Sa‘id ibn Ali ibn Wahf al-Qahtani.", "صلاة الضحى": "Duha prayer", "«ويجزئ من ذلك ركعتان يركعهما من الضحى»": "“Two rak‘ahs of Duha suffice for all of that”", "السنن الرواتب": "Regular Sunnah prayers", "ثنتا عشرة ركعة في اليوم: «إلا بنى الله له بيتًا في الجنة»": "Twelve rak‘ahs a day: “Allah builds for him a house in Paradise”", "صلاة الوتر": "Witr prayer", "«اجعلوا آخر صلاتكم بالليل وترًا»": "“Make witr the last of your night prayer”", "«والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة»": "“By Allah, I seek Allah’s forgiveness and repent to Him more than seventy times a day”", "لا إله إلا الله وحده لا شريك له… مئة مرة": "There is no deity worthy of worship except Allāh alone, without partner… — 100 times", "«كانت له عدل عشر رقاب، وكتبت له مئة حسنة»": "“It equals freeing ten slaves, and a hundred good deeds are written for him”", "سبحان الله وبحمده، عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته": "Glory is to Allāh and praise is to Him - by the number of His creation, by His pleasure, by the weight of His Throne, and by the ink (extent) of His words", "أربع كلمات ثلاث مرات «لو وزنت بما قلت منذ اليوم لوزنتهن»": "Four phrases three times: “if weighed against all you said today, they would outweigh it”", "سيد الاستغفار": "The master supplication for forgiveness", "«من قالها من النهار موقنًا بها، فمات من يومه قبل أن يمسي، فهو من أهل الجنة»": "“Whoever says it during the day with certainty and dies before evening is among the people of Paradise”", "التسبيح دبر كل صلاة": "Tasbih after every prayer", "ثلاثًا وثلاثين وتمام المائة: «غفرت خطاياه وإن كانت مثل زبد البحر»": "33 each, completing 100: “his sins are forgiven even if like the foam of the sea”", "«أحب إلي مما طلعت عليه الشمس»": "“Dearer to me than all the sun rises upon”", "مئة تسبيحة": "A hundred tasbihs", "«أيعجز أحدكم أن يكسب كل يوم ألف حسنة؟»": "“Is any of you unable to earn a thousand good deeds each day?”", "التوبة": "Repentance", "«يا أيها الناس توبوا إلى الله، فإني أتوب في اليوم إليه مئة مرة»": "“O people, repent to Allah, for I repent to Him a hundred times a day”", "ذكر الله": "Remembrance of Allah", "«أنا عند ظن عبدي بي، وأنا معه إذا ذكرني»": "“I am as My servant thinks of Me, and I am with him when he remembers Me”", "«مثل الذي يذكر ربه والذي لا يذكر، مثل الحي والميت»": "“The one who remembers his Lord and the one who does not are like the living and the dead”", "فضائل السور": "Virtues of the surahs",
"📜 حديث نبوي": "📜 Prophetic hadith", "حديث نبوي": "Prophetic hadith", "يوم الجمعة فيه ساعة إجابة: أكثر من الدعاء": "Friday has an hour of answered prayer: make plenty of dua", "الثلث الأخير من الليل: وقت نزول الرب واستجابة الدعاء": "The last third of the night: a time when dua is answered",
"🧭 السماح باستخدام البوصلة": "🧭 Allow compass access", "المتصفح منع التطبيق من قراءة حساس البوصلة. لتفعيله:": "The browser blocked the compass sensor. To enable it:", "كيف أفعّلها؟": "How to enable?", "لم تصل قراءة من حساس البوصلة. ": "No compass reading. ", "وإلى أن تفعّليه: استخدمي درجة القبلة الظاهرة مع تطبيق البوصلة في جوالك.": "Meanwhile, use the Qibla degree shown with your phone's compass app.",
"👓 وضع كبار السن (خط وأزرار أكبر)": "👓 Large mode (bigger text & buttons)", "👓 وضع كبار السن مفعّل": "👓 Large mode on", "أُوقف وضع كبار السن": "Large mode off", "🧭 اتجاه القبلة": "🧭 Qibla direction", "🧭 تشغيل البوصلة": "🧭 Start compass", "⏹ إيقاف البوصلة": "⏹ Stop compass", "📍 حدّد موقعي": "📍 Locate me", "اسمح بتحديد الموقع لمعرفة اتجاه القبلة.": "Allow location access to find the Qibla.", "✅ أنت متّجه إلى القبلة": "✅ You are facing the Qibla", "حرّك الجوال على شكل ٨ لمعايرة البوصلة…": "Move your phone in a figure-8 to calibrate…", "ضع الجوال مستويًا ثم شغّل البوصلة، أو استخدم الدرجة أعلاه مع بوصلة أخرى.": "Hold your phone flat and start the compass, or use the degree above with another compass.", "لم تصل قراءة من حساس البوصلة. جرّب من الجوال، أو استخدم الدرجة أعلاه.": "No compass reading. Try on a phone, or use the degree above.", "السور المحفوظة": "Memorized surahs", "📗 السور المحفوظة": "📗 Memorized surahs", "لم تحدّد بعد": "Not set yet", "تعديل السور المحفوظة": "Edit memorized surahs", "حدّد السور التي تحفظها": "Select the surahs you know", "تحديد جزء عمّ": "Select Juz Amma", "حُفظت السور المحفوظة": "Memorized surahs saved",
"🌙 القراءة الليلية في المصحف": "🌙 Night reading in the Mushaf", "متوقفة": "Off", "مفعّلة (إضاءة أهدأ حول الصفحة)": "On (softer light around the page)", "🌙 القراءة الليلية: مفعّلة": "🌙 Night reading: on", "🌙 القراءة الليلية: متوقفة": "🌙 Night reading: off", "🌙 القراءة الليلية مفعّلة": "🌙 Night reading on", "أُوقفت القراءة الليلية": "Night reading off", "الانتقال والعرض": "Go to & display", "قُرئت · حتى العصر": "Done · until Asr", "قُرئت · حتى الفجر": "Done · until Fajr", "قُرئت الليلة": "Done tonight", "هل تقصد:": "Did you mean:", "جرّب كلمة أقصر أو بدون «ال».": "Try a shorter word.",
"⬅ المزيد": "⬅ More", "أنت الآن دون اتصال، والمحتوى المحفوظ متاح": "You are offline — saved content is still available", "الانتقال في المصحف": "Go to", "السورة": "Surah", "الجزء": "Juz", "افتح": "Open", "🔖 العلامات": "🔖 Bookmarks", "اكتب اسمًا لكل علامة إن أردت (مثل: ورد الصباح، الحفظ)، واضغط «افتح» للانتقال إليها.": "Name each bookmark if you like (e.g. Morning wird, Memorization), then tap “Open” to go to it.", "حُفظ اسم العلامة": "Bookmark name saved", "لا توجد عناصر في المفضلة بعد": "No favorites yet", "اضغط «أضف للمفضلة» تحت أي حديث أو دعاء أو ذكر ليظهر هنا.": "Tap “Add to favorites” under any hadith, dua or dhikr to see it here.", "الأدعية": "Duas", "الأسماء الحسنى": "Beautiful Names", "اختر ذكرًا من القائمة أعلاه لتبدأ التسبيح": "Choose a dhikr above to start counting", "أتممت الختمة، تقبّل الله منك": "You completed the khatma — may Allah accept it", "✨ أسماء الله الحسنى": "✨ The Beautiful Names of Allah",
  // عام
  "القرآن الكريم والسنة النبوية": "Quran & Sunnah",
  "القرآن الكريم والسنة النبوية – تطبيق إسلامي بدون إنترنت": "Quran & Sunnah – an offline Islamic app",
  "تطبيق القرآن الكريم والسنة النبوية": "Quran & Sunnah app",
  "الرئيسية": "Home", "الأذكار": "Adhkar", "السبحة": "Tasbih", "المواقيت": "Prayer times", "المكتبة": "Library",
  "التنقل الرئيسي": "Main navigation",
  "📓 دفتر التدبّر": "📓 Contemplation notebook", "📓 دفتر التدبّر: كل ما كتبته": "📓 Contemplation notebook: all your notes", "🔍 ابحث في ما كتبته أو باسم السورة": "🔍 Search your notes or a surah name", "📤 مشاركة": "📤 Share", "✏️ تعديل": "✏️ Edit", "🗑️ حذف": "🗑️ Delete", "✏️ تعديل الملاحظة": "✏️ Edit note", "رجوع": "Back", "تم الحفظ": "Saved", "هل تريد حذف هذه الملاحظة؟": "Delete this note?", "نعم، احذفها": "Yes, delete it", "لم تكتب شيئًا بعد. اكتب ما تتدبّره في خانة «ما تدبّرته» داخل ورد التدبّر، وسيظهر هنا.": "You haven't written anything yet. Write your reflections in the notes box of the contemplation wird and they will appear here.", "ملاحظة": "note", "ملاحظتان": "2 notes",
  "الأحزاب": "Hizbs", "ربع": "¼", "نصف": "½", "ثلاثة أرباع": "¾", "📤 مشاركة الكل": "📤 Share all", "💾 حفظ في ملف": "💾 Save to file", "نُسخ الدفتر كاملًا": "Notebook copied", "تم حفظ الدفتر في ملف على جهازك": "Notebook saved to a file on your device", "لم تحفظ نسخة احتياطية بعد.": "No backup saved yet.", "تحفظ المفضلة والختمة وخطة الحفظ وختمة التدبّر ودفتر التدبّر والإعدادات في ملف، لاسترجاعها عند تغيير الجوال.": "Saves favorites, khatma, memorization plan, contemplation khatma, contemplation notebook and settings to a file, to restore them when you change phones.",
  "📆 السجل": "📆 Log", "📆 سجل الختمة": "📆 Khatma log", "📆 سجل التدبّر": "📆 Contemplation log", "📆 سجل الحفظ": "📆 Memorization log", "أنجزت الورد": "Wird done", "يوم مراجعة": "Review day", "لا أيام مسجّلة في هذا الشهر بعد": "No days logged this month yet", "الشهر السابق": "Previous month", "الشهر التالي": "Next month",
  "🙈 حفظت، اختبرني": "🙈 I memorized it, test me", "اقرأ الآيات من حفظك، ثم اضغط «إظهار» وقارن. ويمكنك إظهار آية واحدة بالضغط عليها.": "Recite the ayat from memory, then tap “Show” and compare. You can reveal one ayah by tapping it.", "👁️ إظهار الآيات": "👁️ Show the ayat", "كيف كان حفظك؟": "How was your memorization?", "✅ أتقنته": "✅ I've mastered it", "🔁 أحتاج مراجعة": "🔁 I need review", "يبقى المقطع نفسه ورد الغد، فراجعه بتمهّل. بارك الله فيك.": "The same portion stays as tomorrow's wird, so review it calmly. May Allah bless you.", "🙈 اختبرني مرة أخرى": "🙈 Test me again", "🔁 يبقى المقطع للمراجعة، يسّر الله لك": "🔁 The portion stays for review, may Allah make it easy for you",
  "إغلاق": "Close", "ابدأ": "Start", "الآن": "Now", "تعديل": "Edit", "حفظ": "Save", "تعيين": "Set",
  "اختر القسم": "Choose a section", "اختر من المكتبة": "Choose from the library",
  "اضغط للتالي ‹": "Tap for next ›", "اضغط للنص التالي": "Tap for the next text",
  "📖 آية اليوم": "📖 Verse of the day", "📜 حديث اليوم": "📜 Hadith of the day",
  "🕰️ الصلاة القادمة": "🕰️ Next prayer",
  "✅ تم النسخ": "✅ Copied", "تم النسخ ✅": "Copied ✅", "تم النسخ": "Copied", "فشل النسخ": "Copy failed",
  "📋 نسخ": "📋 Copy", "📸 صورة": "📸 Image", "📋 نسخ / مشاركة": "📋 Copy / share",
  "☆ أضف للمفضلة": "☆ Add to favorites", "★ في المفضلة": "★ In favorites",
  "أضيف إلى المفضلة ⭐": "Added to favorites ⭐", "أزيل من المفضلة": "Removed from favorites",
  // الرئيسية والأقسام
  "القرآن الكريم": "The Holy Quran", "الدعاء": "Supplications", "أذكار الصباح": "Morning adhkar", "أذكار المساء": "Evening adhkar",
  "أذكار الصلاة": "After-prayer adhkar", "أذكار النوم": "Bedtime adhkar", "مواقيت الصلاة": "Prayer times",
  "المفضلة": "Favorites", "البحث": "Search", "الإعدادات": "Settings",
  "🌅 وقت أذكار الصباح": "🌅 Time for morning adhkar", "🌙 وقت أذكار المساء": "🌙 Time for evening adhkar", "🌌 قبل النوم": "🌌 Before sleep",
  "📿 لا يزال لسانك رطبًا من ذكر الله": "📿 Keep your tongue moist with the remembrance of Allah",
  "🕰️ افتح المواقيت لمعرفة الصلاة القادمة": "🕰️ Open prayer times to see the next prayer",
  // عن التطبيق
  "عن التطبيق": "About the app",
  "تطبيق «القرآن الكريم والسنة النبوية» يجمع أذكار الصباح والمساء والصلاة والنوم، والأدعية من السنة النبوية وجوامع الدعاء، والأحاديث في فضل الذكر وتلاوة القرآن، وشرح أسماء الله الحسنى، مع سبحة إلكترونية ومواقيت الصلاة.": "The “Quran & Sunnah” app brings together the morning, evening, after-prayer and bedtime adhkar, supplications from the Sunnah, comprehensive supplications, hadiths on the virtues of dhikr and reciting the Quran, and explanations of the Beautiful Names of Allah, with an electronic tasbih and prayer times.",
  "📴 يعمل بدون إنترنت بعد أول فتح (عدا مواقيت الصلاة التي تحتاج الموقع والاتصال).": "📴 Works offline after the first visit (except prayer times, which need location and a connection).",
  "📲 يمكن تثبيته على الشاشة الرئيسية للجوال كتطبيق.": "📲 Can be installed on your phone's home screen as an app.",
  "📗 أذكار الصباح والمساء والنوم والصلاة من كتاب «حصن المسلم من أذكار الكتاب والسنة»، تأليف الشيخ سعيد بن علي بن وهف القحطاني.": "📗 Morning, evening, bedtime and after-prayer adhkar are from “Hisn al-Muslim min Adhkar al-Kitab wa al-Sunnah” by Sheikh Sa'id ibn Ali ibn Wahf Al-Qahtani.",
  "📖 صفحات المصحف الشريف بالرسم العثماني من مصحف المدينة النبوية (604 صفحات).": "📖 Mushaf pages in Uthmani script from the Madinah Mushaf (604 pages).",
  "🎧 التلاوة بصوت الشيخ محمود خليل الحصري (مرتّل) من موقع EveryAyah.com.": "🎧 Recitation by Sheikh Mahmoud Khalil Al-Husary (murattal) from EveryAyah.com.",
  "📚 شرح أسماء الله الحسنى من كتاب «تيسير الكريم الرحمن في تفسير كلام المنان» للشيخ عبد الرحمن بن ناصر السعدي، ومن كتاب «أسماء الله الحسنى» لمحمد مصطفى.": "📚 Explanations of the Names of Allah are from “Taysir al-Karim al-Rahman fi Tafsir Kalam al-Mannan” by Sheikh Abdurrahman ibn Nasir As-Sa'di, and from “The Beautiful Names of Allah” by Muhammad Mustafa.",
  "📜 الأدعية والأحاديث مذكور مصدر كل منها تحته.": "📜 Every supplication and hadith shows its source beneath it.",
  "📘 تفسير الآيات من كتاب «تيسير الكريم الرحمن في تفسير كلام المنان»، تأليف الشيخ عبد الرحمن بن ناصر السعدي (ت 1376هـ). النص الإلكتروني من مكتبة QUL (qul.tarteel.ai) عبر مستودع tafsir_api على GitHub.": "📘 Verse explanations from “Taysir al-Karim al-Rahman fi Tafsir Kalam al-Mannan” by Sheikh Abdurrahman ibn Nasir As-Sa'di (d. 1376 AH). Digital text from the QUL library (qul.tarteel.ai) via the tafsir_api repository on GitHub.",
  "🔍 نص البحث في القرآن من مشروع Tanzil.net.": "🔍 Quran search text from the Tanzil.net project.",
  "📿 ما هي السبحة الإلكترونية؟ وكيف تُستخدم كتطبيق": "📿 What is an electronic tasbih, and how to use it",
  "📱 ما هي السبحة الإلكترونية؟": "📱 What is an electronic tasbih?",
  "السبحة الإلكترونية أداة رقمية حديثة صُمِّمت لمساعدة المسلم على التسبيح وذكر الله بسهولة وانتظام. تعمل كعدّاد تسبيح إلكتروني دقيق، ويمكن استخدامها على الهاتف الجوال أو عبر المتصفح، وتُعد بديلًا عمليًا للسبحة التقليدية.": "An electronic tasbih is a modern digital tool that helps a Muslim glorify and remember Allah easily and regularly. It works as an accurate dhikr counter on a phone or in a browser, and is a practical alternative to traditional prayer beads.",
  "✅ مميزات عدّاد التسبيح الإلكتروني": "✅ Features of the electronic tasbih",
  "✅ يعمل بدون اتصال بالإنترنت": "✅ Works without an internet connection", "📱 مناسب للجوال": "📱 Made for phones",
  "🔢 عدّاد واضح ودقيق": "🔢 Clear, accurate counter", "💾 حفظ تلقائي": "💾 Saves automatically", "📊 إحصائيات يومية": "📊 Daily statistics",
  // الدعاء
  "🤲 الدعاء": "🤲 Supplications", "◈ الدعاء من القرآن الكريم": "◈ Supplications from the Quran", "◈ الدعاء من السنة النبوية": "◈ Supplications from the Sunnah",
  "◈ جوامع الدعاء": "◈ Comprehensive supplications", "⬅ الدعاء": "⬅ Supplications",
  "🤲 الدعاء من السنة النبوية": "🤲 Supplications from the Sunnah", "🤲 جوامع الدعاء": "🤲 Comprehensive supplications",
  "الدعاء من السنة": "Sunnah supplications", "جوامع الدعاء": "Comprehensive supplications", "دعاء": "Supplication", "حديث": "Hadith",
  "أدعية من السنة النبوية، أغلبها في صحيحي البخاري ومسلم، ومصدر كل دعاء مذكور تحته. اضغط على الدعاء لنسخه أو مشاركته.": "Supplications from the Sunnah, mostly from Sahih al-Bukhari and Sahih Muslim, with each source shown beneath it. Tap a supplication to copy or share it.",
  "أدعية جامعة تشمل الثناء على الله، والتوحيد، والاستعاذة، وسؤال خيري الدنيا والآخرة.": "Comprehensive supplications covering praise of Allah, His Oneness, seeking refuge, and asking for the good of this life and the next.",
  // الأذكار
  "🕌 أذكار الصلاة": "🕌 After-prayer adhkar", "🌅 أذكار الصباح": "🌅 Morning adhkar", "🌙 أذكار المساء": "🌙 Evening adhkar", "🌌 أذكار النوم": "🌌 Bedtime adhkar",
  "↶ تراجع": "↶ Undo", "↺ من البداية": "↺ Restart", "للاستمرار": "to continue", "للتكرار": "to repeat", "للتسبيح": "to count", "اضغط للعدّ": "Tap to count",
  "اضغط لتكرار الذكر بعد الصلاة": "Tap to repeat the after-prayer dhikr", "اضغط لتكرار الذكر": "Tap to repeat the dhikr", "اضغط للتسبيح": "Tap to count",
  "تم الاستكمال من حيث توقفت": "Resumed where you left off", "انتهت الأذكار، اضغط «من البداية»": "Adhkar finished – tap “Restart”", "اكتملت الأذكار": "Adhkar complete",
  // السبحة
  "اختر الذكر": "Choose a dhikr", "اختر الذكر أولًا": "Choose a dhikr first", "✍️ أضف ذكرًا خاصًا بك": "✍️ Add your own dhikr",
  "＋ إضافة": "＋ Add", "🗑️ حذف": "🗑️ Delete", "عدد مخصص": "Custom count", "الحد الحالي:": "Current target:", "مسح العدّادات": "Reset counters",
  "اكتب الذكر أولًا": "Type the dhikr first", "تمت إضافة الذكر ✅": "Dhikr added ✅", "تم حذف الذكر": "Dhikr deleted", "اكتب عددًا صحيحًا": "Enter a whole number",
  "📿 لا توجد إحصائيات اليوم": "📿 No statistics today", "📿 إجمالي الأذكار اليوم:": "📿 Total dhikr today:", "مرة": "times",
  "📊 آخر 7 أيام:": "📊 Last 7 days:", "📆 أيام متتالية:": "📆 Day streak:",
  // المكتبة
  "أسماء الله الحسنى": "The Beautiful Names of Allah", "شرح السعدي": "As-Sa'di's explanation", "محمد مصطفى": "Muhammad Mustafa",
  "فضائل الأعمال والأذكار": "Virtues of deeds & dhikr", "من صحيحي البخاري ومسلم": "From Bukhari & Muslim",
  "⬅ المكتبة": "⬅ Library", "🌟 فضائل الأعمال والأذكار": "🌟 Virtues of deeds & dhikr", "⬅ فضائل الأعمال والأذكار": "⬅ Virtues of deeds & dhikr",
  "أحاديث من صحيحي البخاري ومسلم، وتحت كل حديث رقمه": "Hadiths from Sahih al-Bukhari and Sahih Muslim, each with its number",
  "📖 أسماء الله الحسنى": "📖 The Beautiful Names of Allah",
  "من شرح الشيخ عبدالرحمن السعدي في «تيسير الكريم الرحمن»": "From Sheikh Abdurrahman As-Sa'di's explanation in “Taysir al-Karim al-Rahman”",
  "من كتاب «أسماء الله الحسنى» لمحمد مصطفى": "From “The Beautiful Names of Allah” by Muhammad Mustafa",
  "فضل قراءة القرآن": "Virtue of reciting the Quran", "📖 فضل قراءة القرآن": "📖 Virtue of reciting the Quran",
  "فضل الصلاة": "Virtue of prayer", "🕌 فضل الصلاة": "🕌 Virtue of prayer", "فضل الذكر": "Virtue of dhikr", "📿 فضل الذكر": "📿 Virtue of dhikr",
  "فضل الصيام": "Virtue of fasting", "🌙 فضل الصيام": "🌙 Virtue of fasting", "صيام التطوع": "Voluntary fasting", "🗓️ صيام التطوع": "🗓️ Voluntary fasting",
  "فضل الصدقة": "Virtue of charity", "💰 فضل الصدقة": "💰 Virtue of charity",
  "السنن الرواتب وصلاة الضحى": "Regular Sunnah prayers & Duha", "🌤️ السنن الرواتب وصلاة الضحى": "🌤️ Regular Sunnah prayers & Duha",
  "صلاة الوتر وعدد ركعاته": "Witr prayer & its rak'ahs", "✨ صلاة الوتر وعدد ركعاته": "✨ Witr prayer & its rak'ahs",
  "أذكار بعد الصلاة": "After-prayer adhkar", "🕌 أذكار بعد الصلاة": "🕌 After-prayer adhkar",
  "أذكار الصباح والمساء": "Morning & evening adhkar", "🌅 أذكار الصباح والمساء": "🌅 Morning & evening adhkar",
  "🌌 أذكار النوم": "🌌 Bedtime adhkar",
"الأحاديث النبوية": "Prophetic Hadiths", "المعاملات": "Dealings with people", "القرآن": "Quran", "المزيد": "More", "ثبّت التطبيق على جوالك": "Install the app on your phone", "يفتح بضغطة من الشاشة الرئيسية ويعمل بلا إنترنت": "Opens from your home screen and works offline", "تثبيت التطبيق": "Install app", "المصحف الشريف": "The Holy Mushaf", "صفحات مصحف المدينة، مع تلاوة الشيخ الحصري وتفسير السعدي.": "Madinah Mushaf pages, with Sheikh al-Husary's recitation and al-Sa'di's tafsir.", "الأذكار والسبحة": "Adhkar & Tasbeeh", "أذكار الصباح والمساء والصلاة والنوم بعدّاد، وسبحة إلكترونية.": "Morning, evening, prayer and sleep adhkar with a counter, plus a digital tasbeeh.", "أحاديث من صحيحي البخاري ومسلم، مع رقم كل حديث.": "Hadiths from Sahih al-Bukhari and Sahih Muslim, each with its number.", "يعمل بلا إنترنت": "Works offline", "بعد أول فتح يعمل التطبيق دون اتصال، عدا التلاوة الصوتية.": "After the first visit the app works offline, except recitation audio.", "تخطّي": "Skip", "التالي": "Next", "سورة ": "Surah ", "قال الله تعالى:": "Allah the Exalted says:", "قال الله تعالى": "Allah the Exalted says", "🔊 إذا لم تسمع التلاوة: ارفع صوت الوسائط، وتأكد أن الصوت مسموح للموقع في إعدادات المتصفح": "🔊 Can’t hear the recitation? Turn up media volume and make sure sound is allowed for this site in your browser settings", "تعذّر تشغيل التلاوة. تأكد من الاتصال بالإنترنت، وأن الصوت مسموح للموقع في إعدادات المتصفح، ثم اضغط ▶": "Couldn’t play the recitation. Check your connection and that sound is allowed for this site, then tap ▶", "أكثر من الصلاة على النبي ﷺ": "Send abundant blessings upon the Prophet ﷺ", "الحج والعمرة": "Hajj & Umrah", "جميع الأحاديث من صحيحي البخاري ومسلم.": "All hadiths are from Sahih al-Bukhari and Sahih Muslim.", "الأحاديث النبوية من صحيحي البخاري ومسلم": "Prophetic hadiths from Sahih al-Bukhari and Sahih Muslim", "⬅ الأحاديث": "⬅ Hadiths", "الإيمان، القرآن، الصلاة، الصيام، الصدقة والزكاة، الدعاء، الذكر": "Faith, Quran, prayer, fasting, charity & zakat, supplication, dhikr", "محاسن الأخلاق، آداب المسلم": "Good character, a Muslim's etiquette", "الصلاة والزكاة، مساوئ الأخلاق، الزينة واللباس": "Prayer & zakat, bad character, adornment & dress", "جميع الأحاديث من صحيحي البخاري ومسلم فقط، ورقم كل حديث مذكور تحته.": "All hadiths are from Sahih al-Bukhari and Sahih Muslim only, with each hadith’s number shown below it.", "مقسّمة إلى ثلاثة أبواب: «فضائل الأعمال والأذكار»، و«الأخلاق والآداب»، و«المنهيات».": "Arranged in three sections: “Virtues of Deeds & Adhkar”, “Manners & Character” and “Prohibitions”.",
  "أقسام الفضائل": "Virtue topics", "🤝 الأخلاق والآداب": "🤝 Manners & Character", "أقسام الأخلاق والآداب": "Manners topics", "محاسن الأخلاق": "Good character", "التحذير من مساوئ الأخلاق": "Warnings against bad character", "التحذير من تضييع الصلاة": "Warning against neglecting prayer", "التحذير من التفريط في الصلاة والزكاة": "Warning against neglecting prayer & zakat", "أحاديث «فضائل الأعمال والأذكار» و«الأخلاق والآداب» و«المنهيات» من صحيحي البخاري ومسلم، ورقم كل حديث مذكور تحته.": "Hadiths in “Virtues of deeds & dhikr”, “Manners & Character” and “Prohibitions” are from Sahih al-Bukhari and Sahih Muslim, each with its number beneath it.", "المنهيات": "Prohibitions", "⚠️ المنهيات": "⚠️ Prohibitions", "أقسام المنهيات": "Prohibition topics", "آداب الحياة اليومية": "Daily-life etiquette", "آداب المسلم": "A Muslim's etiquette", "التحذير في الزينة واللباس": "Warnings on adornment & dress",
  "قراءة القرآن": "Reciting the Quran", "الصلاة": "Prayer", "الصيام": "Fasting", "الصدقة": "Charity", "الصدقة والزكاة": "Charity & Zakat",
  "أحاديث من صحيحي البخاري ومسلم": "Hadiths from Sahih al-Bukhari and Sahih Muslim",
  "تطبيق «القرآن الكريم والسنة النبوية» يجمع المصحف الشريف مع التلاوة والتفسير، والأذكار والأدعية، وأحاديث فضائل الأعمال، وأسماء الله الحسنى، مع سبحة إلكترونية ومواقيت الصلاة.": "The “Quran & Sunnah” app brings together the Holy Mushaf with recitation and tafsir, adhkar and supplications, hadiths on the virtues of deeds, and the Beautiful Names of Allah, with an electronic tasbih and prayer times.",
  "الأذكار والأدعية": "Adhkar & supplications", "الأحاديث": "Hadiths", "الاستخدام": "Usage",
  "صفحات المصحف الشريف بالرسم العثماني من مصحف المدينة النبوية (604 صفحات).": "Mushaf pages in Uthmani script from the Madinah Mushaf (604 pages).",
  "التلاوة بصوت الشيخ محمود خليل الحصري (مرتّل)، من موقع EveryAyah.com.": "Recitation by Sheikh Mahmoud Khalil Al-Husary (murattal), from EveryAyah.com.",
  "التفسير من كتاب «تيسير الكريم الرحمن في تفسير كلام المنان»، تأليف الشيخ عبد الرحمن بن ناصر السعدي (ت 1376هـ). والنص الإلكتروني من مكتبة QUL (qul.tarteel.ai) عبر مستودع tafsir_api على GitHub.": "Tafsir from “Taysir al-Karim al-Rahman fi Tafsir Kalam al-Mannan” by Sheikh Abdurrahman ibn Nasir As-Sa'di (d. 1376 AH). Digital text from the QUL library (qul.tarteel.ai) via the tafsir_api repository on GitHub.",
  "نص البحث في القرآن من مشروع Tanzil.net.": "Quran search text from the Tanzil.net project.",
  "أذكار الصباح والمساء والصلاة والنوم من كتاب «حصن المسلم من أذكار الكتاب والسنة»، تأليف الشيخ سعيد بن علي بن وهف القحطاني.": "Morning, evening, after-prayer and bedtime adhkar from “Hisn al-Muslim min Adhkar al-Kitab wa al-Sunnah” by Sheikh Sa'id ibn Ali ibn Wahf Al-Qahtani.",
  "الأدعية من السنة النبوية وجوامع الدعاء، ومصدر كل دعاء مذكور تحته.": "Supplications from the Sunnah and comprehensive supplications, each with its source beneath it.",
  "أحاديث «فضائل الأعمال والأذكار» من صحيحي البخاري ومسلم، ورقم كل حديث مذكور تحته.": "Hadiths in “Virtues of deeds & dhikr” are from Sahih al-Bukhari and Sahih Muslim, each with its number beneath it.",
  "من كتاب «تيسير الكريم الرحمن في تفسير كلام المنان» للشيخ عبد الرحمن بن ناصر السعدي.": "From “Taysir al-Karim al-Rahman fi Tafsir Kalam al-Mannan” by Sheikh Abdurrahman ibn Nasir As-Sa'di.",
  "ومن كتاب «أسماء الله الحسنى» لمحمد مصطفى.": "And from “The Beautiful Names of Allah” by Muhammad Mustafa.",
  "مواقيت الصلاة تُحسب داخل الجوال بطريقة تقويم أم القرى حسب موقعك، والتاريخ الهجري بتقويم أم القرى.": "Prayer times are calculated on your device using the Umm al-Qura method for your location; the Hijri date uses the Umm al-Qura calendar.",
  "❌ يجب السماح بتحديد الموقع لحساب المواقيت": "❌ Please allow location access to calculate prayer times",
  "القرآن الكريم والسنة النبوية | مصحف المدينة وأذكار وأحاديث صحيحة": "Quran & Sunnah | Madinah Mushaf, Adhkar and Authentic Hadiths",
  "📲 تثبيت التطبيق": "📲 Install the app", "تثبيت على الجهاز": "Install on this device", "✅ التطبيق مثبّت على جهازك": "✅ The app is installed on your device",
  "✨ يتوفر تحديث جديد للتطبيق": "✨ A new version of the app is available", "تحديث الآن": "Update now",
  "فتح في Chrome": "Open in Chrome", "نسخ الرابط": "Copy link", "يعمل في Safari، وفي Chrome على الإصدارات الحديثة.": "Works in Safari, and in Chrome on recent versions.",
  "يعمل بدون إنترنت بعد أول فتح، عدا التلاوة ومواقيت الصلاة.": "Works offline after the first visit, except recitation and prayer times.",
  "يمكن تثبيته على الشاشة الرئيسية للجوال كتطبيق.": "Can be installed on your phone's home screen as an app.",
  "◈ الأدعية من القرآن الكريم والسنة النبوية": "◈ Supplications from the Quran & Sunnah", "🤲 الأدعية من القرآن الكريم والسنة النبوية": "🤲 Supplications from the Quran & Sunnah",
  "أدعية القرآن الكريم مع اسم السورة ورقم الآية، وأدعية السنة النبوية مع مصدرها ورقم الحديث. اضغط على الدعاء لنسخه أو مشاركته.": "Quranic supplications with their surah and verse number, and Sunnah supplications with their source and hadith number. Tap a supplication to copy or share it.",
  "أدعية من القرآن الكريم": "Supplications from the Quran", "أدعية من السنة النبوية": "Supplications from the Sunnah", "من صحيح البخاري وصحيح مسلم": "From Sahih al-Bukhari and Sahih Muslim", "أدعية مأثورة من كتب السنة الأخرى": "Narrated supplications from other hadith books", "القرآن الكريم": "The Quran", "السنة النبوية": "The Sunnah", "الثناء على الله وتوحيده": "Praise and Tawhid", "الاستغفار والتوبة": "Seeking forgiveness", "صلاح الدين والدنيا والآخرة": "Good in religion, this life and the next", "الاستعاذة بالله": "Seeking refuge in Allah", "أوقات الإجابة وآداب الدعاء": "Times of answered prayer and etiquette of du‘a", "الرزق والبركة": "Provision and blessing", "الذرية والأهل": "Children and family", "الجنة والنجاة من النار": "Paradise and safety from the Fire", "الشفاء والعافية": "Healing and well-being", "أدعية وأذكار اليوم والليلة والمناسبات": "Daily adhkar and supplications for occasions", "للشيخ سعيد بن وهف القحطاني": "by Sheikh Sa‘id ibn Wahf al-Qahtani", "أدعية وأذكار من كتاب «حصن المسلم من أذكار الكتاب والسنة» للشيخ سعيد بن علي بن وهف القحطاني رحمه الله": "Supplications and adhkar from “Hisn al-Muslim” by Sheikh Sa‘id ibn Ali ibn Wahf al-Qahtani",
  "📜 الحديث كاملًا": "📜 Full hadith", "📄 الحديث مختصرًا": "📄 Short version",
  "🖼️ مشاركة الذكر صورة": "🖼️ Share as image",
  "＋ الفضل": "＋ Virtue", "✓ الفضل": "✓ Virtue",
  "مربع": "Square", "النص طويل على المربع فصُغّر الخط، والمقاس الطولي أوضح له": "The text is long for a square, so it was made smaller; the tall size suits it better", "طولي (ستوري)": "Tall (story)", "أصغر": "Smaller", "أكبر": "Larger", "صُغّر الخط تلقائيًا ليتسع النص في هذا المقاس": "The text was made smaller to fit this size",
  "⬅ الأبواب": "⬅ Chapters", "ابحث هنا": "Search here", "فيها ٥٤ اسمًا، وهي الأسماء التي شرحها الشيخ في تفسيره.": "It contains 54 names: those the Sheikh explained in his tafsir.", "اختر الخلفية": "Choose a background", "مشاركة الصورة": "Share image", "مشاركة صورة": "Share image", "تلقائي (يتغيّر كل مرة)": "Auto (changes each time)",
  "حصن المسلم": "Hisn al-Muslim", "أذكار وأدعية اليوم والليلة مما في الصحيحين": "Daily adhkar and duas found in Bukhari & Muslim", "أدعية المناسبات في «حصن المسلم»": "Duas for occasions in “Hisn al-Muslim”", "الاستيقاظ، الوضوء، المسجد، السفر، المطر، المرض…": "Waking, wudu, mosque, travel, rain, illness…",
  "القرآن": "Quran", "الصحيحان": "Sahihain", "المناسبات": "Occasions", "من السنة النبوية (صحيح البخاري ومسلم)": "From the Sunnah (Bukhari & Muslim)", "أدعية وأذكار المناسبات": "Supplications for occasions", "الهداية والثبات": "Guidance and steadfastness", "المغفرة والاستغفار": "Forgiveness", "الذرية والوالدين": "Offspring and parents", "الرزق والخير": "Provision and good", "صلاح الحال وشرح الصدر": "Wellbeing and ease", "الشكر": "Gratitude", "القبول والنجاة من النار": "Acceptance and safety from the Fire", "أدعية مأثورة من كتب السنة الأخرى، مكتوب تحت كل دعاء مصدره.": "Narrated supplications from other hadith books, each with its source.", "أدعية القرآن الكريم مع اسم السورة ورقم الآية، ثم أدعية السنة النبوية من صحيحي البخاري ومسلم برقم الحديث، ثم جوامع الدعاء مع مصدر كل دعاء. اضغط على الدعاء لنسخه أو مشاركته.": "Quranic supplications with surah and verse, then Sunnah supplications from Bukhari and Muslim with hadith numbers, then comprehensive supplications with their sources. Tap a supplication to copy or share it.", "إغلاق": "Close", "استماع": "Listen", "تفسير": "Tafsir", "علامة": "Bookmark", "تكبير": "Zoom",
  "من القرآن الكريم": "From the Quran", "من السنة النبوية": "From the Sunnah",
  "توقفت عند:": "You stopped at:", "أكمل القراءة": "Continue reading", "الأخلاق والآداب": "Manners & Character", "التوحيد والإيمان": "Tawhid & Faith", "حديث اليوم": "Hadith of the day", "🌟 حديث اليوم": "🌟 Hadith of the day", "📖 اقرأ كاملًا": "📖 Read in full", "📊 ملخص الأسبوع": "📊 Weekly summary", "آخر ٧ أيام": "Last 7 days", "صفحات المصحف": "Mushaf pages", "أذكار مكتملة": "Adhkar completed", "تسبيحة": "Tasbeeh", "أيام نشاط": "Active days", "ابدأ اليوم بصفحة من المصحف أو أذكار الصباح، وسيظهر تقدّمك هنا.": "Start today with a page of the Mushaf or the morning adhkar, and your progress will show here.", "📤 شارك التطبيق": "📤 Share the app", "مشاركة الرابط": "Share link", "🔍 ابحث في الأحاديث…": "🔍 Search hadiths…", "الكل": "All", "متفق عليه": "Agreed upon", "البخاري": "Bukhari", "مسلم": "Muslim", "لا توجد نتائج مطابقة": "No matching results", "كبير جدًا": "Extra large", "🖼️ صورة": "🖼️ Image", "مشاركة كصورة": "Share as image", "🙈 اختبار الحفظ: أخفِ الآيات": "🙈 Memorization test: hide ayat", "👁️ إظهار كل الآيات": "👁️ Show all ayat", "اليوم الجمعة: سورة الكهف": "Today is Friday: Surat Al-Kahf", "ليلة الجمعة: سورة الكهف": "Friday eve: Surat Al-Kahf", "قبل النوم: سورة الملك": "Before sleep: Surat Al-Mulk", "شهر رمضان المبارك": "The blessed month of Ramadan", "عيد الفطر مبارك، تقبّل الله منا ومنكم": "Eid al-Fitr Mubarak, may Allah accept from us and you", "صيام ست من شوال": "Fasting six days of Shawwal", "العشر الأوائل من ذي الحجة": "The first ten days of Dhul-Hijjah", "غدًا يوم عرفة": "Tomorrow is the Day of Arafah", "اليوم يوم عرفة": "Today is the Day of Arafah", "عيد الأضحى مبارك، تقبّل الله منا ومنكم": "Eid al-Adha Mubarak, may Allah accept from us and you", "أيام التشريق: أيام أكل وشرب وذكر لله": "Days of Tashreeq: days of eating, drinking and remembering Allah", "غدًا تاسوعاء": "Tomorrow is Tasu'a (9th Muharram)", "اليوم تاسوعاء، وغدًا عاشوراء": "Today is Tasu'a, and tomorrow is Ashura", "اليوم عاشوراء": "Today is Ashura", "غدًا تبدأ الأيام البيض (١٣، ١٤، ١٥)": "The White Days (13, 14, 15) begin tomorrow", "الأيام البيض (١٣، ١٤، ١٥)": "The White Days (13, 14, 15)", "غدًا الإثنين: صيام تطوع": "Tomorrow is Monday: voluntary fast", "غدًا الخميس: صيام تطوع": "Tomorrow is Thursday: voluntary fast", "مواقيت الصلاة والتاريخ الهجري": "Prayer times & Hijri date", "مصادر أخرى": "Other sources", "الخصوصية": "Privacy", "📸 صورة": "📸 Image",
  "💾 النسخة الاحتياطية": "💾 Backup", "حفظ نسخة": "Save backup", "استرجاع نسخة": "Restore backup",
  "تحفظ المفضلة والختمة وختمة التدبّر والإعدادات في ملف، لاسترجاعها عند تغيير الجوال.": "Saves favorites, khatma progress, contemplation and settings to a file, to restore them on a new phone.",
  "التثبيت على الجهاز": "Install on your device",
  "📗 خطة الحفظ والمراجعة": "📗 Memorization & review plan", "ابدأ خطة حفظ": "Start a memorization plan", "ابدأ الخطة": "Start the plan",
  "🎧 استمع وكرّر": "🎧 Listen & repeat", "✅ حفظت ورد اليوم وراجعت": "✅ Memorized & reviewed today", "تعديل خطة الحفظ": "Edit memorization plan",
  "القراءة": "Read", "متابعة": "Continue", "العلامة": "Bookmark", "الختمة": "Khatma", "التدبّر": "Reflect", "الحفظ": "Memorize", "بلا إنترنت": "Offline", "ابدأ": "Start", "حفظ": "Save", "محفوظ ✓": "Saved ✓", "انتقال إلى صفحة رقم…": "Go to page…",
  "حديث واحد": "1 hadith", "حديثان": "2 hadiths",
  "المعنى:": "Meaning:", "الورود:": "Occurrence:", "الشاهد:": "Evidence:",
  // المفضلة والبحث
  "⭐ المفضلة": "⭐ Favorites", "🔍 البحث": "🔍 Search",
  "لا توجد عناصر في المفضلة بعد.": "No favorites yet.", "اضغط «☆ أضف للمفضلة» تحت أي دعاء أو حديث.": "Tap “☆ Add to favorites” under any supplication or hadith.",
  "ابحث في الأدعية والأحاديث والأذكار والأسماء…": "Search supplications, hadiths, adhkar and names…",
  "اكتب كلمتين أو أكثر للبحث في الأدعية والأحاديث والأذكار وأسماء الله الحسنى.": "Type two or more letters to search supplications, hadiths, adhkar and the Names of Allah.",
  // المواقيت
  "🕰️ مواقيت الصلاة": "🕰️ Prayer times", "📍 جارٍ تحديد موقعك…": "📍 Finding your location…", "⏳ جارٍ حساب الصلاة القادمة…": "⏳ Calculating the next prayer…",
  "الفجر": "Fajr", "الشروق": "Sunrise", "الظهر": "Dhuhr", "العصر": "Asr", "المغرب": "Maghrib", "العشاء": "Isha",
  "📴 لا يوجد اتصال بالإنترنت – تم عرض آخر مواقيت محفوظة": "📴 No internet connection – showing the last saved times",
  "❌ جهازك لا يدعم تحديد الموقع": "❌ Your device doesn't support location",
  "⚠️ فشل الجلب – تم عرض آخر مواقيت محفوظة": "⚠️ Couldn't fetch – showing the last saved times",
  "❌ يجب السماح بتحديد الموقع": "❌ Please allow location access",
  "📴 تم عرض آخر مواقيت محفوظة": "📴 Showing the last saved times", "⚠️ لا توجد مواقيت صلاة محفوظة": "⚠️ No saved prayer times",
  // الإعدادات
  "⚙️ الإعدادات": "⚙️ Settings", "🌐 اللغة / Language": "🌐 Language / \u2067اللغة\u2069", "العربية": "العربية",
  "🌓 المظهر": "🌓 Appearance", "تلقائي (حسب إعداد الجوال)": "Automatic (follow phone)", "فاتح": "Light", "داكن": "Dark",
  "🔔 تنبيه الاكتمال": "🔔 Completion alert", "بدون تنبيه": "No alert", "اهتزاز": "Vibrate", "صوت": "Sound",
  "📳 اهتزاز خفيف مع كل ضغطة": "📳 Light vibration on each tap", "مفعّل": "On", "متوقف": "Off",
  "🔤 حجم الخط": "🔤 Font size", "صغير": "Small", "متوسط (افتراضي)": "Medium (default)", "كبير": "Large",
  "🌙 تعديل التاريخ الهجري": "🌙 Hijri date adjustment", "قبل يومين": "2 days earlier", "قبل يوم": "1 day earlier",
  "بدون تعديل (تقويم أم القرى)": "No adjustment (Umm al-Qura)", "بعد يوم": "1 day later", "بعد يومين": "2 days later",
  "عرض التقويم الشهري ◀": "View monthly calendar ▶", "📅 التقويم": "📅 Calendar",
  "الشهر السابق": "Previous month", "الشهر التالي": "Next month",
  // المصحف
  "ابدأ القراءة": "Start reading", "متابعة القراءة": "Continue reading", "من سورة الفاتحة": "From Surah Al-Fatiha",
  "🔖 العلامة": "🔖 Bookmark", "لا توجد": "None", "انتقال": "Go", "رقم الصفحة": "Page number",
  "السور": "Surahs", "الأجزاء": "Juz", "البحث في القرآن": "Search the Quran",
  "🔍 ابحث عن سورة": "🔍 Find a surah", "🔍 اكتب كلمة من القرآن، مثل: الصبر": "🔍 Type an Arabic word from the Quran, e.g. الصبر",
  "لا توجد سورة بهذا الاسم": "No surah by that name",
  "📥 تحميل المصحف للقراءة بدون إنترنت": "📥 Download the Mushaf for offline reading",
  "تحميل المصحف والتفسير (حوالي 126 ميجابايت)": "Download the Mushaf and tafsir (about 126 MB)",
  "يُفضّل التحميل عبر الواي فاي. يكفي مرة واحدة، ولا يشمل التلاوة الصوتية.": "Wi-Fi is recommended. Needed only once; recitation audio is not included.",
  "الصفحات التي تقرؤها تُحفظ تلقائيًا لتفتح بدون إنترنت.": "Pages you read are saved automatically for offline use.",
  "⬇️ حفظ المصحف والتفسير للقراءة بدون إنترنت (حوالي 126 ميجابايت)": "⬇️ Save the Mushaf and tafsir for offline reading (about 126 MB)",
  "✅ المصحف والتفسير محفوظان كاملين على جهازك ويعملان بدون إنترنت.": "✅ The Mushaf and tafsir are fully saved on your device and work offline.",
  "لم تضع علامة بعد. افتح المصحف واضغط 🔖 لوضع علامة على الصفحة.": "No bookmark yet. Open the Mushaf and tap 🔖 to bookmark a page.",
  "قارئ المصحف": "Mushaf reader", "صفحة من المصحف": "Mushaf page", "وضع علامة": "Bookmark", "تكبير": "Zoom",
  "جارٍ تحميل الصفحة…": "Loading page…", "تعذّر تحميل الصفحة. تأكد من الاتصال بالإنترنت.": "Couldn't load the page. Check your internet connection.",
  "▶ السابقة": "▶ Previous", "التالية ◀": "Next ◀", "الصفحة السابقة": "Previous page", "الصفحة التالية": "Next page", "الصفحة": "Page",
  "أُزيلت العلامة": "Bookmark removed",
  // التلاوة
  "الاستماع بصوت الشيخ الحصري": "Listen – Sheikh Al-Husary", "الشيخ محمود خليل الحصري": "Sheikh Mahmoud Khalil Al-Husary",
  "إيقاف مؤقت": "Pause", "تشغيل": "Play", "إيقاف التلاوة": "Stop recitation", "تفسير الآية": "Verse explanation",
  "التكرار والحفظ": "Repeat & memorize", "مؤقت الإيقاف": "Sleep timer",
  "تعذّر تحميل بيانات الآيات. تأكد من الاتصال.": "Couldn't load verse data. Check your connection.",
  "تعذّر تشغيل التلاوة. تأكد من الاتصال بالإنترنت ثم اضغط ▶": "Couldn't play the recitation. Check your internet connection, then tap ▶",
  "✅ انتهى تكرار المقطع": "✅ Passage repetition finished", "⏲ توقفت التلاوة حسب المؤقت": "⏲ Recitation stopped by the timer",
  "صدق الله العظيم": "Sadaqa Allahu al-'Azim", "🔁 تكرار الآية مفعّل": "🔁 Verse repeat on", "أُلغي تكرار الآية": "Verse repeat off",
  "⏲ إيقاف التلاوة تلقائيًا": "⏲ Stop recitation automatically",
  "بعد 15 دقيقة": "After 15 minutes", "بعد 30 دقيقة": "After 30 minutes", "بعد 45 دقيقة": "After 45 minutes", "بعد ساعة": "After 1 hour",
  "عند نهاية السورة": "At the end of the surah", "عند نهاية الصفحة": "At the end of the page", "إلغاء المؤقت": "Cancel timer",
  "⏲ تم ضبط المؤقت": "⏲ Timer set", "أُلغي المؤقت": "Timer cancelled",
  "🔁 التكرار والحفظ": "🔁 Repeat & memorize", "تكرار الآية الحالية باستمرار": "Repeat the current verse continuously",
  "✓ تكرار الآية الحالية باستمرار": "✓ Repeat the current verse continuously",
  "من الآية": "From verse", "إلى الآية": "To verse", "تكرار المقطع": "Repeat passage", "تكرار كل آية": "Repeat each verse", "مرات": "times",
  "▶ ابدأ التكرار": "▶ Start repeating", "إلغاء تكرار المقطع": "Cancel passage repeat", "أُلغي تكرار المقطع": "Passage repeat cancelled",
  // التفسير
  "جارٍ تحميل التفسير…": "Loading explanation…", "مقدمة المجلد من الكتاب": "Volume introduction from the book", "تفسير السعدي": "Tafsir As-Sa'di", "📘 تفسير السعدي · اختر الآية": "📘 Tafsir As-Sa'di · choose a verse", "آيات هذه الصفحة. ويمكنك أيضًا الضغط مطوّلًا على أي آية في الصفحة لفتح تفسيرها.": "Verses on this page. You can also long-press any verse on the page to open its explanation.", "تعذّر تحميل تفسير هذه السورة. للقراءة بدون إنترنت: افتح الإعدادات وأنت متصل، واضغط «تحميل المصحف والتفسير».": "Couldn't load this surah's explanation. For offline use, go to Settings while connected and tap “Download the Mushaf and tafsir”.",
  "▶ السابق": "◀ Previous", "التالي ◀": "Next ▶", "🎧 استمع للآية": "🎧 Listen to the verse",
  "المصدر: تيسير الكريم الرحمن في تفسير كلام المنان، للشيخ عبد الرحمن بن ناصر السعدي.": "Source: Taysir al-Karim al-Rahman fi Tafsir Kalam al-Mannan, by Sheikh Abdurrahman ibn Nasir As-Sa'di (Arabic).",
  // الختمة
  "📅 الختمة والورد اليومي": "📅 Khatma & daily portion", "حدّد مدة ختمتك، وسيعرض لك التطبيق ورد كل يوم ويحسب تقدّمك.": "Choose how long your khatma should take; the app will show each day's portion and track your progress.",
  "ابدأ ختمة": "Start a khatma", "📅 ابدأ ختمة جديدة": "📅 Start a new khatma", "ابدأ ختمة جديدة": "Start a new khatma",
  "اختر مدة الختمة. تبدأ من الصفحة الأولى، ويتقدّم الحساب كلما قرأت الصفحات بالترتيب.": "Choose the khatma length. It starts at page 1, and progress advances as you read pages in order.",
  "شهر (30 يومًا)": "1 month (30 days)", "شهران (60 يومًا)": "2 months (60 days)", "مدة أخرى بالأيام": "Other length in days", "مثل 40": "e.g. 40",
  "اكتب عدد أيام من 1 إلى 365": "Enter a number of days from 1 to 365", "تعديل الختمة": "Edit khatma", "قرأت حتى صفحة": "I've read up to page",
  "إلغاء الختمة": "Cancel khatma", "هل تريد إلغاء الختمة الحالية؟": "Cancel the current khatma?",
  "📖 اقرأ وردك": "📖 Read your portion", "✅ أنهيت ورد اليوم": "✅ Today's portion is done",
  "✅ أتممت ورد اليوم، تقبّل الله منك": "✅ Today's portion is done – may Allah accept it from you",
  "🎉 أتممت الختمة، تقبّل الله منك": "🎉 Khatma complete – may Allah accept it from you",
  // البحث في القرآن
  "اكتب كلمة أو أكثر (حرفان على الأقل).": "Type an Arabic word or more (at least 2 letters).", "جارٍ تحميل نص القرآن…": "Loading the Quran text…",
  "تعذّر تحميل نص القرآن. تأكد من الاتصال.": "Couldn't load the Quran text. Check your connection.", "لا توجد آيات بهذه الكلمة.": "No verses contain this word.",
  // ختمة التدبر
  "🌱 ختمة التدبّر": "🌱 Contemplation plan", "ابدأ ختمة تدبّر": "Start a contemplation plan", "ابدأ ختمة تدبّر جديدة": "Start a new contemplation plan",
  "وِرد صغير كل يوم تقرؤه بتمهّل، مع تفسيره، وتكتب ما تدبّرته.": "A small daily portion to read slowly, with its explanation, and a note of what you reflected on.",
  "🎉 أتممت ختمة التدبّر، تقبّل الله منك": "🎉 Contemplation plan complete – may Allah accept it from you",
  "اختر مقدار الورد اليومي. لا يتقدّم الورد إلا عندما تضغط «تدبّرت هذا الورد»، فلا يتراكم عليك شيء.": "Choose the daily amount. It only moves on when you tap “I've reflected on this”, so nothing piles up.",
  "آية واحدة كل يوم": "One verse a day", "آيتان كل يوم": "Two verses a day", "صفحة (وجه) كل يوم": "One page a day", "نصف وجه كل يوم": "Half a page a day", "تراجع": "Cancel", "ورد اليوم": "Today's portion", "✓ اليوم": "✓ Today", "حسنًا": "OK", "استرجاع": "Restore", "نعم، ألغِ الختمة": "Yes, cancel it", "نعم، ألغِ الخطة": "Yes, cancel the plan", "هل تريد إلغاء خطة الحفظ؟": "Cancel the memorization plan?", "تعذّر تحميل بيانات المصحف. تأكد من الاتصال.": "Couldn't load the Mushaf data. Check your connection.", "سيتم استرجاع المفضلة والختمة والإعدادات من الملف. هل تريد المتابعة؟": "Favorites, khatma and settings will be restored from the file. Continue?", "الملف غير صالح. اختر ملف النسخة الاحتياطية الذي حفظته من التطبيق.": "Invalid file. Choose the backup file you saved from the app.", "تم الاسترجاع بنجاح، وسيُعاد تحميل التطبيق.": "Restored successfully. The app will reload.", "أو عدد آيات تحدده كل يوم": "Or choose a number of verses a day", "اعتمد": "Apply", "عدد آيات أحدده…": "Number of verses…", "وجهان": "Two pages", "وجه كامل": "Full page", "نصف وجه": "Half a page", "وجه كل يوم": "One page a day", "وجهان كل يوم": "Two pages a day",
  "تُختم في نحو 17 سنة": "completes in about 17 years", "تُختم في نحو 8 سنوات ونصف": "completes in about 8½ years", "تُختم في نحو سنة و8 أشهر": "completes in about 1 year 8 months", "تُختم في نحو 3 سنوات و4 أشهر": "completes in about 3 years 4 months", "تُختم في نحو 10 أشهر": "completes in about 10 months",
  "البدء من صفحة": "Start from page", "📘 التفسير": "📘 Explanation", "📖 المصحف": "📖 Mushaf", "🎧 استمع": "🎧 Listen",
  "✍️ ما تدبّرته من هذا الورد (يُحفظ على جهازك)": "✍️ What you reflected on (saved on your device)",
  "✅ تدبّرت هذا الورد": "✅ I've reflected on this", "تعديل ختمة التدبّر": "Edit contemplation plan", "▶ الرجوع للورد السابق": "◀ Back to the previous portion",
  "إلغاء ختمة التدبّر": "Cancel contemplation plan", "هل تريد إلغاء ختمة التدبّر؟": "Cancel the contemplation plan?",
  "✅ تقبّل الله منك": "✅ May Allah accept it from you", "🌱 بدأت ختمة التدبّر، بارك الله فيك": "🌱 Contemplation plan started – may Allah bless you",
  "✅ تدبّرت ورد اليوم، أحسن الله إليك. هذا وِرد الغد إن أحببت أن تتقدّم:": "✅ Today's portion is done. Here is tomorrow's, if you'd like to go ahead:",
  "جارٍ تحميل الآيات…": "Loading verses…", "تعذّر تحميل الآيات. تأكد من الاتصال.": "Couldn't load the verses. Check your connection.",
  // التقويم
  "الرقم الكبير: اليوم الميلادي · الرقم الصغير: اليوم الهجري (تقويم أم القرى)": "Large number: Gregorian day · small number: Hijri day (Umm al-Qura)"
};

const _lat = x => String(x).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const I18N_RULES = [
  [/^([٠-٩\d]+) نتيجة$/, m => _lat(m[1]) + (_lat(m[1]) === "1" ? " result" : " results")],
  [/^عرض المزيد \(([٠-٩\d]+)\)$/, m => "Show more (" + _lat(m[1]) + ")"],
  [/^سورة (.+?) · الآية ([٠-٩\d]+)(?: · صفحة ([٠-٩\d]+))?$/, m => `${surahEnName(m[1])} · Verse ${_lat(m[2])}` + (m[3] ? ` · Page ${_lat(m[3])}` : "")],
  [/^(.+?) \(([٠-٩\d]+)\)$/, m => { const t = trUI(m[1]); return t ? t + " (" + _lat(m[2]) + ")" : null; }],
  [/^الثلث الأخير · بقي على الفجر (.+)$/, m => "Last third of the night · Fajr in " + m[1].replace(" دقيقة", " min")],
  [/^(✨ )?فضل سورة (.+)$/, m => (m[1] || "") + "Virtue of " + m[2].split(" و").map(x => trUI(x) || x).join(" & ")],
  [/^القبلة على بُعد (\d+)° من الشمال باتجاه عقارب الساعة$/, m => "Qibla is " + m[1] + "° clockwise from north"],
  [/^أدِر الجوال حتى يشير السهم إلى الأعلى \((\d+)°\)$/, m => "Turn your phone until the arrow points up (" + m[1] + "°)"],
  [/^أكمل الاستماع: سورة (.+)، الآية (.+)$/, m => "Continue listening: " + (trUI(m[1]) || m[1]) + ", ayah " + m[2]],
  [/^قُرئت بعد صلاة (.+)$/, m => "Done after " + ({ "الفجر":"Fajr","الظهر":"Dhuhr","العصر":"Asr","المغرب":"Maghrib","العشاء":"Isha" }[m[1]] || m[1])],
  [/^لا توجد نتائج لـ «(.*)»$/, m => "No results for “" + m[1] + "”"],
  [/^ابحث في القرآن عن «(.*)»$/, m => "Search the Quran for “" + m[1] + "”"],
  [/^الختمة (\d+)٪ · (.+?)(?: · ورد اليوم (\d+) صفحة| · أنهيت ورد اليوم)$/, m => "Khatma " + m[1] + "% · " + (trUI(m[2]) || m[2]) + (m[3] ? " · today's wird " + m[3] + " pages" : " · today's wird done")],
  [/^أنجزت الورد في ([٠-٩\d]+) (?:يوم|يومين|أيام|يومًا) هذا الشهر$/, m => "Wird done on " + m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)) + " day" + (m[1] === "١" ? "" : "s") + " this month"],
  [/^(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر) ([٠-٩]{4})$/, m => ["January","February","March","April","May","June","July","August","September","October","November","December"][["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"].indexOf(m[1])] + " " + m[2].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))],
  [/^([٠-٩\d]+) (ملاحظات|ملاحظة)$/, m => m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)) + " notes"],
  [/^([٠-٩\d]+) من ([٠-٩\d]+)$/, m => m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)) + " of " + m[2].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))],
  [/^آخر نسخة: ([٠-٩\d\/]+)( · مرّ أكثر من شهر، ويُستحسن حفظ نسخة جديدة\.)?$/, m => "Last backup: " + m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)) + (m[2] ? " · Over a month ago, saving a new one is recommended." : "")],
  [/^الحزب ([٠-٩\d]+) · (.+) ([٠-٩\d]+)$/, m => "Hizb " + m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)) + " · " + m[2] + " " + m[3].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))],
  [/^(\d+|[٠-٩]+) علامات$/, m => m[1] + " bookmarks"],
  [/^ابدأ ورد اليوم من صفحة (\d+)$/, m => "Start today's wird from page " + m[1]],
  [/^🌱 ختمة التدبّر · (.+) كل يوم$/, m => `🌱 Contemplation · ${({"آية":"a verse","آيتان":"two verses","صفحة":"a page","نصف وجه":"half a page","وجه":"a page","وجهان":"two pages"})[m[1]] || (m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/ آيات| آية/, "") + " verses")} a day`],
  [/^(\d+) يوم(?: · 📆 (\d+) متتالية)?$/, m => `${m[1]} days` + (m[2] ? ` · 📆 ${m[2]} in a row` : "")],
  [/^أنجزت ([\d.]+)٪ من القرآن$/, m => `${m[1]}% of the Quran done`],
  [/^📄 صفحة (\d+) · سورة (.+)$/, m => `📄 Page ${m[1]} · Surah ${surahListEn(m[2])}`],
  [/^صفحة (\d+) من (\d+)$/, m => `Page ${m[1]} of ${m[2]}`],
  [/^صفحة (\d+) · سورة (.+)$/, m => `Page ${m[1]} · Surah ${surahListEn(m[2])}`],
  [/^المصحف – صفحة (\d+) · سورة (.+)$/, m => `Mushaf – page ${m[1]} · Surah ${surahListEn(m[2])}`],
  [/^تفسير السعدي · سورة (.+?) · الآية (\d+)$/, m => `Tafsir As-Sa'di · ${surahEnName(m[1])} · Verse ${m[2]}`],
  [/^سورة (.+?) · الآية (\d+) · صفحة (\d+)$/, m => `${surahEnName(m[1])} · Verse ${m[2]} · Page ${m[3]}`],
  [/^سورة (.+?) · الآية (\d+)(?: · تكرار (\d+)\/(\d+))?$/, m => `${surahEnName(m[1])} · Verse ${m[2]}` + (m[3] ? ` · Repeat ${m[3]}/${m[4]}` : "")],
  [/^سورة (.+?) · البسملة(?: · تكرار (\d+)\/(\d+))?$/, m => `${surahEnName(m[1])} · Basmala` + (m[2] ? ` · Repeat ${m[2]}/${m[3]}` : "")],
  [/^سورة (.+?) – الآية (\d+)$/, m => `${surahEnName(m[1])} – Verse ${m[2]}`],
  [/^تكرار مقطع للحفظ · سورة (.+)$/, m => `Repeat a passage to memorize · ${surahEnName(m[1])}`],
  [/^سورة (.+)$/, m => `Surah ${surahListEn(m[1])}`],
  [/^الآية (\d+)$/, m => `Verse ${m[1]}`],
  [/^ص (\d+)$/, m => `p. ${m[1]}`],
  [/^الجزء (.+)$/, m => { const i = JUZ_AR.indexOf(m[1]); return i >= 0 ? `Juz ${i + 1}` : null; }],
  [/^ورد اليوم · ([٠-٩]+)٪$/, m => `Today · ${m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))}%`],
  [/^(\d+) صفحة يوميًا تقريبًا$/, m => `about ${m[1]} pages a day`],
  [/^📗 خطة الحفظ · (.+) يوميًا$/, m => `📗 Memorization · ${({"نصف وجه":"half a page","وجه":"a page","وجهان":"two pages","آية":"1 verse","آيتان":"2 verses"})[m[1]] || (m[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/ آيات| آية/, "") + " verses")} a day`],
  [/^(\d+) أيام$/, m => `${m[1]} days`],
  [/^(\d+) (?:أحاديث|حديثًا)$/, m => `${m[1]} hadiths`],
  [/^الذكر (\d+) من (\d+)$/, m => `Dhikr ${m[1]} of ${m[2]}`],
  [/^اليوم (\d+) من (\d+)$/, m => `Day ${m[1]} of ${m[2]}`],
  [/^📅 ختمة في (\d+) يومًا$/, m => `📅 Khatma in ${m[1]} days`],
  [/^قرأت حتى صفحة (\d+) من (\d+) \((\d+)٪\)$/, m => `Read up to page ${m[1]} of ${m[2]} (${m[3]}%)`],
  [/^ورد اليوم: (\d+) صفحة$/, m => `Today's portion: ${m[1]} pages`],
  [/^ورد اليوم: من صفحة (\d+) إلى صفحة (\d+)$/, m => `Today's portion: page ${m[1]} to page ${m[2]}`],
  [/^✅ أنهيت ورد اليوم، وأنت متقدّم (\d+) صفحة$/, m => `✅ Today's portion is done – you're ${m[1]} pages ahead`],
  [/^⚠️ عليك (\d+) صفحة من الأيام السابقة$/, m => `⚠️ You have ${m[1]} pages left from previous days`],
  [/^بدأت ختمة في (\d+) يومًا، وفقك الله$/, m => `Khatma of ${m[1]} days started – may Allah help you`],
  [/^يشمل هذا التفسير الآيات (\d+)–(\d+)$/, m => `This explanation covers verses ${m[1]}–${m[2]}`],
  [/^المؤقت الحالي: بعد (\d+) دقيقة تقريبًا$/, m => `Current timer: in about ${m[1]} minutes`],
  [/^المؤقت الحالي: عند نهاية (السورة|الصفحة)$/, m => `Current timer: at the end of the ${m[1] === "السورة" ? "surah" : "page"}`],
  [/^عدد الآيات: (\d+)( \(تظهر أول 150\))?$/, m => `${m[1]} verses` + (m[2] ? " (showing the first 150)" : "")],
  [/^🔖 وُضعت العلامة على صفحة (\d+)$/, m => `🔖 Bookmarked page ${m[1]}`],
  [/^محفوظ على جهازك (\d+) صفحة من (\d+)\. الصفحات التي تقرؤها تُحفظ تلقائيًا\.$/, m => `${m[1]} of ${m[2]} pages saved on your device. Pages you read are saved automatically.`],
  [/^جارٍ الحفظ… (\d+)٪$/, m => `Saving… ${m[1]}%`],
  [/^تعذّر حفظ (\d+) صفحة\. تأكد من الاتصال ثم اضغط الزر مرة أخرى\.$/, m => `Couldn't save ${m[1]} pages. Check your connection and tap the button again.`],
  [/^تم تعيين الحد: (\d+)$/, m => `Target set: ${m[1]}`],
  [/^التكرار: (.+)$/, m => `Repeat: ${m[1]}`],
  [/^(\d+) نتيجة$/, m => `${m[1]} results`],
  [/^🔢 (\d+) مرة$/, m => `🔢 ${m[1]} times`],
  [/^لا توجد نتائج لـ «(.*)»$/, m => `No results for “${m[1]}”`],
  [/^🕌 حان وقت صلاة (.+)$/, m => `🕌 It's time for ${PRAYER_EN[m[1]] || m[1]} prayer`],
  [/^🕰️ الصلاة القادمة: (\S+) ⏳ بعد: (.+)$/, m => `🕰️ Next prayer: ${PRAYER_EN[m[1]] || m[1]}\n⏳ In: ${m[2]}`],
  [/^🕰️ (الفجر|الظهر|العصر|المغرب|العشاء) (.+)$/, m => `🕰️ ${PRAYER_EN[m[1]]} ${ampm(m[2])}`],
  [/^(\d{1,2}:\d{2}) (ص|م)$/, m => ampm(m[0])],
  [/^(\d+) (?:دقيقة)$/, m => `${m[1]} min`]
];

let I18N_NORM = null;   // نسخة موحّدة الترتيب للتشكيل (مثل الشدة والكسرة) لتطابق النصوص مهما اختلف ترتيب كتابتها
let I18N_STRIP = null;
function trUI(text){
  const t = String(text).replace(/\s+/g, " ").trim();
  if (!t) return null;
  if (Object.prototype.hasOwnProperty.call(I18N_EN, t)) return I18N_EN[t];
  if (!I18N_NORM) { I18N_NORM = {}; for (const k in I18N_EN) I18N_NORM[k.normalize("NFC")] = I18N_EN[k]; }
  const tn = t.normalize("NFC");
  if (Object.prototype.hasOwnProperty.call(I18N_NORM, tn)) return I18N_NORM[tn];
  // بعد تحويل الإيموجي إلى أيقونات: مطابقة المفتاح دون الإيموجي في بدايته
  if (!I18N_STRIP) {
    I18N_STRIP = {};
    const lead = /^[\s\u2600-\u27BF\u2B50\u23F0-\u23FF\uFE0F\u200d]*(?:[\uD83C-\uDBFF][\uDC00-\uDFFF][\uFE0F\u200d]*)*\s*/;
    for (const k in I18N_EN) {
      const sk = k.replace(lead, "").normalize("NFC");
      if (sk && sk !== k && !(sk in I18N_STRIP)) I18N_STRIP[sk] = String(I18N_EN[k]).replace(lead, "");
    }
  }
  if (Object.prototype.hasOwnProperty.call(I18N_STRIP, tn)) return I18N_STRIP[tn];
  for (const [re, fn] of I18N_RULES) {
    const m = t.match(re);
    if (m) { const r = fn(m); if (r) return r; }
  }
  return null;
}
/* لاستخدامها في الكود: تعيد الترجمة في الوضع الإنجليزي أو النص نفسه */
function tr(text){ if (currentLang() !== "en") return text; const r = trUI(text); return r == null ? text : r; }

/* عناصر محتوى لا تُترجم أبدًا */
const I18N_SKIP = ".asma-card p, .asma-name, .asma-ev, .asma-desc, .asma-card h3, .asma-author, .hadith-text, .hadith-head, .hadith-source, .hadith-note, .dua-content p, .dua-list, .dua-source, .dua-group-title, #zikr, .tf-text, .zikrText:not(#locationStatus):not(#nextPrayerBox), .complete, .ayah-text, .qs-text, script, style, [data-noi18n]";

function translateNode(n){
  if (n.nodeType === 3) {
    const p = n.parentElement;
    if (!p || p.closest(I18N_SKIP)) return;
    const v = n.nodeValue;
    if (!/[؀-ۿ]/.test(v)) return;
    const r = trUI(v);
    if (r != null && r !== v.trim()) {
      const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
      n.nodeValue = lead + r + trail;
    }
    return;
  }
  if (n.nodeType !== 1) return;
  if (n.matches && n.matches(I18N_SKIP)) return;
  for (const a of ["placeholder", "aria-label", "title", "alt"]) {
    const v = n.getAttribute && n.getAttribute(a);
    if (v && /[؀-ۿ]/.test(v)) { const r = trUI(v); if (r != null) n.setAttribute(a, r); }
  }
  for (const c of n.childNodes) translateNode(c);
}

function applyLangEarly(){
  if (currentLang() !== "en") return;
  document.documentElement.lang = "en";
  document.documentElement.dir = "ltr";
  document.documentElement.classList.add("lang-en");
}
applyLangEarly();

function startI18n(){
  if (currentLang() !== "en") return;
  translateNode(document.body);
  const t = trUI(document.title); if (t) document.title = t;
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === "characterData") translateNode(m.target);
      else if (m.type === "attributes") translateNode(m.target);
      else m.addedNodes.forEach(translateNode);
    }
  }).observe(document.body, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:["placeholder", "aria-label", "title", "alt"] });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startI18n);
else startI18n();
