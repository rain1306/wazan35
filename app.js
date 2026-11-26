(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Complete 35 Chapters of Matan al-Bina' wa al-Asas with exact 3D letters (Wazan & Mauzun)
  const BAB_DATA = [
    // FASE 1: 6 Bab Tsulatsi Mujarrad
    { id: 1, fase: 1, namaFase: "Fase 1 • Tsulātsī Mujarrad", judul: "Fa'ala — Yaf'ulu", wazanB: "فَعَلَ — يَفْعُلُ", mauzunB: "نَصَرَ — يَنْصُرُ", ciri: "Māḍī fatḥah 'ain, muḍāri' ḍammah 'ain", faedah: "Umumnya muta'addī, terkadang lāzim", tambahan: 0, contohB: "نَصَرَ زَيْدٌ عَمْرًا", tilesW: [{t:"فَ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"نَ",r:1},{t:"صَ",r:1},{t:"رَ",r:1}] },
    { id: 2, fase: 1, namaFase: "Fase 1 • Tsulātsī Mujarrad", judul: "Fa'ala — Yaf'ilu", wazanB: "فَعَلَ — يَفْعِلُ", mauzunB: "ضَرَبَ — يَضْرِبُ", ciri: "Māḍī fatḥah 'ain, muḍāri' kasrah 'ain", faedah: "Umumnya muta'addī, terkadang lāzim", tambahan: 0, contohB: "جَلَسَ زَيْدٌ فِي الْفَصْلِ", tilesW: [{t:"فَ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"ضَ",r:1},{t:"رَ",r:1},{t:"بَ",r:1}] },
    { id: 3, fase: 1, namaFase: "Fase 1 • Tsulātsī Mujarrad", judul: "Fa'ala — Yaf'alu", wazanB: "فَعَلَ — يَفْعَلُ", mauzunB: "فَتَحَ — يَفْتَحُ", ciri: "Māḍī fatḥah 'ain, muḍāri' fatḥah 'ain (umumnya ada huruf ḥalqī)", faedah: "Muta'addī atau lāzim", tambahan: 0, contohB: "فَتَحَ الطَّالِبُ الْبَابَ", tilesW: [{t:"فَ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"فَ",r:1},{t:"تَ",r:1},{t:"حَ",r:1}] },
    { id: 4, fase: 1, namaFase: "Fase 1 • Tsulātsī Mujarrad", judul: "Fa'ila — Yaf'alu", wazanB: "فَعِلَ — يَفْعَلُ", mauzunB: "عَلِمَ — يَعْلَمُ", ciri: "Māḍī kasrah 'ain, muḍāri' fatḥah 'ain", faedah: "Muta'addī atau lāzim (banyak untuk keadaan/ilmu)", tambahan: 0, contohB: "عَلِمَ زَيْدٌ الْمَسْأَلَةَ", tilesW: [{t:"فَ",r:1},{t:"عِ",r:1},{t:"لَ",r:1}], tilesM: [{t:"عَ",r:1},{t:"لِ",r:1},{t:"مَ",r:1}] },
    { id: 5, fase: 1, namaFase: "Fase 1 • Tsulātsī Mujarrad", judul: "Fa'ula — Yaf'ulu", wazanB: "فَعُلَ — يَفْعُلُ", mauzunB: "حَسُنَ — يَحْسُنُ", ciri: "Māḍī ḍammah 'ain, muḍāri' ḍammah 'ain", faedah: "Khusus lāzim (sifat bawaan/tabiat)", tambahan: 0, contohB: "حَسُنَ خُلُقُ الطَّالِبِ", tilesW: [{t:"فَ",r:1},{t:"عُ",r:1},{t:"لَ",r:1}], tilesM: [{t:"حَ",r:1},{t:"سُ",r:1},{t:"نَ",r:1}] },
    { id: 6, fase: 1, namaFase: "Fase 1 • Tsulātsī Mujarrad", judul: "Fa'ila — Yaf'ilu", wazanB: "فَعِلَ — يَفْعِلُ", mauzunB: "حَسِبَ — يَحْسِبُ", ciri: "Māḍī kasrah 'ain, muḍāri' kasrah 'ain", faedah: "Muta'addī atau lāzim (jumlah kata terbatas)", tambahan: 0, contohB: "حَسِبَ زَيْدٌ الْأَمْرَ سَهْلًا", tilesW: [{t:"فَ",r:1},{t:"عِ",r:1},{t:"لَ",r:1}], tilesM: [{t:"حَ",r:1},{t:"سِ",r:1},{t:"بَ",r:1}] },

    // FASE 2: 3 Bab Tsulatsi Mazid +1
    { id: 7, fase: 2, namaFase: "Fase 2 • Tsulātsī Mazīd +1", judul: "Af'ala — Yuf'ilu", wazanB: "أَفْعَلَ — يُفْعِلُ", mauzunB: "أَكْرَمَ — يُكْرِمُ", ciri: "Tambahan hamzah di awal fi'il māḍī", faedah: "Ta'diyah (menjadikan muta'addī), terkadang lāzim", tambahan: 1, contohB: "أَكْرَمَ زَيْدٌ الضَّيْفَ", tilesW: [{t:"أَ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"أَ",r:0},{t:"كْ",r:1},{t:"رَ",r:1},{t:"مَ",r:1}] },
    { id: 8, fase: 2, namaFase: "Fase 2 • Tsulātsī Mazīd +1", judul: "Fa''ala — Yufa''ilu", wazanB: "فَعَّلَ — يُفَعِّلُ", mauzunB: "فَرَّحَ — يُفَرِّحُ", ciri: "Tasydīd (penggandaan) pada 'ain fi'il", faedah: "Taktsīr (memperbanyak/intensitas) & ta'diyah", tambahan: 1, contohB: "عَلَّمَ الْأُسْتَاذُ التَّلَامِيذَ", tilesW: [{t:"فَ",r:1},{t:"عْ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"فَ",r:1},{t:"رْ",r:0},{t:"رَ",r:1},{t:"حَ",r:1}] },
    { id: 9, fase: 2, namaFase: "Fase 2 • Tsulātsī Mazīd +1", judul: "Fā'ala — Yufā'ilu", wazanB: "فَاعَلَ — يُفَاعِلُ", mauzunB: "قَاتَلَ — يُقَاتِلُ", ciri: "Tambahan alif setelah fā' fi'il", faedah: "Musyārakah (saling berbuat antara dua pihak)", tambahan: 1, contohB: "حَاوَرَ الْبَاحِثُ زَمِيلَهُ", tilesW: [{t:"فَ",r:1},{t:"ا",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"قَ",r:1},{t:"ا",r:0},{t:"تَ",r:1},{t:"لَ",r:1}] },

    // FASE 3: 5 Bab Tsulatsi Mazid +2
    { id: 10, fase: 3, namaFase: "Fase 3 • Tsulātsī Mazīd +2", judul: "Infa'ala — Yanfa'ilu", wazanB: "اِنْفَعَلَ — يَنْفَعِلُ", mauzunB: "اِنْكَسَرَ — يَنْكَسِرُ", ciri: "Tambahan hamzah washal dan nūn di awal", faedah: "Muṭāwa'ah (menerima dampak perbuatan)", tambahan: 2, contohB: "اِنْكَسَرَ الزُّجَاجُ", tilesW: [{t:"اِ",r:0},{t:"نْ",r:0},{t:"فَ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"اِ",r:0},{t:"نْ",r:0},{t:"كَ",r:1},{t:"سَ",r:1},{t:"رَ",r:1}] },
    { id: 11, fase: 3, namaFase: "Fase 3 • Tsulātsī Mazīd +2", judul: "Ifta'ala — Yafta'ilu", wazanB: "اِفْتَعَلَ — يَفْتَعِلُ", mauzunB: "اِجْتَمَعَ — يَجْتَمِعُ", ciri: "Tambahan hamzah washal di awal dan tā' setelah fā'", faedah: "Muṭāwa'ah / kesungguhan usaha", tambahan: 2, contohB: "اِجْتَمَعَ الطُّلَّابُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"تَ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"اِ",r:0},{t:"جْ",r:1},{t:"تَ",r:0},{t:"مَ",r:1},{t:"عَ",r:1}] },
    { id: 12, fase: 3, namaFase: "Fase 3 • Tsulātsī Mazīd +2", judul: "If'alla — Yaf'allu", wazanB: "اِفْعَلَّ — يَفْعَلُّ", mauzunB: "اِحْمَرَّ — يَحْمَرُّ", ciri: "Tambahan hamzah di awal dan penggandaan lām fi'il", faedah: "Mubālaghah pada warna atau cacat fisik (lāzim)", tambahan: 2, contohB: "اِحْمَرَّ الْوَجْهُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"لْ",r:1},{t:"لَ",r:0}], tilesM: [{t:"اِ",r:0},{t:"حْ",r:1},{t:"مَ",r:1},{t:"رْ",r:1},{t:"رَ",r:0}] },
    { id: 13, fase: 3, namaFase: "Fase 3 • Tsulātsī Mazīd +2", judul: "Tafa''ala — Yatafa''alu", wazanB: "تَفَعَّلَ — يَتَفَعَّلُ", mauzunB: "تَكَلَّمَ — يَتَكَلَّمُ", ciri: "Tambahan tā' di awal dan tasydīd pada 'ain fi'il", faedah: "Takalluf (berusaha bertahap) / muṭāwa'ah", tambahan: 2, contohB: "تَعَلَّمَ الطَّالِبُ الْعَرَبِيَّةَ", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"عْ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"كَ",r:1},{t:"لْ",r:0},{t:"لَ",r:1},{t:"مَ",r:1}] },
    { id: 14, fase: 3, namaFase: "Fase 3 • Tsulātsī Mazīd +2", judul: "Tafā'ala — Yatafā'alu", wazanB: "تَفَاعَلَ — يَتَفَاعَلُ", mauzunB: "تَبَاعَدَ — يَتَبَاعَدُ", ciri: "Tambahan tā' di awal dan alif setelah fā' fi'il", faedah: "Musyārakah antara dua pihak atau lebih", tambahan: 2, contohB: "تَعَاوَنَ الْأَصْدِقَاءُ", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"ا",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"بَ",r:1},{t:"ا",r:0},{t:"عَ",r:1},{t:"دَ",r:1}] },

    // FASE 4: 4 Bab Tsulatsi Mazid +3
    { id: 15, fase: 4, namaFase: "Fase 4 • Tsulātsī Mazīd +3", judul: "Istaf'ala — Yastaf'ilu", wazanB: "اِسْتَفْعَلَ — يَسْتَفْعِلُ", mauzunB: "اِسْتَخْرَجَ — يَسْتَخْرِجُ", ciri: "Tambahan hamzah, sīn, dan tā' di awal (اِسْتَـ)", faedah: "Ṭalab (meminta) atau perubahan keadaan", tambahan: 3, contohB: "اِسْتَغْفَرَ الْمُؤْمِنُ رَبَّهُ", tilesW: [{t:"اِ",r:0},{t:"سْ",r:0},{t:"تَ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"اِ",r:0},{t:"سْ",r:0},{t:"تَ",r:0},{t:"خْ",r:1},{t:"رَ",r:1},{t:"جَ",r:1}] },
    { id: 16, fase: 4, namaFase: "Fase 4 • Tsulātsī Mazīd +3", judul: "If'au'ala — Yaf'au'ilu", wazanB: "اِفْعَوْعَلَ — يَفْعَوْعِلُ", mauzunB: "اِعْشَوْشَبَ — يَعْشَوْشِبُ", ciri: "Tambahan hamzah di awal, wāw, dan pengulangan 'ain", faedah: "Mubālaghah (sangat/berlebihan pada sifat lāzim)", tambahan: 3, contohB: "اِعْشَوْشَبَتِ الْأَرْضُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"وْ",r:0},{t:"عَ",r:0},{t:"لَ",r:1}], tilesM: [{t:"اِ",r:0},{t:"عْ",r:1},{t:"شَ",r:1},{t:"وْ",r:0},{t:"شَ",r:0},{t:"بَ",r:1}] },
    { id: 17, fase: 4, namaFase: "Fase 4 • Tsulātsī Mazīd +3", judul: "If'awwala — Yaf'awwilu", wazanB: "اِفْعَوَّلَ — يَفْعَوِّلُ", mauzunB: "اِجْلَوَّذَ — يَجْلَوِّذُ", ciri: "Tambahan hamzah di awal dan wāw bertasydīd setelah 'ain", faedah: "Mubālaghah pada fi'il lāzim (sangat cepat/kuat)", tambahan: 3, contohB: "اِجْلَوَّذَ السَّيْرُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"وْ",r:0},{t:"وَ",r:0},{t:"لَ",r:1}], tilesM: [{t:"اِ",r:0},{t:"جْ",r:1},{t:"لَ",r:1},{t:"وْ",r:0},{t:"وَ",r:0},{t:"ذَ",r:1}] },
    { id: 18, fase: 4, namaFase: "Fase 4 • Tsulātsī Mazīd +3", judul: "If'ālla — Yaf'āllu", wazanB: "اِفْعَالَّ — يَفْعَالُّ", mauzunB: "اِحْمَارَّ — يَحْمَارُّ", ciri: "Tambahan hamzah, alif setelah 'ain, dan tasydīd lām", faedah: "Mubālaghah warna/sifat lebih kuat dari Bab 12", tambahan: 3, contohB: "اِحْمَارَّ الْوَرْدُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"ا",r:0},{t:"لْ",r:1},{t:"لَ",r:0}], tilesM: [{t:"اِ",r:0},{t:"حْ",r:1},{t:"مَ",r:1},{t:"ا",r:0},{t:"رْ",r:1},{t:"رَ",r:0}] },

    // FASE 5: Ruba'i & Mulhaq (17 Bab)
    { id: 19, fase: 5, namaFase: "Fase 5 • Rubā'ī Mujarrad", judul: "Fa'lala — Yufa'lilu", wazanB: "فَعْلَلَ — يُفَعْلِلُ", mauzunB: "دَحْرَجَ — يُدَحْرِجُ", ciri: "4 huruf asli (fā', 'ain, lām 1, lām 2)", faedah: "Muta'addī (umumnya) atau lāzim", tambahan: 0, contohB: "دَحْرَجَ زَيْدٌ الْحَجَرَ", tilesW: [{t:"فَ",r:1},{t:"عْ",r:1},{t:"لَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"دَ",r:1},{t:"حْ",r:1},{t:"رَ",r:1},{t:"جَ",r:1}] },
    { id: 20, fase: 5, namaFase: "Fase 5 • Mulḥaq Rubā'ī", judul: "Fau'ala — Yufau'ilu", wazanB: "فَوْعَلَ — يُفَوْعِلُ", mauzunB: "حَوْقَلَ — يُحَوْقِلُ", ciri: "Mulḥaq daḥraja dengan tambahan wāw setelah fā'", faedah: "Lāzim (sering menunjukkan keadaan usia/lemah)", tambahan: 1, contohB: "حَوْقَلَ الشَّيْخُ", tilesW: [{t:"فَ",r:1},{t:"وْ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"حَ",r:1},{t:"وْ",r:0},{t:"قَ",r:1},{t:"لَ",r:1}] },
    { id: 21, fase: 5, namaFase: "Fase 5 • Mulḥaq Rubā'ī", judul: "Fai'ala — Yufai'ilu", wazanB: "فَيْعَلَ — يُفَيْعِلُ", mauzunB: "بَيْطَرَ — يُبَيْطِرُ", ciri: "Mulḥaq daḥraja dengan tambahan yā' setelah fā'", faedah: "Muta'addī", tambahan: 1, contohB: "بَيْطَرَ الطَّبِيبُ الدَّابَّةَ", tilesW: [{t:"فَ",r:1},{t:"يْ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"بَ",r:1},{t:"يْ",r:0},{t:"طَ",r:1},{t:"رَ",r:1}] },
    { id: 22, fase: 5, namaFase: "Fase 5 • Mulḥaq Rubā'ī", judul: "Fa'wala — Yufa'wilu", wazanB: "فَعْوَلَ — يُفَعْوِلُ", mauzunB: "جَهْوَرَ — يُجَهْوِرُ", ciri: "Mulḥaq daḥraja dengan tambahan wāw setelah 'ain", faedah: "Muta'addī (mengeraskan/memperjelas)", tambahan: 1, contohB: "جَهْوَرَ الْقَارِئُ الْقُرْآنَ", tilesW: [{t:"فَ",r:1},{t:"عْ",r:1},{t:"وَ",r:0},{t:"لَ",r:1}], tilesM: [{t:"جَ",r:1},{t:"هْ",r:1},{t:"وَ",r:0},{t:"رَ",r:1}] },
    { id: 23, fase: 5, namaFase: "Fase 5 • Mulḥaq Rubā'ī", judul: "Fa'yala — Yufa'yilu", wazanB: "فَعْيَلَ — يُفَعْيِلُ", mauzunB: "عَثْيَرَ — يُعَثْيِرُ", ciri: "Mulḥaq daḥraja dengan tambahan yā' setelah 'ain", faedah: "Lāzim", tambahan: 1, contohB: "عَثْيَرَ الرَّجُلُ", tilesW: [{t:"فَ",r:1},{t:"عْ",r:1},{t:"يَ",r:0},{t:"لَ",r:1}], tilesM: [{t:"عَ",r:1},{t:"ثْ",r:1},{t:"يَ",r:0},{t:"رَ",r:1}] },
    { id: 24, fase: 5, namaFase: "Fase 5 • Mulḥaq Rubā'ī", judul: "Fa'lala (Mulḥaq)", wazanB: "فَعْلَلَ — يُفَعْلِلُ", mauzunB: "جَلْبَبَ — يُجَلْبِبُ", ciri: "Mulḥaq daḥraja dengan tambahan lām sejenis di akhir", faedah: "Muta'addī", tambahan: 1, contohB: "جَلْبَبَ الرَّجُلُ وَلَدَهُ", tilesW: [{t:"فَ",r:1},{t:"عْ",r:1},{t:"لَ",r:1},{t:"لَ",r:0}], tilesM: [{t:"جَ",r:1},{t:"لْ",r:1},{t:"بَ",r:1},{t:"بَ",r:0}] },
    { id: 25, fase: 5, namaFase: "Fase 5 • Mulḥaq Rubā'ī", judul: "Fa'lā — Yufa'lī", wazanB: "فَعْلَى — يُفَعْلِي", mauzunB: "سَلْقَى — يُسَلْقِي", ciri: "Mulḥaq daḥraja dengan tambahan yā' di akhir", faedah: "Muta'addī", tambahan: 1, contohB: "سَلْقَى زَيْدٌ عَمْرًا", tilesW: [{t:"فَ",r:1},{t:"عْ",r:1},{t:"لَ",r:1},{t:"ى",r:0}], tilesM: [{t:"سَ",r:1},{t:"لْ",r:1},{t:"قَ",r:1},{t:"ى",r:0}] },
    { id: 26, fase: 5, namaFase: "Fase 5 • Rubā'ī Mazīd +1", judul: "Tafa'lala — Yatafa'lalu", wazanB: "تَفَعْلَلَ — يَتَفَعْلَلُ", mauzunB: "تَدَحْرَجَ — يَتَدَحْرَجُ", ciri: "Rubā'ī dengan tambahan tā' di awal", faedah: "Muṭāwa'ah dari daḥraja", tambahan: 1, contohB: "تَدَحْرَجَ الْحَجَرُ", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"عْ",r:1},{t:"لَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"دَ",r:1},{t:"حْ",r:1},{t:"رَ",r:1},{t:"جَ",r:1}] },
    { id: 27, fase: 5, namaFase: "Fase 5 • Rubā'ī Mazīd +2", judul: "If'anlala — Yaf'anlilu", wazanB: "اِفْعَنْلَلَ — يَفْعَنْلِلُ", mauzunB: "اِحْرَنْجَمَ — يَحْرَنْجِمُ", ciri: "Rubā'ī dengan hamzah di awal dan nūn setelah 'ain", faedah: "Muṭāwa'ah (berkumpul/berdesakan)", tambahan: 2, contohB: "اِحْرَنْجَمَتِ الْإِبِلُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"نْ",r:0},{t:"لَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"اِ",r:0},{t:"حْ",r:1},{t:"رَ",r:1},{t:"نْ",r:0},{t:"جَ",r:1},{t:"مَ",r:1}] },
    { id: 28, fase: 5, namaFase: "Fase 5 • Rubā'ī Mazīd +2", judul: "If'alalla — Yaf'alillu", wazanB: "اِفْعَلَلَّ — يَفْعَلِلُّ", mauzunB: "اِقْشَعَرَّ — يَقْشَعِرُّ", ciri: "Rubā'ī dengan hamzah di awal dan tasydīd lām kedua", faedah: "Mubālaghah pada fi'il lāzim (sangat merinding/getar)", tambahan: 2, contohB: "اِقْشَعَرَّ جِلْدُ الرَّجُلِ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"لَ",r:1},{t:"لْ",r:1},{t:"لَ",r:0}], tilesM: [{t:"اِ",r:0},{t:"قْ",r:1},{t:"شَ",r:1},{t:"عَ",r:1},{t:"رْ",r:1},{t:"رَ",r:0}] },
    { id: 29, fase: 5, namaFase: "Fase 5 • Mulḥaq Tadaḥraja", judul: "Tafa'lala (Mulḥaq)", wazanB: "تَفَعْلَلَ — يَتَفَعْلَلُ", mauzunB: "تَجَلْبَبَ — يَتَجَلْبَبُ", ciri: "Mulḥaq tadaḥraja (tā' di awal + pengulangan lām)", faedah: "Lāzim (mengenakan/menjadi)", tambahan: 2, contohB: "تَجَلْبَبَ الطَّالِبُ", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"عْ",r:1},{t:"لَ",r:1},{t:"لَ",r:0}], tilesM: [{t:"تَ",r:0},{t:"جَ",r:1},{t:"لْ",r:1},{t:"بَ",r:1},{t:"بَ",r:0}] },
    { id: 30, fase: 5, namaFase: "Fase 5 • Mulḥaq Tadaḥraja", judul: "Tafau'ala", wazanB: "تَفَوْعَلَ — يَتَفَوْعَلُ", mauzunB: "تَجَوْرَبَ — يَتَجَوْرَبُ", ciri: "Mulḥaq tadaḥraja (tā' di awal + wāw setelah fā')", faedah: "Lāzim", tambahan: 2, contohB: "تَجَوْرَبَ زَيْدٌ", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"وْ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"جَ",r:1},{t:"وْ",r:0},{t:"رَ",r:1},{t:"بَ",r:1}] },
    { id: 31, fase: 5, namaFase: "Fase 5 • Mulḥaq Tadaḥraja", judul: "Tafai'ala", wazanB: "تَفَيْعَلَ — يَتَفَيْعَلُ", mauzunB: "تَشَيْطَنَ — يَتَشَيْطَنُ", ciri: "Mulḥaq tadaḥraja (tā' di awal + yā' setelah fā')", faedah: "Lāzim (berperilaku seperti sifat tertentu)", tambahan: 2, contohB: "تَشَيْطَنَ الْفَتَى", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"يْ",r:0},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"شَ",r:1},{t:"يْ",r:0},{t:"طَ",r:1},{t:"نَ",r:1}] },
    { id: 32, fase: 5, namaFase: "Fase 5 • Mulḥaq Tadaḥraja", judul: "Tafa'wala", wazanB: "تَفَعْوَلَ — يَتَفَعْوَلُ", mauzunB: "تَرَهْوَكَ — يَتَرَهْوَكُ", ciri: "Mulḥaq tadaḥraja (tā' di awal + wāw setelah 'ain)", faedah: "Lāzim", tambahan: 2, contohB: "تَرَهْوَكَ فِي مَشْيِهِ", tilesW: [{t:"تَ",r:0},{t:"فَ",r:1},{t:"عْ",r:1},{t:"وَ",r:0},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"رَ",r:1},{t:"هْ",r:1},{t:"وَ",r:0},{t:"كَ",r:1}] },
    { id: 33, fase: 5, namaFase: "Fase 5 • Mulḥaq Tadaḥraja", judul: "Tamaf'ala", wazanB: "تَمَفْعَلَ — يَتَمَفْعَلُ", mauzunB: "تَمَسْكَنَ — يَتَمَسْكَنُ", ciri: "Mulḥaq tadaḥraja (tā' dan mīm di awal)", faedah: "Lāzim (menampakkan keadaan rendah hati/miskin)", tambahan: 2, contohB: "تَمَسْكَنَ الرَّجُلُ", tilesW: [{t:"تَ",r:0},{t:"مَ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"لَ",r:1}], tilesM: [{t:"تَ",r:0},{t:"مَ",r:0},{t:"سْ",r:1},{t:"كَ",r:1},{t:"نَ",r:1}] },
    { id: 34, fase: 5, namaFase: "Fase 5 • Mulḥaq Iḥranjama", judul: "If'anlala (Mulḥaq)", wazanB: "اِفْعَنْلَلَ — يَفْعَنْلِلُ", mauzunB: "اِقْعَنْسَسَ — يَقْعَنْسِسُ", ciri: "Mulḥaq iḥranjama (hamzah, nūn, dan pengulangan lām)", faedah: "Mubālaghah pada fi'il lāzim", tambahan: 3, contohB: "اِقْعَنْسَسَ الْجَمَلُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"نْ",r:0},{t:"لَ",r:1},{t:"لَ",r:0}], tilesM: [{t:"اِ",r:0},{t:"قْ",r:1},{t:"عَ",r:1},{t:"نْ",r:0},{t:"سَ",r:1},{t:"سَ",r:0}] },
    { id: 35, fase: 5, namaFase: "Fase 5 • Mulḥaq Iḥranjama", judul: "If'anlā", wazanB: "اِفْعَنْلَى — يَفْعَنْلِي", mauzunB: "اِسْلَنْقَى — يَسْلَنْقِي", ciri: "Mulḥaq iḥranjama (hamzah, nūn, dan yā' di akhir)", faedah: "Lāzim (terlentang)", tambahan: 3, contohB: "اِسْلَنْقَى الرَّجُلُ", tilesW: [{t:"اِ",r:0},{t:"فْ",r:1},{t:"عَ",r:1},{t:"نْ",r:0},{t:"لَ",r:1},{t:"ى",r:0}], tilesM: [{t:"اِ",r:0},{t:"سْ",r:1},{t:"لَ",r:1},{t:"نْ",r:0},{t:"قَ",r:1},{t:"ى",r:0}] }
  ];

  const PHASE_META = {
    "1": { label: "Fase 1 (6)", desc: "Fase 1 — 6 Bab Tsulātsī Mujarrad: Fondasi harakat 'ain fi'il pada māḍī dan muḍāri'." },
    "2": { label: "Fase 2 (3)", desc: "Fase 2 — 3 Bab Tsulātsī Mazīd +1 Huruf: Tambahan hamzah, tasydīd 'ain, dan alif." },
    "3": { label: "Fase 3 (5)", desc: "Fase 3 — 5 Bab Tsulātsī Mazīd +2 Huruf: Imbuhan ganda yang sering muncul dalam teks Fusha." },
    "4": { label: "Fase 4 (4)", desc: "Fase 4 — 4 Bab Tsulātsī Mazīd +3 Huruf: Pola tambahan terbanyak seperti istaf'ala." },
    "5": { label: "Fase 5 (17)", desc: "Fase 5 — 17 Bab Rubā'ī & Mulḥaq: Pola 4 huruf asli beserta seluruh bab mulḥaq-nya." },
    "all": { label: "Semua (35)", desc: "Menampilkan seluruh 35 bab Matan al-Binā' secara berurutan." }
  };

  const stripHarakat = (str) => str.replace(/[\u064B-\u065F\u0670]/g, "");

  let harakatOn = true;
  let activePhase = "1";
  let searchQuery = "";
  let selectedBab = BAB_DATA[0];
  let show3D = true;
  let flip3DToMauzun = false;
  let quizLevel = 1;
  let reviewMode = false;
  let currentQuestion = null;
  let lenis = null;

  const DEFAULT_STATE = {
    score: 0,
    streak: 0,
    quizLevel: 1,
    babStats: Object.fromEntries(BAB_DATA.map((b) => [b.id, { attempts: 0, correct: 0, wrong: 0 }]))
  };

  function loadState() {
    try {
      const raw = localStorage.getItem("matan_bina_v3_state");
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        babStats: { ...DEFAULT_STATE.babStats, ...(parsed.babStats || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  const saveState = () => localStorage.setItem("matan_bina_v3_state", JSON.stringify(state));
  const fmtAr = (text) => (harakatOn ? text : stripHarakat(text));

  function speakArabic(text) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ar-SA";
      utter.rate = 0.85;
      const voices = window.speechSynthesis.getVoices();
      const arVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ar"));
      if (arVoice) utter.voice = arVoice;
      window.speechSynthesis.speak(utter);
    }
  }

  function getMasteryPct(babId) {
    const s = state.babStats[babId] || { attempts: 0, correct: 0 };
    return s.attempts ? Math.round((s.correct / s.attempts) * 100) : 0;
  }

  function isWeakBab(babId) {
    const s = state.babStats[babId] || { attempts: 0, correct: 0, wrong: 0 };
    if (s.wrong >= 2 && getMasteryPct(babId) < 80) return true;
    if (s.attempts >= 2 && getMasteryPct(babId) < 75) return true;
    return false;
  }

  // ==================== 3D ENGINE (Actual Arabic Tiles + Flip Wazan/Mauzun + Offscreen Pause) ====================
  let scene, camera, renderer, tileGroup;
  let is3DVisible = true;
  let is3DRendering = false;

  function makeTileTexture(char, isRoot) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");

    // Matte emerald for root, warm gold for ziyadah
    ctx.fillStyle = isRoot ? "#1e5645" : "#a87e34";
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = isRoot ? "rgba(213, 227, 167, 0.55)" : "rgba(255, 243, 207, 0.7)";
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 232, 232);

    ctx.fillStyle = isRoot ? "#f7f5eb" : "#fffdf7";
    ctx.font = "bold 124px 'Amiri', 'Scheherazade New', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(harakatOn ? char : stripHarakat(char), 128, 134);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function init3D() {
    if (!window.THREE) return;
    const wrap = document.getElementById("canvas-3d-wrap");
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c231c);

    camera = new THREE.PerspectiveCamera(40, Math.max(wrap.clientWidth, 260) / Math.max(wrap.clientHeight, 200), 0.1, 100);
    camera.position.set(0, 0.5, 7.6);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(wrap.clientWidth || 500, wrap.clientHeight || 225);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    wrap.innerHTML = "";
    wrap.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.92));
    const keyLight = new THREE.DirectionalLight(0xfff5dc, 0.95);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd5e3a7, 0.45);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    tileGroup = new THREE.Group();
    scene.add(tileGroup);
    rebuild3DTiles(selectedBab, false);

    let dragging = false, prevX = 0, prevY = 0;
    renderer.domElement.addEventListener("pointerdown", (e) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });
    window.addEventListener("pointerup", () => { dragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!dragging || !is3DVisible) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      tileGroup.rotation.y += dx * 0.01;
      tileGroup.rotation.x = Math.max(-0.55, Math.min(0.55, tileGroup.rotation.x + dy * 0.008));
    });

    window.addEventListener("resize", () => {
      if (!wrap.clientWidth || !show3D) return;
      camera.aspect = wrap.clientWidth / Math.max(wrap.clientHeight, 200);
      camera.updateProjectionMatrix();
      renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    });

    function renderLoop() {
      if (!is3DVisible || !show3D) {
        is3DRendering = false;
        return;
      }
      is3DRendering = true;
      requestAnimationFrame(renderLoop);
      if (!dragging) {
        tileGroup.rotation.y = Math.sin(Date.now() * 0.00055) * 0.22;
      }
      renderer.render(scene, camera);
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        is3DVisible = entries[0].isIntersecting;
        if (is3DVisible && show3D && !is3DRendering) renderLoop();
      }, { threshold: 0.05 });
      obs.observe(wrap);
    }
    renderLoop();
  }

  function rebuild3DTiles(bab, animate = true) {
    if (!tileGroup || !window.THREE) return;
    while (tileGroup.children.length) {
      const child = tileGroup.children.pop();
      if (child.geometry) child.geometry.dispose();
    }

    const tiles = flip3DToMauzun ? bab.tilesM : bab.tilesW;
    const n = tiles.length;
    const spacing = n >= 6 ? 1.18 : n === 5 ? 1.32 : 1.48;
    const tileW = n >= 6 ? 1.0 : 1.12;
    const geo = new THREE.BoxGeometry(tileW, tileW * 1.15, 0.34);

    // Arrange Right-to-Left (RTL) so Arabic reads naturally from right to left!
    const totalW = (n - 1) * spacing;
    tiles.forEach((item, idx) => {
      const sideMat = new THREE.MeshStandardMaterial({
        color: item.r ? 0x164234 : 0x876224,
        roughness: 0.45
      });
      const faceMat = new THREE.MeshStandardMaterial({
        map: makeTileTexture(item.t, Boolean(item.r)),
        roughness: 0.38
      });
      const materials = [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat];
      const mesh = new THREE.Mesh(geo, materials);
      const xPos = totalW / 2 - idx * spacing; // Right to left
      const yPos = item.r ? 0 : 0.28; // Elevate ziyadah letters slightly so they stand out!
      mesh.position.set(xPos, yPos, 0);
      tileGroup.add(mesh);

      if (animate && !reducedMotion && window.gsap) {
        gsap.from(mesh.position, {
          y: yPos + (item.r ? -0.45 : 0.8),
          duration: 0.48,
          delay: idx * 0.045,
          ease: "power2.out"
        });
        gsap.from(mesh.rotation, {
          y: Math.PI * 0.65,
          duration: 0.52,
          delay: idx * 0.045,
          ease: "power2.out"
        });
      }
    });

    document.getElementById("stage-mode-tag").textContent = flip3DToMauzun ? "Mode: Mauzūn" : "Mode: Wazan";
  }

  // ==================== RENDERING PHASES, CHAPTER LIST & LESSON CARD ====================
  function getFilteredBabs() {
    const q = searchQuery.trim().toLowerCase();
    return BAB_DATA.filter((b) => {
      if (!q && activePhase !== "all" && String(b.fase) !== activePhase) return false;
      if (!q) return true;
      return (
        b.judul.toLowerCase().includes(q) ||
        b.ciri.toLowerCase().includes(q) ||
        b.faedah.toLowerCase().includes(q) ||
        stripHarakat(b.mauzunB).includes(q) ||
        stripHarakat(b.wazanB).includes(q) ||
        String(b.id) === q
      );
    });
  }

  function renderPhaseTabs() {
    const wrap = document.getElementById("phase-tabs");
    wrap.innerHTML = "";
    Object.entries(PHASE_META).forEach(([key, meta]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `phase-tab ${activePhase === key ? "active" : ""}`;
      btn.textContent = meta.label;
      btn.onclick = () => {
        activePhase = key;
        const list = getFilteredBabs();
        if (list.length && !list.some((b) => b.id === selectedBab.id)) {
          selectedBab = list[0];
        }
        renderPhaseTabs();
        renderChapterList();
        renderLessonCard(true);
      };
      wrap.appendChild(btn);
    });
  }

  function renderChapterList() {
    const list = getFilteredBabs();
    const wrap = document.getElementById("chapter-list");
    wrap.innerHTML = "";

    document.getElementById("phase-desc").textContent = searchQuery.trim()
      ? `Hasil pencarian untuk "${searchQuery}" (${list.length} bab)`
      : PHASE_META[activePhase].desc;

    // Phase mastery bar
    const masteredCount = list.filter((b) => getMasteryPct(b.id) >= 75).length;
    const phasePct = list.length ? Math.round((masteredCount / list.length) * 100) : 0;
    document.getElementById("phase-mastery-label").textContent = `Dikuasai: ${masteredCount}/${list.length} (${phasePct}%)`;
    document.getElementById("phase-mastery-bar").style.width = `${phasePct}%`;

    if (!list.length) {
      document.getElementById("panel-count").textContent = "00";
      wrap.innerHTML = `<p style="padding:14px 4px;font-size:12px;color:#9eb3a5">Tidak ada bab yang cocok.</p>`;
      return;
    }

    const firstId = String(list[0].id).padStart(2, "0");
    const lastId = String(list[list.length - 1].id).padStart(2, "0");
    document.getElementById("panel-count").textContent = `${firstId}—${lastId}`;

    const frag = document.createDocumentFragment();
    list.forEach((bab) => {
      const pct = getMasteryPct(bab.id);
      const weak = isWeakBab(bab.id);
      const dotClass = weak ? "weak" : pct >= 75 ? "good" : "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chapter ${selectedBab.id === bab.id ? "active" : ""}`;
      btn.innerHTML = `
        <span>${String(bab.id).padStart(2, "0")}</span>
        <span>
          <span class="ch-ar" lang="ar" dir="rtl">${fmtAr(bab.mauzunB)}</span>
          <b>${bab.judul}</b>
          <small>+${bab.tambahan} ziyādah • ${pct}%</small>
        </span>
        <i class="ch-dot ${dotClass}" title="Status penguasaan"></i>
      `;
      btn.onclick = () => {
        selectedBab = bab;
        renderChapterList();
        renderLessonCard(true);
      };
      frag.appendChild(btn);
    });
    wrap.appendChild(frag);
  }

  function renderLessonCard(animate = false) {
    const bab = selectedBab;
    const pct = getMasteryPct(bab.id);
    const weak = isWeakBab(bab.id);

    document.getElementById("lesson-phase-tag").textContent = bab.namaFase.toUpperCase();
    document.getElementById("lesson-number").textContent = `${String(bab.id).padStart(2, "0")} / 35`;
    const mChip = document.getElementById("lesson-mastery");
    mChip.textContent = weak ? "Perlu Diulang" : `Penguasaan ${pct}%`;
    mChip.className = `mastery-chip ${weak ? "weak" : ""}`;

    document.getElementById("lesson-overline").textContent = `BAB ${bab.id} • +${bab.tambahan} HURUF TAMBAHAN`;
    const parts = bab.judul.split("—");
    document.getElementById("lesson-title").innerHTML = parts.length === 2
      ? `${parts[0].trim()} — <em>${parts[1].trim()}</em>`
      : `<em>${bab.judul}</em>`;

    document.getElementById("lesson-mauzun").textContent = fmtAr(bab.mauzunB);
    document.getElementById("lesson-wazan").textContent = fmtAr(bab.wazanB);
    document.getElementById("lesson-ciri").textContent = bab.ciri;
    document.getElementById("lesson-faedah").textContent = bab.faedah;
    document.getElementById("lesson-sentence").textContent = fmtAr(bab.contohB);

    // Sync Hero Book Card subtly with selected Bab
    const wParts = bab.wazanB.split("—").map((s) => fmtAr(s.trim()));
    document.getElementById("hero-bab-counter").textContent = `${String(bab.id).padStart(2, "0")} / 35`;
    document.getElementById("hero-wazan-note").textContent = wParts[0] || "";
    document.getElementById("hero-book-arabic").innerHTML = `${wParts[0] || ""}<br><span>${wParts[1] || ""}</span>`;

    rebuild3DTiles(bab, animate);

    if (animate && !reducedMotion && window.gsap) {
      gsap.fromTo(".lesson-content", { opacity: 0.4, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" });
    }
  }

  function stepBab(delta) {
    const idx = BAB_DATA.findIndex((b) => b.id === selectedBab.id);
    const next = BAB_DATA[(idx + delta + BAB_DATA.length) % BAB_DATA.length];
    selectedBab = next;
    if (activePhase !== "all" && String(next.fase) !== activePhase) {
      activePhase = String(next.fase);
      renderPhaseTabs();
    }
    renderChapterList();
    renderLessonCard(true);
  }

  // ==================== QUIZ 4 LEVEL + WEAKNESS RADAR ====================
  function updateStatsUI() {
    document.getElementById("stat-score").textContent = state.score;
    document.getElementById("stat-streak").textContent = state.streak;
    document.getElementById("stat-level").textContent = state.quizLevel;

    const weakWrap = document.getElementById("weak-bab-list");
    const weakItems = BAB_DATA.filter((b) => isWeakBab(b.id));
    if (!weakItems.length) {
      weakWrap.innerHTML = `<span class="weak-empty">Belum ada bab lemah. Kerjakan kuis untuk melacak penguasaan.</span>`;
    } else {
      weakWrap.innerHTML = "";
      weakItems.forEach((b) => {
        const chip = document.createElement("span");
        chip.className = "weak-chip";
        chip.textContent = `Bab ${b.id} (${getMasteryPct(b.id)}%)`;
        weakWrap.appendChild(chip);
      });
    }
  }

  function buildQuestion() {
    let pool = BAB_DATA;
    if (reviewMode) {
      const weakPool = BAB_DATA.filter((b) => isWeakBab(b.id));
      if (weakPool.length) pool = weakPool;
    }
    const target = pool[Math.floor(Math.random() * pool.length)];
    const others = BAB_DATA.filter((x) => x.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [target, ...others].sort(() => Math.random() - 0.5);

    let promptText = "", arabicPrompt = "", audioText = target.mauzunB, explanation = "";
    let getLabel = (x) => `Bab ${x.id}: ${x.judul}`;

    if (quizLevel === 1) {
      promptText = "Manakah bab yang sesuai dengan contoh mauzūn berikut?";
      arabicPrompt = fmtAr(target.mauzunB);
      audioText = target.mauzunB;
      explanation = `Bab ${target.id} (${target.judul}) memiliki mauzūn ${target.mauzunB}.`;
    } else if (quizLevel === 2) {
      promptText = "Ciri bentuk & imbuhan manakah yang tepat untuk wazan ini?";
      arabicPrompt = fmtAr(target.wazanB);
      audioText = target.wazanB;
      getLabel = (x) => x.ciri;
      explanation = `Ciri utama Bab ${target.id} (${target.judul}): ${target.ciri}.`;
    } else if (quizLevel === 3) {
      promptText = "Apa faedah / fungsi makna utama dari contoh kalimat berikut?";
      arabicPrompt = fmtAr(target.contohB);
      audioText = target.contohB;
      getLabel = (x) => x.faedah;
      explanation = `Bab ${target.id} (${target.mauzunB}) berfaedah: ${target.faedah}.`;
    } else {
      promptText = "Tantangan Gundul: Cocokkan contoh tanpa harakat ini dengan bab yang tepat!";
      arabicPrompt = `${stripHarakat(target.mauzunB)} — ${stripHarakat(target.contohB)}`;
      audioText = `${target.mauzunB} . ${target.contohB}`;
      getLabel = (x) => `Bab ${x.id}: ${x.judul} (${x.faedah})`;
      explanation = `Cocok dengan Bab ${target.id} (${target.judul}): ${target.ciri}.`;
    }

    currentQuestion = {
      targetId: target.id,
      audioText,
      explanation,
      options: options.map((o) => ({ id: o.id, label: getLabel(o), isCorrect: o.id === target.id }))
    };

    const lvlNames = ["", "WAZAN & MAUZŪN", "CIRI BENTUK", "FAEDAH BINA'", "TANTANGAN GUNDUL"];
    document.getElementById("quiz-level-badge").textContent = `${reviewMode ? "MODE ULANG • " : ""}LEVEL ${quizLevel} • ${lvlNames[quizLevel]}`;
    document.getElementById("quiz-question").textContent = promptText;
    document.getElementById("quiz-arabic-prompt").textContent = arabicPrompt;
    document.getElementById("quiz-feedback").textContent = "Pilih satu jawaban untuk memeriksa pemahamanmu.";

    const optWrap = document.getElementById("quiz-options");
    optWrap.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    currentQuestion.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.innerHTML = `<span>${letters[i]}</span> ${opt.label}`;
      btn.onclick = () => handleAnswer(opt, btn);
      optWrap.appendChild(btn);
    });
  }

  function handleAnswer(opt, clickedBtn) {
    const allBtns = document.querySelectorAll("#quiz-options .quiz-option");
    allBtns.forEach((b) => { b.disabled = true; });

    const stat = state.babStats[currentQuestion.targetId] || { attempts: 0, correct: 0, wrong: 0 };
    stat.attempts += 1;
    const fb = document.getElementById("quiz-feedback");

    if (opt.isCorrect) {
      clickedBtn.classList.add("correct");
      stat.correct += 1;
      state.streak += 1;
      const basePts = [0, 10, 15, 20, 25][quizLevel] || 10;
      const bonus = state.streak >= 5 ? 10 : state.streak >= 3 ? 5 : 0;
      const earned = basePts + bonus;
      state.score += earned;
      state.quizLevel = Math.min(4, Math.max(state.quizLevel, 1 + Math.floor(state.score / 70)));
      fb.innerHTML = `<strong>Tepat (+${earned} poin)!</strong> ${currentQuestion.explanation}`;
    } else {
      clickedBtn.classList.add("wrong");
      const rightOpt = currentQuestion.options.find((o) => o.isCorrect);
      allBtns.forEach((b) => {
        if (rightOpt && b.textContent.includes(rightOpt.label)) b.classList.add("correct");
      });
      stat.wrong += 1;
      state.streak = 0;
      state.score = Math.max(0, state.score - 3);
      fb.innerHTML = `<strong>Belum tepat (-3 poin).</strong> ${currentQuestion.explanation}`;
    }

    state.babStats[currentQuestion.targetId] = stat;
    saveState();
    updateStatsUI();
    renderChapterList();
    renderLessonCard(false);
  }

  // ==================== MOTION, LENIS & NAVIGATION ====================
  function initMotionAndScroll() {
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (!reducedMotion && window.Lenis) {
      lenis = new Lenis({ duration: 1.0, smoothWheel: true, wheelMultiplier: 0.95 });
      if (window.gsap && window.ScrollTrigger) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    // Smooth anchor scrolling
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href && href.length > 1 && document.querySelector(href)) {
          e.preventDefault();
          if (lenis) lenis.scrollTo(href, { offset: -74 });
          else document.querySelector(href).scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Word-by-word heading reveals
    if (!reducedMotion && window.gsap) {
      document.querySelectorAll(".reveal-words").forEach((heading) => {
        const walk = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walk.nextNode()) nodes.push(walk.currentNode);
        nodes.forEach((node) => {
          const parts = node.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (/^\s+$/.test(part) || part === "") frag.appendChild(document.createTextNode(part));
            else {
              const span = document.createElement("span");
              span.className = "word";
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          node.parentNode.replaceChild(frag, node);
        });

        const words = heading.querySelectorAll(".word");
        gsap.fromTo(words, { y: 22, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.65, stagger: 0.055, ease: "power3.out",
          scrollTrigger: window.ScrollTrigger ? { trigger: heading, start: "top 88%", once: true } : undefined
        });
      });
    }

    // Reading progress bar
    const progress = document.getElementById("progress");
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // ==================== EVENTS & BOOT ====================
  document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }));

    document.getElementById("toggle-harakat-btn").onclick = (e) => {
      harakatOn = !harakatOn;
      e.target.textContent = `Harakat: ${harakatOn ? "ON" : "OFF"}`;
      renderChapterList();
      renderLessonCard(false);
      if (currentQuestion) buildQuestion();
    };

    document.getElementById("search-bab").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderChapterList();
    });

    document.getElementById("lesson-audio-btn").onclick = () => {
      speakArabic(`${selectedBab.mauzunB} . ${selectedBab.contohB}`);
    };

    document.getElementById("toggle-3d-btn").onclick = () => {
      show3D = !show3D;
      document.getElementById("stage-3d-box").classList.toggle("hidden", !show3D);
      if (show3D && renderer) {
        const wrap = document.getElementById("canvas-3d-wrap");
        camera.aspect = wrap.clientWidth / Math.max(wrap.clientHeight, 200);
        camera.updateProjectionMatrix();
        renderer.setSize(wrap.clientWidth, wrap.clientHeight);
        rebuild3DTiles(selectedBab, true);
      }
    };

    document.getElementById("flip-3d-btn").onclick = () => {
      flip3DToMauzun = !flip3DToMauzun;
      rebuild3DTiles(selectedBab, true);
    };

    document.getElementById("prev-lesson").onclick = () => stepBab(-1);
    document.getElementById("next-lesson").onclick = () => stepBab(1);

    document.querySelectorAll("[data-qlevel]").forEach((btn) => {
      btn.onclick = () => {
        reviewMode = false;
        document.getElementById("review-weak-btn").classList.remove("active");
        quizLevel = Number(btn.dataset.qlevel);
        document.querySelectorAll("[data-qlevel]").forEach((b) => b.classList.toggle("active", Number(b.dataset.qlevel) === quizLevel));
        buildQuestion();
      };
    });

    document.getElementById("quiz-audio-btn").onclick = () => {
      if (currentQuestion) speakArabic(currentQuestion.audioText);
    };
    document.getElementById("next-question-btn").onclick = () => buildQuestion();

    document.getElementById("review-weak-btn").onclick = (e) => {
      reviewMode = !reviewMode;
      e.target.classList.toggle("active", reviewMode);
      buildQuestion();
    };

    document.getElementById("reset-progress-btn").onclick = () => {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      updateStatsUI();
      renderChapterList();
      renderLessonCard(false);
    };

    renderPhaseTabs();
    renderChapterList();
    renderLessonCard(false);
    updateStatsUI();
    init3D();
    buildQuestion();
    initMotionAndScroll();
  });
})();
