/* Danh mục chương trình Tết trên YouTube — đã xác minh từng Video ID qua YouTube oEmbed API */
window.CayTetCatalog = (function () {
  const CATEGORIES = [
    { id: 'all', label: 'Tất cả' },
    { id: 'cau-ut', label: 'Cậu Út Cậu Con Cúc' },
    { id: 'hai-tet', label: 'Hài Tết & Web Drama' },
    { id: 'tao-quan', label: 'Táo Quân & Gala Cười' },
    { id: 'nhac-tet', label: 'Nhạc Tết & Sóng Xuân' },
    { id: 'saved', label: 'Đã lưu' },
  ];

  const OFFICIAL_PLAYLISTS = [
    {
      label: 'Cậu Út Cậu Con Cúc trọn bộ',
      channel: 'Huỳnh Lập Official',
      url: 'https://www.youtube.com/playlist?list=PL9jj1GF8UlJrPs9atxUuZKO6jxREPMQHV',
    },
    {
      label: 'Táo Quân — Gặp nhau cuối năm',
      channel: 'VTV SHOWS',
      url: 'https://www.youtube.com/playlist?list=PLoE7Z98RuDIeKgLuLJg1wK9f4np7v-uVO',
    },
    {
      label: 'Gala Cười 2026 trọn bộ',
      channel: 'Phim Hài VTV',
      url: 'https://www.youtube.com/playlist?list=PLbyQ72k-5eVPu_Mtu019aoTeI6NqzsMd0',
    },
  ];

  const VIDEOS = [
    // === SERIES: Cậu Út Cậu Con Cúc (Huỳnh Lập Official) ===
    {
      id: 'orvlp8ikMsA',
      title: 'Cậu Út Cậu Con Cúc — Phần 1',
      subtitle: 'Khởi đầu hành trình cười ra nước mắt của gia đình Dì Hai và Cậu Út ngày Tết.',
      channel: 'Huỳnh Lập Official',
      category: 'cau-ut',
      seriesId: 'cau-ut',
      episodeLabel: 'P1',
      year: '2022',
      badge: 'Kinh điển',
    },
    {
      id: 'vw9lxgqsuIs',
      title: 'Cậu Út Cậu Con Cúc — Phần 2',
      subtitle: 'Tiếp nối tiếng cười ấm áp cùng NSƯT Kim Phương, Việt Hương, Puka và Duy Khánh.',
      channel: 'Huỳnh Lập Official',
      category: 'cau-ut',
      seriesId: 'cau-ut',
      episodeLabel: 'P2',
      year: '2023',
      badge: 'Triệu view',
    },
    {
      id: 'eNgBeQqgbKo',
      title: 'Cậu Út Cậu Con Cúc — Phần 3',
      subtitle: 'Hành trình bươn chải mưu sinh và chuyện tình trắc trở của Cậu Út dịp đầu xuân.',
      channel: 'Huỳnh Lập Official',
      category: 'cau-ut',
      seriesId: 'cau-ut',
      episodeLabel: 'P3',
      year: '2024',
      badge: 'Full phim',
    },
    {
      id: '0DVVomZLJQs',
      title: 'Cậu Út Cậu Con Cúc — Phần 4',
      subtitle: 'Chuyện đời sống hậu hôn nhân hài hước với những tình huống oái oăm cùng sui gia.',
      channel: 'Huỳnh Lập Official',
      category: 'cau-ut',
      seriesId: 'cau-ut',
      episodeLabel: 'P4',
      year: '2025',
      badge: 'Hot',
    },
    {
      id: 'aw6rLeAo4gk',
      title: 'Cậu Út Cậu Con Cúc — Phần 5',
      subtitle: 'Phần mới nhất 2026: cuộc sống bỉm sữa, nuôi con và kế hoạch kiếm tiền dở khóc dở cười.',
      channel: 'Huỳnh Lập Official',
      category: 'cau-ut',
      seriesId: 'cau-ut',
      episodeLabel: 'P5',
      year: '2026',
      badge: 'Mới nhất',
    },
    {
      id: 'pFv43WykSWw',
      title: 'Cậu Út Cậu Con Cúc — Ngoại Truyện',
      subtitle: 'Tập ngoại truyện cực duyên cùng NSƯT Kim Phương, Chị CaNô và Duy Khánh Zhou Zhou.',
      channel: 'Huỳnh Lập Official',
      category: 'cau-ut',
      seriesId: 'cau-ut',
      episodeLabel: 'NT',
      year: '2023',
      badge: 'Ngoại truyện',
    },

    // === Hài Tết & Web Drama ===
    {
      id: 'CuwAafEPe40',
      title: 'Gia Đình Cục Súc Đón Tết 2026 (FULL)',
      subtitle: 'Màn tung hứng bùng nổ cùng Võ Tấn Phát, Minh Dự, Ngọc Phước, Ngọc Hoa.',
      channel: 'Võ Tấn Phát',
      category: 'hai-tet',
      year: '2026',
      badge: 'Full',
    },
    {
      id: 'vcG3wUdp9iA',
      title: 'Ai Chết Giơ Tay — Tập 1 (Official 4K)',
      subtitle: 'Web drama tâm linh pha hài nổi tiếng của Huỳnh Lập, cày xuyên đêm Tết cực cuốn.',
      channel: 'Huỳnh Lập Official',
      category: 'hai-tet',
      year: '4K',
      badge: 'Cày series',
    },
    {
      id: 'DuNhD41DDvw',
      title: 'Làng Ế Vợ 1 — Full HD',
      subtitle: 'Tập mở màn huyền thoại của hài Tết miền Bắc với Chiến Thắng và Bình Trọng.',
      channel: 'Phim Hài - Bình Minh Film',
      category: 'hai-tet',
      year: 'Full HD',
      badge: 'Kinh điển',
    },
    {
      id: 'qv-tIttz5ME',
      title: 'Đại Gia Chân Đất 14 — Full HD',
      subtitle: 'Phim hài Tết quen thuộc mỗi dịp năm mới với NSND Trung Hiếu, Quang Tèo.',
      channel: 'Phim Hài - Bình Minh Film',
      category: 'hai-tet',
      year: '2024',
      badge: 'Full HD',
    },
    {
      id: '-ZTdxTtmwYA',
      title: 'Đại Gia Chân Đất 6 — Full HD',
      subtitle: 'Một trong những phần được khán giả miền Bắc xem lại nhiều nhất mỗi dịp Tết.',
      channel: 'Phim Hài - Bình Minh Film',
      category: 'hai-tet',
      year: 'Full HD',
      badge: 'Xem lại',
    },

    // === Táo Quân & Gala Cười ===
    {
      id: '5JIB7LlwXJs',
      title: 'Táo Quân 2026 FULL — Cuộc hẹn với tháng Ba',
      subtitle: 'Trọn vẹn không khí châm biếm duyên dáng, cập nhật câu chuyện đời sống 2025–2026.',
      channel: 'VFC Official',
      category: 'tao-quan',
      year: '2026',
      badge: 'Full VTV',
    },
    {
      id: 'g5fl5tcO6Yo',
      title: 'Táo Quân Đón Tết Bính Ngọ — Gặp Nhau Cuối Năm',
      subtitle: 'Tuyển tập Táo Quân rộn ràng tiếng cười giao thừa dành cho cả gia đình quây quần.',
      channel: 'Phim Hài VTV',
      category: 'tao-quan',
      year: '2026',
      badge: 'Full HD',
    },
    {
      id: '3sB8pSVwerM',
      title: 'Táo Quân 2021 — Giá Cả Leo Thang',
      subtitle: 'Trích đoạn chầu trời kinh điển về kinh tế, giá cả với dàn nghệ sĩ gạo cội.',
      channel: 'Phim Hài VTV',
      category: 'tao-quan',
      year: '2021',
      badge: 'Kinh điển',
    },
    {
      id: 'W0UKyOgO-UM',
      title: 'Táo Quân 2018 — Các Táo Thách Thức Nam Tào',
      subtitle: 'Mùa Táo Quân được nhắc lại nhiều nhất với hàng loạt câu thoại bất hủ.',
      channel: 'Phim Hài VTV',
      category: 'tao-quan',
      year: '2018',
      badge: 'Đáng xem',
    },
    {
      id: 'RsGydQ4_aB8',
      title: 'Gala Cười 2026 — Bản Chính Thức',
      subtitle: 'Sân khấu hài xuân hội tụ nghệ sĩ hai miền Bắc — Nam trong đêm Gala đầu năm.',
      channel: 'Phim Hài VTV',
      category: 'tao-quan',
      year: '2026',
      badge: 'Full HD',
    },
    {
      id: 'GGbeeqK6ya8',
      title: 'Gala Cười 2026 — Gia Đình Trong Sạch',
      subtitle: 'Tiểu phẩm duyên dáng của Trung Ruồi, Đỗ Duy Nam và Huyền Trang.',
      channel: 'VTV SHOWS',
      category: 'tao-quan',
      year: '2026',
      badge: 'Tiểu phẩm',
    },

    // === Nhạc Tết & Sóng Xuân ===
    {
      id: 'JBRTpXBh4m4',
      title: 'Sóng 26 — Trọn Bộ Playlist Cảm Xúc',
      subtitle: 'Tổng hợp sân khấu âm nhạc đón xuân: Không Buông, Ngày Này Năm Ấy, Phép Màu...',
      channel: 'Vie Channel - MUSIC',
      category: 'nhac-tet',
      year: '2026',
      badge: 'Playlist',
    },
    {
      id: 'vTJdVE_gjI0',
      title: 'Đi Về Nhà — Đen x JustaTee',
      subtitle: 'Giai điệu đoàn viên quốc dân mỗi khi giáp Tết nghe lại vẫn rưng rưng.',
      channel: 'Đen Vâu Official',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Quốc dân',
    },
    {
      id: 'UVbv-PJXm14',
      title: 'Mang Tiền Về Cho Mẹ — Đen ft. Nguyên Thảo',
      subtitle: 'Bản rap ấm áp dành tặng cha mẹ và những người con đi làm xa quê.',
      channel: 'Đen Vâu Official',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Triệu view',
    },
    {
      id: 'YGhE2HZ8g8M',
      title: 'Tết Này Con Sẽ Về — Bùi Công Nam',
      subtitle: 'Ca khúc xuân vui tươi, rộn ràng mở đầu năm mới tràn đầy năng lượng.',
      channel: 'Bùi Công Nam',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Rộn ràng',
    },
    {
      id: 'kDmOOj5Y0DI',
      title: 'Chuyện Cũ Bỏ Qua — Bích Phương',
      subtitle: 'Khúc ca “gác lại âu lo, cười lên nào” không thể thiếu trong list nhạc dọn nhà.',
      channel: 'BÍCH PHƯƠNG',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Vui tươi',
    },
    {
      id: 'gOtfJ151ue4',
      title: 'Tết Đong Đầy — KHOA x Kay Trần x Duck V',
      subtitle: 'Bản hit trên 200 triệu lượt xem mang không khí Tết sum vầy tới mọi nhà.',
      channel: 'Focus Entertainment',
      category: 'nhac-tet',
      year: 'MV',
      badge: '200M+ view',
    },
    {
      id: 'Thf6-faRGI4',
      title: 'Một Năm Mới Bình An — Sơn Tùng M-TP',
      subtitle: 'Lời chúc nhẹ nhàng, trong trẻo cho những buổi sáng Mùng 1 bình yên.',
      channel: 'Sơn Tùng M-TP Official',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Bất hủ',
    },
    {
      id: 'i6QjJwGOGe0',
      title: 'Tết Ổn Rồi — Đông Nhi x Hiền Thục x Jun Phạm x Bùi Công Nam',
      subtitle: 'Một năm qua vất vả rồi, về nhà ăn Tết là mọi thứ lại ổn ngay thôi!',
      channel: 'ĐÔNG NHI',
      category: 'nhac-tet',
      year: '2024',
      badge: 'Ấm áp',
    },
    {
      id: 'Hzbr4jMxvBk',
      title: 'Bao Giờ Lấy Chồng? — Bích Phương',
      subtitle: 'Bản nhạc “tủ” hài hước mỗi khi họ hàng hỏi thăm chuyện lập gia đình dịp Tết.',
      channel: 'BÍCH PHƯƠNG',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Hài hước',
    },
    {
      id: 'wnSNyE2hVu4',
      title: 'Đi Để Trở Về — Soobin Hoàng Sơn',
      subtitle: 'Bản tình ca thanh xuân và hành trình quay về bên gia đình cuối năm.',
      channel: '1989s Entertainment',
      category: 'nhac-tet',
      year: 'MV',
      badge: 'Hoài niệm',
    },
    {
      id: 'dPzT0oFX3AE',
      title: 'Xuân Này Con Không Về — Quang Lê (PBN 85)',
      subtitle: 'Nhạc xuân bolero ngọt ngào sâu lắng cho buổi tối quây quần bên ông bà cha mẹ.',
      channel: 'Thuy Nga',
      category: 'nhac-tet',
      year: 'Live',
      badge: 'Bolero',
    },
  ];

  function extractYouTubeId(rawUrl) {
    const str = String(rawUrl || '').trim();
    if (!str) return null;
    if (/^[A-Za-z0-9_-]{11}$/.test(str)) return str;
    try {
      const u = new URL(str.startsWith('http') ? str : 'https://' + str);
      const host = u.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') {
        const seg = u.pathname.split('/').filter(Boolean)[0];
        return seg && /^[A-Za-z0-9_-]{11}$/.test(seg) ? seg : null;
      }
      if (host.endsWith('youtube.com')) {
        const v = u.searchParams.get('v');
        if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
        const m = u.pathname.match(/\/(embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
        if (m) return m[2];
      }
    } catch (e) {}
    return null;
  }

  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function getThumbnail(videoId) {
    return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  }

  return {
    CATEGORIES,
    OFFICIAL_PLAYLISTS,
    VIDEOS,
    extractYouTubeId,
    normalizeText,
    getThumbnail,
  };
})();
