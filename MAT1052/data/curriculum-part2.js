// Curriculum content for Giải tích 2 (VNU-UET) — Chapters 4, 5, 6
(function () {
  const C = window.GT2_CURRICULUM;

  C.chapters.push(
    {
      id: 4,
      code: 'C4',
      title: 'Tích phân nhiều lớp',
      shortTitle: 'Tích phân nhiều lớp',
      color: '#059669',
      description: 'Mở rộng tích phân xác định lên miền phẳng (2 lớp) và khối 3D (3 lớp): làm chủ nghệ thuật đọc miền, đổi thứ tự lấy tích phân, đổi hệ tọa độ cực / trụ / cầu và định thức Jacobi tổng quát.',
      slidesRef: 'C4-P1..P6.pdf · CLC_CHƯƠNG IV.pdf · C4-P1/P2-ex.pdf',
      reviewCount: { q: 24, e: 30 },
    },
    {
      id: 5,
      code: 'C5',
      title: 'Tích phân đường và Tích phân mặt',
      shortTitle: 'Giải tích vectơ',
      color: '#d97706',
      description: 'Trái tim thống nhất toàn bộ Giải tích 2: từ công cơ học và thông lượng dòng chảy đến 4 định lý vĩ đại — Cơ bản đường, Green, Stokes và Gauss–Ostrogradsky.',
      slidesRef: 'C5-P1..P4.pdf · CLC_CHƯƠNG V.pdf · C5-P1..P4-ex.pdf',
      reviewCount: { q: 20, e: 28 },
    },
    {
      id: 6,
      code: 'C6',
      title: 'Phương trình vi phân tuyến tính cấp hai',
      shortTitle: 'PTVP cấp 2',
      color: '#e11d48',
      description: 'Giải phương trình $ay\'\'+by\'+cy=f(t)$ bằng phương trình đặc trưng, hệ số bất định, biến đổi tham số, mô hình hóa lò xo / mạch RLC / con lắc đơn và mở rộng sang nghiệm chuỗi lũy thừa (hàm Bessel $J_0$).',
      slidesRef: 'C6-P1..P3.pdf · CLC_CHƯƠNG VI.pdf · C6-P1-ex.pdf',
      reviewCount: { q: 18, e: 24 },
    }
  );

  Object.assign(C.lessons, {
    '4.1': {
      id: '4.1',
      chapter: 4,
      title: 'Tích phân hai lớp trong tọa độ Descartes',
      shortTitle: 'Tích phân kép Descartes',
      summary: 'Thể tích dưới mặt cong $z = f(x,y)$ trên miền phẳng $D$ được tính bằng tổng Riemann và rút về 2 lần tích phân 1 biến nhờ định lý Fubini. Kỹ năng quan trọng nhất: **vẽ miền** và **đổi thứ tự** khi tích phân trong cùng không tính sơ cấp được!',
      objectives: [
        'Hiểu tổng Riemann 2D (nhất là quy tắc trung điểm) và định lý Fubini cho hình chữ nhật.',
        'Mô tả miền tổng quát theo Loại I ($dy\\,dx$ — lát cắt đứng) và Loại II ($dx\\,dy$ — lát cắt ngang).',
        'Đổi thứ tự lấy tích phân thành thạo (kể cả trường hợp phải tách miền) và tính giá trị trung bình hàm.',
      ],
      prerequisites: [
        { id: '1.4', reason: 'Đọc giao tuyến và hình chiếu của khối 3D lên mặt phẳng $Oxy$ tạo ra miền $D$.' },
        { id: '3.1', reason: 'Biểu diễn chính xác bất đẳng thức mô tả miền xác định và biên phẳng.' },
      ],
      leadsTo: [
        { id: '4.2', reason: 'Miền tròn/vành khăn khó viết bằng căn thức trong Descartes sẽ trở nên cực gọn ở tọa độ cực.' },
        { id: '4.3', reason: 'Tích phân kép của mật độ cho khối lượng, điện tích, trọng tâm và xác suất.' },
        { id: '4.4', reason: 'Diện tích mặt $S = \\iint_D \\sqrt{1+f_x^2+f_y^2}\\,dA$ là một tích phân hai lớp.' },
        { id: '4.5', reason: 'Tích phân ba lớp lặp: lớp ngoài cùng là tích phân hai lớp trên hình chiếu.' },
        { id: '5.1', reason: 'Định lý Green biến tích phân đường kín $\\oint_C$ thành tích phân hai lớp $\\iint_D$.' },
      ],
      sections: [
        {
          type: 'theorem',
          title: 'Định lý Fubini & Hai loại miền phẳng',
          body: '- **Loại I (lát cắt đứng)**: $a \\le x \\le b,\\; g_1(x) \\le y \\le g_2(x) \\implies \\displaystyle\\iint_D f\\,dA = \\int_a^b \\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\,dx$.\n- **Loại II (lát cắt ngang)**: $c \\le y \\le d,\\; h_1(y) \\le x \\le h_2(y) \\implies \\displaystyle\\iint_D f\\,dA = \\int_c^d \\int_{h_1(y)}^{h_2(y)} f(x,y)\\,dx\\,dy$.\n- Nếu $f(x,y) = g(x)h(y)$ trên hình chữ nhật $[a,b]\\times[c,d]$ thì tách ngay thành tích $\\left(\\int_a^b g(x)\\,dx\\right)\\left(\\int_c^d h(y)\\,dy\\right)$.',
        },
        {
          type: 'formula',
          title: 'Diện tích miền $D$, Thể tích khối và Giá trị trung bình',
          latex: 'A(D) = \\iint_D 1\\,dA, \\qquad V = \\iint_D [f_{\\text{trên}} - f_{\\text{dưới}}]\\,dA, \\qquad f_{\\text{tb}} = \\frac{1}{A(D)}\\iint_D f\\,dA',
          note: 'Mẹo đổi thứ tự: **Đừng** đổi cận cơ học! Hãy viết 4 bất đẳng thức $\\to$ phác hình miền $D$ $\\to$ kẻ lại mũi tên song song với trục tích phân trong cùng.',
        },
      ],
      pitfalls: [
        'Cận của tích phân **ngoài cùng** BẮT BUỘC phải là hằng số; không được còn biến!',
        'Đổi thứ tự tích phân mà quên kiểm tra xem biên trên/dưới có đổi công thức giữa chừng hay không (khi đó phải tách miền thành $D_1 \\cup D_2$).',
      ],
      workedExample: {
        title: 'Đổi thứ tự để giải tích phân không sơ cấp',
        problem: 'Tính $I = \\int_0^1 \\int_{x}^{1} e^{y^2}\\,dy\\,dx$.',
        steps: [
          'Miền $D$: $0 \\le x \\le 1$ và $x \\le y \\le 1$ (tam giác nằm trên $y=x$, dưới $y=1$, phải $x=0$).',
          'Đổi sang thứ tự $dx\\,dy$: $0 \\le y \\le 1$ và $0 \\le x \\le y$.',
          '$I = \\int_0^1 \\left(\\int_0^y e^{y^2}\\,dx\\right)dy = \\int_0^1 y e^{y^2}\\,dy = \\left[\\frac{1}{2}e^{y^2}\\right]_0^1 = \\frac{e-1}{2}$.',
        ],
      },
      exerciseTags: { 1: 'Tổng Riemann', 2: 'Hai thứ tự', 3: 'Đổi thứ tự', 4: 'Tách miền' },
    },

    '4.2': {
      id: '4.2',
      chapter: 4,
      title: 'Tích phân hai lớp trong tọa độ cực',
      shortTitle: 'Tọa độ cực',
      summary: 'Khi miền $D$ là đĩa, vành khăn, quạt tròn hoặc hàm dưới dấu chứa $x^2 + y^2$, tọa độ cực biến mọi đường cong tròn thành các cận hằng số và triệt tiêu căn thức.',
      objectives: [
        'Nhớ chính xác phép đổi biến cực và hệ số Jacobi $dA = r\\,dr\\,d\\theta$.',
        'Xử lý được đường tròn lệch tâm ($x^2+y^2=2ax \\iff r=2a\\cos\\theta$) và chọn đúng khoảng góc $\\theta$.',
        'Áp dụng tính đối xứng chẵn/lẻ trên miền tròn để rút ngắn nửa bài tính.',
      ],
      prerequisites: [
        { id: '4.1', reason: 'Mở rộng trực tiếp từ tích phân hai lớp Descartes.' },
      ],
      leadsTo: [
        { id: '4.3', reason: 'Hầu hết bài trọng tâm/mô men trên đĩa đều giải bằng tọa độ cực.' },
        { id: '4.4', reason: 'Tính diện tích mặt tròn xoay/paraboloid/chỏm cầu trên miền tròn.' },
        { id: '4.5', reason: 'Tọa độ trụ chính là tọa độ cực ghép thêm trục $z$.' },
        { id: '4.6', reason: 'Hệ số $r$ trong $r\\,dr\\,d\\theta$ chính là định thức Jacobi $|\\frac{\\partial(x,y)}{\\partial(r,\\theta)}|$.' },
      ],
      sections: [
        {
          type: 'formula',
          title: 'Phép đổi biến tọa độ cực',
          latex: '\\begin{cases}x = r\\cos\\theta\\\\ y = r\\sin\\theta\\end{cases}, \\qquad x^2 + y^2 = r^2, \\qquad dA = r\\,dr\\,d\\theta',
          note: 'Đường tròn lệch tâm: $x^2 + y^2 = 2ax \\iff r = 2a\\cos\\theta$ với $-\\frac{\\pi}{2} \\le \\theta \\le \\frac{\\pi}{2}$ (KHÔNG phải $[0, 2\\pi]$ kẻo bị phủ 2 lần!). Tương tự $x^2+y^2=2by \\iff r=2b\\sin\\theta$ với $0 \\le \\theta \\le \\pi$.',
        },
        {
          type: 'note',
          title: 'Chiến lược kẻ tia tìm cận cho miền giữa 2 đường tròn',
          body: 'Với mỗi góc $\\theta$, kẻ một tia xuất phát từ gốc $O$:\n- Giao điểm gần gốc hơn cho cận dưới $r_{\\min}(\\theta)$.\n- Giao điểm xa gốc hơn cho cận trên $r_{\\max}(\\theta)$.\n- Khoảng góc $\\theta$ tìm bằng cách giải $r_{\\max}(\\theta) \\ge r_{\\min}(\\theta)$ (tìm giao điểm hai đường tròn).',
        },
      ],
      pitfalls: [
        '**Lỗi kinh điển nhất môn GT2**: quên nhân thừa số **$r$** vào hàm dưới dấu tích phân!',
        'Dùng khoảng $\\theta \\in [0, 2\\pi]$ cho đường tròn lệch tâm $r = 2a\\cos\\theta$ (làm diện tích bị nhân đôi thành $2\\pi a^2$ thay vì $\\pi a^2$).',
      ],
      workedExample: {
        title: 'Thể tích dưới paraboloid bằng tọa độ cực',
        problem: 'Tính thể tích khối nằm dưới $z = 4 - x^2 - y^2$ và trên $z = 0$.',
        steps: [
          'Giao với $z=0$: $x^2 + y^2 = 4$ (đĩa bán kính $2$: $0\\le\\theta\\le 2\\pi,\\; 0\\le r\\le 2$).',
          '$V = \\int_0^{2\\pi} d\\theta \\int_0^2 (4 - r^2)\\,r\\,dr = 2\\pi \\left[2r^2 - \\frac{r^4}{4}\\right]_0^2 = 2\\pi(8-4) = 8\\pi$.',
        ],
      },
      exerciseTags: { 5: 'Đĩa lệch tâm', 6: 'Vành khăn', 7: 'Hai đường tròn', 8: 'Paraboloid' },
    },

    '4.3': {
      id: '4.3',
      chapter: 4,
      title: 'Ứng dụng: Khối lượng, điện tích, trọng tâm, mô men quán tính và xác suất',
      shortTitle: 'Ứng dụng TP hai lớp',
      summary: 'Mọi bài toán vật lý/xác suất 2D đều có chung một công thức cốt lõi: **cộng vi phân toàn miền**. Thay hàm mật độ khối lượng $\\rho$, mật độ điện tích $\\sigma$ hay mật độ xác suất $f(x,y)$ là ra ngay đại lượng cần tìm.',
      objectives: [
        'Tính tổng khối lượng $m$, tổng điện tích $Q$ và mật độ trung bình.',
        'Tính trọng tâm $(\\bar{x}, \\bar{y})$, mô men quán tính $I_x, I_y, I_0$ và bán kính quán tính.',
        'Kiểm tra hàm mật độ xác suất liên hợp, tính xác suất $P((X,Y)\\in D)$, kỳ vọng và mật độ biên.',
      ],
      prerequisites: [
        { id: '4.1', reason: 'Thực hiện tích phân hai lớp trên miền phẳng.' },
        { id: '4.2', reason: 'Đổi sang tọa độ cực khi tấm mỏng có biên tròn/quạt tròn.' },
      ],
      leadsTo: [
        { id: '4.5', reason: 'Các công thức khối lượng, trọng tâm, mô men quán tính nâng nguyên vẹn lên khối 3D.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'Tổng hợp các đại lượng ứng dụng của tích phân 2 lớp',
          headers: ['Đại lượng', 'Công thức', 'Ghi chú'],
          rows: [
            ['Khối lượng / Điện tích', '$m = \\iint_D \\rho\\,dA$, $\\quad Q = \\iint_D \\sigma\\,dA$', '$\\rho > 0$ nên $m>0$; còn $\\sigma$ có thể âm nên $Q$ có thể $\\le 0$.'],
            ['Trọng tâm $(\\bar{x}, \\bar{y})$', '$\\bar{x} = \\dfrac{1}{m}\\iint_D x\\rho\\,dA,\\; \\bar{y} = \\dfrac{1}{m}\\iint_D y\\rho\\,dA$', 'Dùng đối xứng: cần CẢ miền $D$ VÀ $\\rho$ cùng đối xứng!'],
            ['Mô men quán tính', '$I_x = \\iint_D y^2\\rho\\,dA,\\; I_y = \\iint_D x^2\\rho\\,dA$', '$I_0 = I_x + I_y = \\iint_D (x^2+y^2)\\rho\\,dA$.'],
            ['Bán kính quán tính', '$\\bar{\\bar{x}} = \\sqrt{I_y/m},\\quad \\bar{\\bar{y}} = \\sqrt{I_x/m}$', 'Khoảng cách quy đổi tới trục quay.'],
            ['Xác suất liên hợp', '$\\iint_{\\mathbb{R}^2} f\\,dA = 1,\\; P(D)=\\iint_D f\\,dA$', 'Kỳ vọng $\\mu_1 = \\iint xf\\,dA$; biên $f_1(x)=\\int_{-\\infty}^{\\infty} f(x,y)\\,dy$.'],
          ],
        },
      ],
      pitfalls: [
        'Nhầm $I_x$ với $x^2$! **Nhớ kỹ**: khoảng cách từ $(x,y)$ đến trục **$Ox$** là $|y|$, nên $I_x$ nhân với **$y^2$** (còn $I_y$ nhân với $x^2$).',
        'Dùng đối xứng hình học của miền $D$ để suy ra $\\bar{x}=0$ mà quên kiểm tra hàm mật độ $\\rho(-x,y) = \\rho(x,y)$!',
      ],
      workedExample: {
        title: 'Mật độ xác suất liên hợp trên tam giác',
        problem: 'Cho $f(x,y) = c$ trên tam giác $x\\ge 0, y\\ge 0, x+y\\le 1$ và $0$ bên ngoài. Tìm $c$ và $\\mu_1 = E[X]$.',
        steps: [
          'Diện tích tam giác là $1/2$. Điều kiện $\\iint f\\,dA = 1 \\implies c\\cdot\\frac{1}{2} = 1 \\implies c = 2$.',
          '$\\mu_1 = \\int_0^1 \\int_0^{1-x} 2x\\,dy\\,dx = \\int_0^1 2x(1-x)\\,dx = \\left[x^2 - \\frac{2}{3}x^3\\right]_0^1 = \\frac{1}{3}$. (Đối xứng suy ra $\\mu_2 = \\frac{1}{3}$.)',
        ],
      },
      exerciseTags: { 9: 'Điện tích', 10: 'Trọng tâm 1/4 đĩa', 11: 'Mô men quán tính', 12: 'Xác suất liên hợp' },
    },

    '4.4': {
      id: '4.4',
      chapter: 4,
      title: 'Diện tích bề mặt',
      shortTitle: 'Diện tích bề mặt',
      summary: 'Mỗi mảnh hình chữ nhật $dA = dx\\,dy$ trên mặt phẳng chiếu bị kéo nghiêng lên thành mảnh mặt phẳng tiếp xúc có diện tích lớn hơn đúng $\\sqrt{1 + f_x^2 + f_y^2}$ lần!',
      objectives: [
        'Áp dụng công thức diện tích mặt đồ thị $z = f(x,y)$, chọn mặt phẳng chiếu khôn ngoan ($Oxy, Oxz, Oyz$).',
        'Tính diện tích chỏm cầu và xử lý tích phân suy rộng tại đường xích đạo nơi đạo hàm riêng tiến tới $\\infty$.',
      ],
      prerequisites: [
        { id: '3.2', reason: 'Hệ số $\\sqrt{1+f_x^2+f_y^2}$ đến từ xấp xỉ mặt cong bởi mặt phẳng tiếp xúc.' },
        { id: '1.2', reason: 'Độ lớn tích có hướng của hai cạnh tiếp tuyến $(1,0,f_x)\\times(0,1,f_y) = (-f_x, -f_y, 1)$.' },
        { id: '4.2', reason: 'Chuyển tích phân diện tích sang tọa độ cực để tính dễ dàng.' },
      ],
      leadsTo: [
        { id: '5.3', reason: 'Là trường hợp riêng của tích phân mặt tham số $S = \\iint_D |\\mathbf{r}_u\\times\\mathbf{r}_v|\\,dA$.' },
      ],
      sections: [
        {
          type: 'formula',
          title: 'Công thức diện tích mặt đồ thị',
          latex: 'A(S) = \\iint_D \\sqrt{1 + \\left(\\frac{\\partial z}{\\partial x}\\right)^2 + \\left(\\frac{\\partial z}{\\partial y}\\right)^2}\\,dA',
          note: 'Nếu mặt phẳng $ax+by+cz=d$ ($c\\neq 0$), hệ số $\\sqrt{1 + (a/c)^2 + (b/c)^2} = \\frac{|\\mathbf{n}|}{|c|}$ là hằng số! Nếu mặt viết dạng $y = g(x,z)$, hãy chiếu lên $Oxz$ và dùng $\\sqrt{1+g_x^2+g_z^2}\\,dx\\,dz$.',
        },
      ],
      pitfalls: [
        'Nhầm diện tích mặt ($\\iint_D \\sqrt{1+f_x^2+f_y^2}\\,dA$) với thể tích khối dưới mặt ($\\iint_D f(x,y)\\,dA$) — xem Bài 29 Chương 4!',
        'Khi tính diện tích cả bán cầu $z=\\sqrt{R^2-x^2-y^2}$, quên rằng đạo hàm vô hạn ở biên $r=R$ nên phải lấy giới hạn $\\lim_{a\\to R^-}$.',
      ],
      workedExample: {
        title: 'Diện tích mặt paraboloid $z = x^2 + y^2$ dưới $z = 4$',
        problem: 'Tính diện tích phần $z = x^2 + y^2$ nằm dưới mặt phẳng $z = 4$.',
        steps: [
          'Miền chiếu: $x^2 + y^2 \\le 4$ ($r\\in[0,2],\\; \\theta\\in[0,2\\pi]$).',
          '$f_x = 2x,\\; f_y = 2y \\implies \\sqrt{1+f_x^2+f_y^2} = \\sqrt{1+4(x^2+y^2)} = \\sqrt{1+4r^2}$.',
          '$A = \\int_0^{2\\pi}d\\theta \\int_0^2 r\\sqrt{1+4r^2}\\,dr = 2\\pi \\left[\\frac{1}{12}(1+4r^2)^{3/2}\\right]_0^2 = \\frac{\\pi}{6}(17\\sqrt{17}-1)$.',
        ],
      },
      exerciseTags: { 13: 'Mặt phẳng', 14: 'Mặt yên ngựa', 15: 'Chiếu lên $Oxz$', 16: 'Chỏm cầu suy rộng' },
    },

    '4.5': {
      id: '4.5',
      chapter: 4,
      title: 'Tích phân ba lớp trong tọa độ Descartes, trụ và cầu',
      shortTitle: 'Descartes, Trụ & Cầu',
      summary: 'Mở rộng tích phân lên khối 3D $E$! Chìa khóa đạt điểm tối đa là **chọn đúng hệ tọa độ** ngay từ dòng đầu tiên: hình hộp/tứ diện $\\to$ Descartes; trụ/paraboloid $\\to$ Trụ; cầu/nón $\\to$ Cầu.',
      objectives: [
        'Thiết lập cận tích phân ba lớp theo thứ tự $dz\\,dy\\,dx$ (chiếu xuống $Oxy$) và đổi thứ tự.',
        'Áp dụng thành thạo tọa độ trụ ($dV = r\\,dz\\,dr\\,d\\theta$) và tọa độ cầu (**quy ước UET**: $\\phi$ đo từ trục $Oz^+$).',
        'Tính thể tích, khối lượng, trọng tâm và mô men quán tính của khối 3D.',
      ],
      prerequisites: [
        { id: '4.1', reason: 'Lớp ngoài cùng của tích phân ba lớp là một tích phân hai lớp.' },
        { id: '4.2', reason: 'Tọa độ trụ kế thừa trực tiếp $x=r\\cos\\theta, y=r\\sin\\theta, dA=r\\,dr\\,d\\theta$.' },
        { id: '1.4', reason: 'Nhận diện nhanh mặt cầu, nón, trụ, paraboloid tạo nên biên của khối $E$.' },
      ],
      leadsTo: [
        { id: '4.6', reason: 'Hệ số $r$ và $\\rho^2\\sin\\phi$ đều là các định thức Jacobi 3×3.' },
        { id: '5.4', reason: 'Định lý Gauss–Ostrogradsky biến thông lượng qua mặt kín thành $\\iiint_E \\operatorname{div}\\mathbf{F}\\,dV$.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'So sánh 3 hệ tọa độ trong $\\mathbb{R}^3$ (theo quy ước VNU-UET)',
          headers: ['Hệ tọa độ', 'Phép đổi biến', 'Phần tử $dV$', 'Khi nào nên chọn?'],
          rows: [
            ['Descartes', '$(x, y, z)$', '$dx\\,dy\\,dz$', 'Hình hộp, tứ diện, giới hạn bởi mặt phẳng'],
            ['Trụ', '$x=r\\cos\\theta,\\; y=r\\sin\\theta,\\; z=z$', '$r\\,dz\\,dr\\,d\\theta$', 'Mặt trụ, paraboloid, biểu thức chứa $x^2+y^2$'],
            ['Cầu (UET)', '$x=\\rho\\sin\\phi\\cos\\theta,\\; y=\\rho\\sin\\phi\\sin\\theta,\\; z=\\rho\\cos\\phi$', '$\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$', 'Mặt cầu, mặt nón ($\\phi=\\alpha$), chứa $x^2+y^2+z^2$'],
          ],
        },
        {
          type: 'note',
          title: 'Ghi nhớ giới hạn góc trong tọa độ cầu',
          body: 'Theo quy ước UET (Stewart): $\\phi$ là góc đo từ chiều dương **$Oz$** nên $0 \\le \\phi \\le \\pi$ (mặt phẳng $Oxy$ là $\\phi = \\frac{\\pi}{2}$; nón $z=\\sqrt{x^2+y^2}$ là $\\phi=\\frac{\\pi}{4}$). Còn $\\theta$ quay trong $Oxy$: $0 \\le \\theta \\le 2\\pi$.',
        },
      ],
      pitfalls: [
        'Quên thừa số $\\rho^2\\sin\\phi$ trong tọa độ cầu (hoặc quên $\\sin\\phi$ chỉ viết $\\rho^2$).',
        'Nhầm góc nón $z = \\sqrt{3(x^2+y^2)}$: vì $\\tan\\phi = \\frac{r}{z} = \\frac{1}{\\sqrt{3}}$, góc với trục $Oz$ là $\\phi = \\frac{\\pi}{6}$ (không phải $\\frac{\\pi}{3}$!).',
      ],
      workedExample: {
        title: 'Thể tích khối kem (nằm trong cầu, trên nón)',
        problem: 'Tính thể tích nằm trong mặt cầu $x^2+y^2+z^2=4$ và phía trên mặt nón $z=\\sqrt{x^2+y^2}$.',
        steps: [
          'Đổi sang tọa độ cầu: $0 \\le \\theta \\le 2\\pi$, $0 \\le \\phi \\le \\frac{\\pi}{4}$, $0 \\le \\rho \\le 2$.',
          '$V = \\int_0^{2\\pi}d\\theta \\int_0^{\\pi/4}\\sin\\phi\\,d\\phi \\int_0^2 \\rho^2\\,d\\rho = 2\\pi \\left[-\\cos\\phi\\right]_0^{\\pi/4} \\cdot \\frac{8}{3} = \\frac{16\\pi}{3}\\left(1 - \\frac{\\sqrt{2}}{2}\\right)$.',
        ],
      },
      exerciseTags: { 17: 'Hình hộp', 18: 'Tứ diện', 19: 'Tọa độ trụ', 20: 'Cầu + Nón', 21: 'Trọng tâm nón', 22: 'Tích phân cầu' },
    },

    '4.6': {
      id: '4.6',
      chapter: 4,
      title: 'Đổi biến tổng quát và định thức Jacobi',
      shortTitle: 'Đổi biến & Jacobi',
      summary: 'Tọa độ cực, trụ, cầu chỉ là 3 trường hợp riêng của một nguyên lý vạn năng: kéo giãn/uốn miền méo $R$ về miền vuông vắn $S$ rồi nhân thêm **hệ số tỉ lệ thể tích địa phương** $|J|$.',
      objectives: [
        'Tính chính xác định thức Jacobi $J = \\frac{\\partial(x,y)}{\\partial(u,v)}$ (và bản 3D) hoặc dùng $J^{-1}$ khi biến đổi ngược tiện hơn.',
        'Chọn biến mới phù hợp cho hình bình hành, miền hyperbol ($u=xy, v=y/x$) và ellipsoid ($x=au, y=bv, z=cw$).',
        'Kiểm tra tính một-một và nhận biết phép đổi biến suy biến ($J \\equiv 0$).',
      ],
      prerequisites: [
        { id: '3.2', reason: 'Ma trận Jacobi được tạo từ toàn bộ đạo hàm riêng cấp 1.' },
        { id: '4.1', reason: 'Tích phân sau đổi biến được tính trên miền $S$ mới.' },
        { id: '4.2', reason: 'Kiểm chứng lại $J_{\\text{cực}} = r$.' },
        { id: '4.5', reason: 'Kiểm chứng lại $J_{\\text{cầu}} = \\rho^2\\sin\\phi$.' },
      ],
      leadsTo: [
        { id: '5.3', reason: 'Phần tử diện tích mặt tham số mở rộng ý tưởng đo sự co giãn của phép ánh xạ $T(u,v) \\to (x,y,z)$.' },
      ],
      sections: [
        {
          type: 'formula',
          title: 'Công thức đổi biến & Định thức Jacobi',
          latex: '\\iint_R f(x,y)\\,dx\\,dy = \\iint_S f(x(u,v), y(u,v))\\,\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\,du\\,dv',
          note: 'Nếu bạn đặt ngược $u=u(x,y),\\; v=v(x,y)$ và ngại giải ngược ra $x,y$, hãy nhớ mẹo cực nhanh: $\\displaystyle \\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| = \\frac{1}{\\left|\\frac{\\partial(u,v)}{\\partial(x,y)}\\right|}$.',
        },
        {
          type: 'theorem',
          title: 'Điều kiện một-một & Đổi biến cho Ellipsoid',
          body: 'Để đổi biến $T: S \\to R$ hợp lệ, $T$ phải là ánh xạ $C^1$ và **một-một** trên phần trong của $S$ (tránh phủ miền 2 lần). Nếu $J \\equiv 0$ trên cả miền, phép biến đổi bị suy biến (ví dụ ảnh 3D bị ép phẳng xuống một mặt 2D).\nVới ellipsoid $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}\\le 1$, đặt $x=au, y=bv, z=cw \\implies |J| = abc$, đưa về quả cầu đơn vị $V = \\frac{4}{3}\\pi abc$.',
        },
      ],
      pitfalls: [
        'Quên **trị tuyệt đối** $|J|$ (tích phân hàm dương mà ra kết quả âm là biết ngay quên trị tuyệt đối!).',
        'Đặt nhầm $J = \\frac{\\partial(u,v)}{\\partial(x,y)}$ thay vì nghịch đảo $\\frac{1}{\\partial(u,v)/\\partial(x,y)}$.',
      ],
      workedExample: {
        title: 'Đổi biến trên miền giới hạn bởi ellipse',
        problem: 'Tính $\\iint_R (x^2 + y^2)\\,dA$ với $R: \\frac{x^2}{4} + \\frac{y^2}{9} \\le 1$.',
        steps: [
          'Đặt $x = 2u,\\; y = 3v \\implies |J| = 2\\cdot 3 = 6$ và miền mới là đĩa đơn vị $S: u^2 + v^2 \\le 1$.',
          '$I = \\iint_S (4u^2 + 9v^2)\\cdot 6\\,du\\,dv = 6\\int_0^{2\\pi}\\int_0^1 (4\\cos^2\\theta + 9\\sin^2\\theta)r^3\\,dr\\,d\\theta$.',
          'Dùng $\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta = \\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta = \\pi$ và $\\int_0^1 r^3\\,dr = \\frac{1}{4}$: $I = 6\\cdot (4+9)\\pi\\cdot\\frac{1}{4} = \\frac{39\\pi}{2}$.',
        ],
      },
      exerciseTags: { 23: 'Hình bình hành', 24: 'Miền hyperbol', 25: 'Ellipse → Đĩa', 26: 'Jacobi suy biến', 27: 'Ellipsoid 3D', 28: 'Tuyến tính 3D', 29: 'Tổng hợp: V & S', 30: 'Tổng hợp: Trọng tâm' },
    },

    '5.1': {
      id: '5.1',
      chapter: 5,
      title: 'Trường vectơ, tích phân đường, trường bảo toàn và định lý Green',
      shortTitle: 'TP Đường & Định lý Green',
      summary: 'Chuyển từ tích phân trên đoạn thẳng $[a,b]$ sang tích phân dọc theo **đường cong** $C$ trong không gian. Ba viên ngọc: tính công độc lập đường đi khi $\\mathbf{F}=\\nabla f$, và **định lý Green** nối biên kín $C$ với miền phẳng $D$!',
      objectives: [
        'Tính tích phân đường loại 1 ($\\int_C f\\,ds$) và loại 2 ($\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_C P\\,dx + Q\\,dy + R\\,dz$).',
        'Tìm hàm thế $f$ cho trường bảo toàn và áp dụng Định lý cơ bản $\\int_C \\nabla f\\cdot d\\mathbf{r} = f(B)-f(A)$.',
        'Áp dụng định lý Green (cả dạng lưu số lẫn thông lượng) và kiểm tra chặt điều kiện **miền đơn liên**.',
      ],
      prerequisites: [
        { id: '2.1', reason: 'Mọi bài tính trực tiếp đều bắt đầu bằng tham số hóa $C: \\mathbf{r}(t)$. ' },
        { id: '2.3', reason: 'Phần tử độ dài cung $ds = |\\mathbf{r}\'(t)|\\,dt$.' },
        { id: '3.3', reason: 'Trường bảo toàn chính là trường gradient $\\mathbf{F} = \\nabla f$.' },
        { id: '4.1', reason: 'Vế phải định lý Green là một tích phân hai lớp $\\iint_D$.' },
      ],
      leadsTo: [
        { id: '5.2', reason: 'Điều kiện $Q_x - P_y = 0$ trong Green mở rộng lên 3D chính là toán tử $\\operatorname{curl}\\mathbf{F}$.' },
        { id: '5.4', reason: 'Định lý Stokes là phiên bản 3D của Green lưu số; Gauss là phiên bản 3D của Green thông lượng.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'Phân biệt nhanh Tích phân đường loại 1 vs. loại 2',
          headers: ['Loại', 'Công thức tính', 'Khi đảo chiều đường $C$'],
          rows: [
            ['Loại 1: $\\int_C f\\,ds$', '$\\int_a^b f(\\mathbf{r}(t))|\\mathbf{r}\'(t)|\\,dt$', '**Không đổi dấu** (tính khối lượng dây, diện tích rèm)'],
            ['Loại 2: $\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$', '$\\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}\'(t)\\,dt$', '**Đổi dấu** (tính công cơ học, lưu số)'],
          ],
        },
        {
          type: 'theorem',
          title: 'Định lý cơ bản đường & Định lý Green',
          body: '- **Cơ bản**: Nếu $\\mathbf{F} = \\nabla f$ thì $\\displaystyle\\int_C \\nabla f\\cdot d\\mathbf{r} = f(\\mathbf{r}(b)) - f(\\mathbf{r}(a))$ (mọi đường kín cho $0$).\n- **Kiểm tra bảo toàn 2D**: Nếu $P, Q \\in C^1$ trên miền **mở, đơn liên** (không có lỗ!) và $P_y = Q_x \\implies \\mathbf{F}$ bảo toàn.\n- **Định lý Green** (biên $C$ định hướng dương — miền $D$ luôn ở **bên trái**):\n$$\\oint_C P\\,dx + Q\\,dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dA, \\qquad A(D) = \\frac{1}{2}\\oint_C x\\,dy - y\\,dx$$',
        },
      ],
      pitfalls: [
        '**Bẫy lỗ thủng kinh điển**: $\\mathbf{F} = \\frac{(-y, x)}{x^2+y^2}$ có $P_y = Q_x$ ở mọi nơi khác $(0,0)$, nhưng **KHÔNG bảo toàn** trên $\\mathbb{R}^2\\setminus\\{(0,0)\\}$ vì miền không đơn liên ($\\oint_{C_1} \\mathbf{F}\\cdot d\\mathbf{r} = 2\\pi \\neq 0$)!',
        'Trong miền vành khăn, biên ngoài đi **ngược** chiều kim đồng hồ còn biên trong đi **thuận** chiều kim đồng hồ (để miền luôn nằm bên trái!).',
      ],
      workedExample: {
        title: 'Dùng định lý Green tính tích phân đường kín',
        problem: 'Tính $\\oint_C (x^4\\,dx + xy\\,dy)$ với $C$ là biên tam giác đỉnh $(0,0),(1,0),(0,1)$ hướng dương.',
        steps: [
          'Nhận diện $P = x^4,\\; Q = xy \\implies Q_x - P_y = y - 0 = y$.',
          'Miền $D$: $0 \\le x \\le 1,\\; 0 \\le y \\le 1-x$.',
          'Green: $\\int_0^1\\int_0^{1-x} y\\,dy\\,dx = \\int_0^1 \\frac{(1-x)^2}{2}\\,dx = \\frac{1}{6}$.',
        ],
      },
      exerciseTags: { 1: 'Phác trường vectơ', 2: 'Loại 1 (xoắn ốc)', 3: 'Trọng tâm dây', 4: 'Công 2 đường đi', 5: 'Tìm hàm thế', 6: 'Miền có lỗ', 7: 'Green tam giác', 8: 'Green vành khăn' },
    },

    '5.2': {
      id: '5.2',
      chapter: 5,
      title: 'Gradient, xoáy (curl), phân kỳ (div) và toán tử Laplace',
      shortTitle: 'Curl, Div & Laplace',
      summary: 'Dùng ký hiệu toán tử $\\nabla = \\mathbf{i}\\frac{\\partial}{\\partial x} + \\mathbf{j}\\frac{\\partial}{\\partial y} + \\mathbf{k}\\frac{\\partial}{\\partial z}$, toàn bộ 3 phép vi phân của trường vô hướng/vectơ gói gọn đẹp mắt thành: $\\nabla f$, $\\nabla\\times\\mathbf{F}$, và $\\nabla\\cdot\\mathbf{F}$.',
      objectives: [
        'Tính nhanh $\\operatorname{curl}\\mathbf{F} = \\nabla\\times\\mathbf{F}$, $\\operatorname{div}\\mathbf{F} = \\nabla\\cdot\\mathbf{F}$ và toán tử Laplace $\\nabla^2 f$.',
        'Hiểu ý nghĩa vật lý của curl (độ xoáy cục bộ) và div (nguồn phát/hút thông lượng).',
        'Chứng minh và dùng hai đồng nhất thức vàng: $\\operatorname{curl}(\\nabla f) = \\mathbf{0}$ và $\\operatorname{div}(\\operatorname{curl}\\mathbf{F}) = 0$.',
      ],
      prerequisites: [
        { id: '3.2', reason: 'Cả hai đồng nhất thức vàng đều chứng minh nhờ định lý Clairaut ($f_{xy}=f_{yx}$).' },
        { id: '3.3', reason: 'Mở rộng trực tiếp toán tử Gradient $\\nabla f$.' },
        { id: '1.2', reason: 'Tích có hướng và tích vô hướng hình thức với toán tử $\\nabla$.' },
        { id: '5.1', reason: 'Viết lại định lý Green dưới dạng vectơ $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_D (\\operatorname{curl}\\mathbf{F})\\cdot\\mathbf{k}\\,dA$.' },
      ],
      leadsTo: [
        { id: '5.4', reason: 'Stokes lấy tích phân mặt của $\\operatorname{curl}\\mathbf{F}$; Gauss lấy tích phân khối của $\\operatorname{div}\\mathbf{F}$.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'Từ điển 4 phép toán của toán tử Nabla $\\nabla$',
          headers: ['Toán tử', 'Đầu vào $\\to$ Đầu ra', 'Công thức', 'Ý nghĩa'],
          rows: [
            ['$\\operatorname{grad} f = \\nabla f$', 'Vô hướng $\\to$ Vectơ', '$\\langle f_x, f_y, f_z \\rangle$', 'Hướng và độ lớn tăng nhanh nhất'],
            ['$\\operatorname{curl}\\mathbf{F} = \\nabla\\times\\mathbf{F}$', 'Vectơ $\\to$ Vectơ', '$\\begin{vmatrix}\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\\\partial_x&\\partial_y&\\partial_z\\\\P&Q&R\\end{vmatrix}$', 'Xu hướng quay cục bộ quanh 1 điểm'],
            ['$\\operatorname{div}\\mathbf{F} = \\nabla\\cdot\\mathbf{F}$', 'Vectơ $\\to$ Vô hướng', '$P_x + Q_y + R_z$', 'Mật độ thông lượng ra ngoài ($>0$: nguồn, $<0$: hút)'],
            ['Laplace $\\nabla^2 f$', 'Vô hướng $\\to$ Vô hướng', '$\\operatorname{div}(\\nabla f) = f_{xx}+f_{yy}+f_{zz}$', 'Phương trình nhiệt, sóng, điện thế ($\\nabla^2 f = 0$)'],
          ],
        },
        {
          type: 'theorem',
          title: 'Hai định lý triệt tiêu (theo Clairaut)',
          body: '1. Nếu $f \\in C^2$ thì $\\operatorname{curl}(\\nabla f) = \\mathbf{0}$. Do đó nếu $\\operatorname{curl}\\mathbf{F} \\neq \\mathbf{0}$ thì $\\mathbf{F}$ chắc chắn **không bảo toàn**. Đảo lại đúng trên miền đơn liên (như $\\mathbb{R}^3$).\n2. Nếu $\\mathbf{F} \\in C^2$ thì $\\operatorname{div}(\\operatorname{curl}\\mathbf{F}) = 0$. Do đó nếu $\\operatorname{div}\\mathbf{F} \\neq 0$ thì $\\mathbf{F}$ **không thể** viết dưới dạng $\\operatorname{curl}\\mathbf{G}$!',
        },
      ],
      pitfalls: [
        'Quên điều kiện $\\mathbf{F}$ xác định và $C^1$ trên miền đơn liên khi suy ngược từ $\\operatorname{curl}\\mathbf{F}=\\mathbf{0} \\implies$ bảo toàn.',
        'Nhầm lẫn kiểu đầu ra: $\\operatorname{curl}\\mathbf{F}$ là **véc tơ** (nên không thể viết $=0$, phải viết $=\\mathbf{0}$!), còn $\\operatorname{div}\\mathbf{F}$ là **số vô hướng**.',
      ],
      workedExample: {
        title: 'Ví dụ chuẩn trên slide UET (C5-P2.pdf)',
        problem: 'Cho $\\mathbf{F}(x,y,z) = xz\\mathbf{i} + xyz\\mathbf{j} - y^2\\mathbf{k}$. Tính $\\operatorname{curl}\\mathbf{F}$ và $\\operatorname{div}\\mathbf{F}$, kiểm tra tính bảo toàn và khả năng là curl.',
        steps: [
          '$\\operatorname{curl}\\mathbf{F} = (-2y-xy)\\mathbf{i} - (0-x)\\mathbf{j} + (yz-0)\\mathbf{k} = -y(2+x)\\mathbf{i} + x\\mathbf{j} + yz\\mathbf{k} \\neq \\mathbf{0} \\implies \\mathbf{F}$ **không bảo toàn**.',
          '$\\operatorname{div}\\mathbf{F} = \\partial_x(xz) + \\partial_y(xyz) + \\partial_z(-y^2) = z + xz \\neq 0 \\implies \\mathbf{F}$ **không thể là** $\\operatorname{curl}\\mathbf{G}$ của bất kỳ trường $\\mathbf{G}$ nào.',
        ],
      },
      exerciseTags: { 9: 'Tính curl & div', 10: 'Tìm $k$ bảo toàn', 11: 'Điều kiện là curl', 12: 'Quy tắc tích', 13: 'Trường xuyên tâm' },
    },

    '5.3': {
      id: '5.3',
      chapter: 5,
      title: 'Tham số hóa mặt, diện tích mặt, tích phân mặt và thông lượng',
      shortTitle: 'Mặt tham số & Thông lượng',
      summary: 'Giống hệt đường cong (1 tham số $t$) nâng lên mặt cong (2 tham số $u, v$): $\\mathbf{r}(u,v)$ sinh ra hai véc tơ tiếp tuyến $\\mathbf{r}_u, \\mathbf{r}_v$, pháp tuyến $\\mathbf{r}_u\\times\\mathbf{r}_v$ và công thức đo lượng dòng chảy xuyên qua mặt — **thông lượng**!',
      objectives: [
        'Tham số hóa mặt phẳng, trụ, nón, cầu, helicoid và xác định miền tham số $D$.',
        'Tính tích phân mặt loại 1 ($\\iint_S f\\,dS$) và diện tích mặt bằng $|\\mathbf{r}_u \\times \\mathbf{r}_v|$.',
        'Tính thông lượng ($\\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$) cho mặt tham số và mặt đồ thị $z=g(x,y)$ với đúng định hướng.',
      ],
      prerequisites: [
        { id: '1.2', reason: 'Pháp tuyến của mặt tham số là tích có hướng $\\mathbf{r}_u \\times \\mathbf{r}_v$.' },
        { id: '1.4', reason: 'Nhận diện các mặt trụ, nón, cầu, paraboloid.' },
        { id: '4.4', reason: 'Trường hợp đặc biệt $z=g(x,y)$ cho $dS = \\sqrt{1+g_x^2+g_y^2}\\,dA$.' },
        { id: '5.1', reason: 'Tương tự phân biệt tích phân đường loại 1 (độ dài) và loại 2 (có hướng).' },
      ],
      leadsTo: [
        { id: '5.4', reason: 'Định lý Stokes và Gauss–Ostrogradsky đều tính trực tiếp thông lượng $\\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$.' },
      ],
      sections: [
        {
          type: 'formula',
          title: 'Tích phân mặt loại 1 & Thông lượng (loại 2)',
          latex: '\\iint_S f\\,dS = \\iint_D f(\\mathbf{r}(u,v))|\\mathbf{r}_u\\times\\mathbf{r}_v|\\,dA, \\qquad \\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iint_D \\mathbf{F}(\\mathbf{r}(u,v))\\cdot(\\mathbf{r}_u\\times\\mathbf{r}_v)\\,dA',
          note: 'Với mặt đồ thị $z = g(x,y)$ **định hướng lên trên** ($n_z > 0$): $d\\mathbf{S} = (-g_x, -g_y, 1)\\,dA$, nên $\\iint_S (P,Q,R)\\cdot d\\mathbf{S} = \\iint_D (-Pg_x - Qg_y + R)\\,dA$. Định hướng xuống dưới thì đổi dấu toàn bộ!',
        },
        {
          type: 'table',
          title: '3 phép tham số hóa mặt chuẩn',
          headers: ['Mặt', 'Tham số hóa $\\mathbf{r}(u,v)$', 'Độ lớn $|\\mathbf{r}_u \\times \\mathbf{r}_v|$'],
          rows: [
            ['Mặt trụ bán kính $R$', '$(R\\cos\\theta,\\; R\\sin\\theta,\\; z)$', '$R$ (pháp tuyến hướng ngoài: $\\mathbf{n}=(\\cos\\theta,\\sin\\theta,0)$)'],
            ['Mặt cầu bán kính $R$', '$(R\\sin\\phi\\cos\\theta,\\; R\\sin\\phi\\sin\\theta,\\; R\\cos\\phi)$', '$R^2\\sin\\phi$ (pháp tuyến hướng ngoài: $\\mathbf{r}/R$)'],
            ['Mặt nón $z=\\sqrt{x^2+y^2}$', '$(r\\cos\\theta,\\; r\\sin\\theta,\\; r)$', '$\\sqrt{2}\\,r$'],
          ],
        },
      ],
      pitfalls: [
        'Quên kiểm tra **chiều của pháp tuyến** $\\mathbf{r}_u\\times\\mathbf{r}_v$ xem đang hướng ra ngoài/lên trên hay bị ngược dấu!',
        'Trong bài mặt kín (như hình trụ có mặt bên + 2 đáy), quên cộng đóng góp của 2 đáy phẳng.',
      ],
      workedExample: {
        title: 'Thông lượng qua mặt đồ thị định hướng lên trên',
        problem: 'Tính thông lượng của $\\mathbf{F} = (y, x, z)$ qua phần mặt $z = 1 - x^2 - y^2$ phía trên $z=0$, định hướng lên trên.',
        steps: [
          'Miền chiếu $D$: $x^2 + y^2 \\le 1$. Ta có $g_x = -2x,\\; g_y = -2y$.',
          '$\\mathbf{F}\\cdot(-g_x, -g_y, 1) = y(2x) + x(2y) + (1-x^2-y^2) = 4xy + 1 - x^2 - y^2$.',
          'Trên đĩa đối xứng, $\\iint_D 4xy\\,dA = 0$. Chuyển cực phần còn lại: $\\int_0^{2\\pi}\\int_0^1 (1-r^2)r\\,dr\\,d\\theta = 2\\pi\\cdot\\frac{1}{4} = \\frac{\\pi}{2}$.',
        ],
      },
      exerciseTags: { 14: 'Mặt phẳng tham số', 15: 'Paraboloid', 16: 'Chỏm cầu', 17: 'TP mặt loại 1', 18: 'Thông lượng đồ thị', 19: 'Mặt trụ + 2 đáy', 20: 'Helicoid' },
    },

    '5.4': {
      id: '5.4',
      chapter: 5,
      title: 'Định lý Stokes và định lý Gauss–Ostrogradsky',
      shortTitle: 'Stokes & Gauss',
      summary: 'Đỉnh cao thống nhất của toàn bộ Giải tích 1 & 2! Mọi định lý lớn đều chung một chân lý duy nhất: **Tích phân của “đạo hàm” trên bên trong miền = Giá trị hàm trên biên của miền!**',
      objectives: [
        'Áp dụng định lý Stokes (kể cả mẹo **thay mặt cong khó bằng đĩa phẳng** có cùng đường biên!) theo quy tắc bàn tay phải.',
        'Áp dụng định lý Gauss–Ostrogradsky (và mẹo **ghép đáy** cho mặt hở, **khoét quả cầu nhỏ** quanh điểm kỳ dị).',
        'Chọn đúng định lý trong 4 công cụ giải tích vectơ chỉ trong 10 giây.',
      ],
      prerequisites: [
        { id: '5.1', reason: 'Nâng cấp trực tiếp định lý Green từ 2D lên không gian 3D.' },
        { id: '5.2', reason: 'Sử dụng $\\operatorname{curl}\\mathbf{F}$ (trong Stokes) và $\\operatorname{div}\\mathbf{F}$ (trong Gauss).' },
        { id: '5.3', reason: 'Sử dụng thông lượng mặt định hướng $\\iint_S$.' },
        { id: '4.5', reason: 'Vế phải định lý Gauss là tích phân ba lớp $\\iiint_E$.' },
      ],
      leadsTo: [],
      sections: [
        {
          type: 'table',
          title: 'Bảng Thống Nhất 5 Định Lý Cơ Bản Của Giải Tích',
          headers: ['Định lý', 'Miền $\\to$ Biên', 'Công thức'],
          rows: [
            ['Cơ bản GT1 (FTC)', '$[a,b] \\to \\{a,b\\}$', '$\\displaystyle\\int_a^b f\'(x)\\,dx = f(b) - f(a)$'],
            ['Cơ bản đường', '$C \\to \\{A, B\\}$', '$\\displaystyle\\int_C \\nabla f\\cdot d\\mathbf{r} = f(B) - f(A)$'],
            ['Green (2D)', '$D \\to C = \\partial D$', '$\\displaystyle\\iint_D (Q_x - P_y)\\,dA = \\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$'],
            ['**Stokes (3D)**', '$S \\to C = \\partial S$', '$\\displaystyle\\iint_S (\\operatorname{curl}\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$'],
            ['**Gauss–Ostrogradsky**', '$E \\to S = \\partial E$', '$\\displaystyle\\iiint_E (\\operatorname{div}\\mathbf{F})\\,dV = \\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$'],
          ],
        },
        {
          type: 'note',
          title: 'Sơ đồ chọn định lý nhanh trong phòng thi',
          body: '- Tính công đường **hở** & $\\operatorname{curl}\\mathbf{F}=\\mathbf{0}$ (miền đơn liên) $\\implies$ Tìm hàm thế $f$, lấy $f(B)-f(A)$.\n- Lưu số quanh đường **kín phẳng** $\\implies$ **Green**.\n- Lưu số quanh đường **kín trong 3D** $\\implies$ **Stokes** (nhớ kiểm tra chiều bằng quy tắc bàn tay phải: ngón cái chỉ $\\mathbf{n}$, 4 ngón cong chỉ chiều $C$).\n- Thông lượng qua mặt **hở** của $\\operatorname{curl}\\mathbf{F}$ $\\implies$ Thay $S$ bằng mặt phẳng đơn giản hơn có cùng biên $C$!\n- Thông lượng qua mặt **kín** $\\implies$ **Gauss** (nếu mặt hở thì ghép thêm đáy, tính thông lượng cả khối rồi TRỪ đi đáy!).',
        },
      ],
      pitfalls: [
        'Áp dụng định lý Gauss xuyên qua **điểm kỳ dị** (như gốc $O$ của trường $\\frac{\\mathbf{r}}{|\\mathbf{r}|^3}$). Phải khoét một quả cầu nhỏ $S_a$ bao quanh điểm kỳ dị rồi áp dụng Gauss cho miền vành cầu!',
        'Quên trừ thông lượng qua **mặt đáy bổ sung** sau khi dùng Gauss cho mặt hở (xem Bài 25!).',
      ],
      workedExample: {
        title: 'Mẹo ghép đáy với định lý Gauss–Ostrogradsky',
        problem: 'Cho $\\mathbf{F}=(x, y, z^2)$ và $S$ là phần paraboloid $z = 1 - x^2 - y^2$ ($z\\ge 0$), định hướng lên trên. Tính $\\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$.',
        steps: [
          'Ghép thêm đĩa đáy $S_1: x^2+y^2\\le 1,\\; z=0$ định hướng **xuống dưới** ($\\mathbf{n}_1 = (0,0,-1)$) để được mặt kín.',
          'Theo Gauss: $\\operatorname{div}\\mathbf{F} = 1+1+2z = 2+2z$. $\\iint_{S\\cup S_1} \\mathbf{F}\\cdot d\\mathbf{S} = \\int_0^{2\\pi}\\int_0^1\\int_0^{1-r^2}(2+2z)r\\,dz\\,dr\\,d\\theta = 2\\pi\\int_0^1 [2(1-r^2)+(1-r^2)^2]r\\,dr = \\frac{4\\pi}{3}$.',
          'Thông lượng qua đáy $S_1$ ($z=0$): $\\mathbf{F}\\cdot\\mathbf{n}_1 = -z^2 = 0$. Vậy $\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\frac{4\\pi}{3}$.',
        ],
      },
      exerciseTags: { 21: 'Stokes biên nghiêng', 22: 'Thay mặt Stokes', 23: 'Tam giác 3D', 24: 'Gauss đối xứng', 25: 'Ghép đáy Gauss', 26: 'Miền rỗng (kỳ dị)', 27: 'Stokes vs Green', 28: 'Thông lượng = Thể tích' },
    },

    '6.1': {
      id: '6.1',
      chapter: 6,
      title: 'Nghiệm thuần nhất, điều kiện đầu/biên và phương trình không thuần nhất',
      shortTitle: 'PTVP tuyến tính cấp 2',
      summary: 'Chuyển sang một trụ cột ứng dụng mới: tìm hàm ẩn $y(x)$ thỏa $ay\'\' + by\' + cy = f(x)$. Cấu trúc nghiệm cực kỳ gọn gàng: **Nghiệm tổng quát = Nghiệm thuần nhất $y_h$ + Một nghiệm riêng $y_p$**.',
      objectives: [
        'Giải thành thạo phương trình thuần nhất hệ số hằng theo 3 trường hợp của $\\Delta = b^2 - 4ac$.',
        'Phân biệt bài toán điều kiện đầu (luôn có nghiệm duy nhất) với điều kiện biên (có thể vô nghiệm hoặc vô số nghiệm).',
        'Tìm nghiệm riêng $y_p$ bằng **Hệ số bất định** (có xử lý cộng hưởng nhân $x^s$) và **Biến đổi tham số** (tổng quát mọi $f(x)$).',
      ],
      prerequisites: [],
      leadsTo: [
        { id: '6.2', reason: 'Lò xo và mạch RLC chính là hai hiện thân vật lý của $ay\'\'+by\'+cy=f(t)$.' },
        { id: '6.3', reason: 'Khi hệ số $P(x), Q(x)$ không còn là hằng số, ta chuyển sang phương pháp chuỗi lũy thừa.' },
      ],
      sections: [
        {
          type: 'table',
          title: '3 trường hợp của phương trình đặc trưng $ar^2 + br + c = 0$',
          headers: ['Biệt thức $\\Delta = b^2 - 4ac$', 'Nghiệm đặc trưng', 'Nghiệm tổng quát thuần nhất $y_h(x)$'],
          rows: [
            ['$\\Delta > 0$', '$r_1 \\neq r_2$ thực', '$c_1 e^{r_1 x} + c_2 e^{r_2 x}$'],
            ['$\\Delta = 0$', '$r$ thực kép', '$(c_1 + c_2 x)e^{rx}$'],
            ['$\\Delta < 0$', '$r = \\alpha \\pm i\\beta$', '$e^{\\alpha x}(c_1\\cos\\beta x + c_2\\sin\\beta x)$'],
          ],
        },
        {
          type: 'formula',
          title: 'Biến đổi tham số (sau khi chuẩn hóa hệ số $y\'\'$ bằng $1$)',
          latex: 'y_p = u_1y_1 + u_2y_2, \\qquad \\begin{cases}u_1\'y_1 + u_2\'y_2 = 0\\\\ u_1\'y_1\' + u_2\'y_2\' = f(x)\\end{cases} \\implies u_1\' = -\\frac{y_2 f}{W},\\; u_2\' = \\frac{y_1 f}{W}',
          note: 'Trong đó Wronskian $W(y_1, y_2) = y_1 y_2\' - y_2 y_1\' \\neq 0$ bảo đảm hệ luôn giải được duy nhất. Dùng biến đổi tham số khi $f(x) = \\sec x, \\tan x, \\ln x, e^x/x$...',
        },
      ],
      pitfalls: [
        'Trong phương pháp hệ số bất định, quên nhân thêm **$x$** (hoặc **$x^2$**) khi nghiệm thử trùng với nghiệm thuần nhất $y_h$.',
        'Trong biến đổi tham số, quên **chia cho $a$** để đưa hệ số trước $y\'\'$ về $1$ trước khi thế $f(x)$ vào hệ!',
      ],
      workedExample: {
        title: 'Hệ số bất định có trường hợp trùng nghiệm',
        problem: 'Giải $y\'\' - 4y\' + 4y = e^{2x}$.',
        steps: [
          'Đặc trưng: $r^2-4r+4=(r-2)^2=0 \\implies r=2$ (bội 2). Vậy $y_h = (c_1+c_2x)e^{2x}$.',
          'Vì $2$ là nghiệm bội 2, phải thử $y_p = Ax^2 e^{2x}$ (nhân $x^2$!).',
          'Thế vào phương trình được $2Ae^{2x} = e^{2x} \\implies A = \\frac{1}{2}$. Kết luận: $y = (c_1 + c_2x + \\frac{1}{2}x^2)e^{2x}$.',
        ],
      },
      exerciseTags: { 1: 'Đưa về chuẩn', 2: 'Tự giải thuần nhất', 3: 'Điều kiện biên', 4: 'Hệ số bất định', 5: 'Đa thức + mũ', 6: 'Lượng giác', 7: 'Biến đổi tham số', 8: 'Tương thích biên' },
    },

    '6.2': {
      id: '6.2',
      chapter: 6,
      title: 'Ứng dụng: Dao động lò xo, cộng hưởng, mạch RLC và con lắc đơn',
      shortTitle: 'Lò xo, RLC & Cộng hưởng',
      summary: 'Cùng **một phương trình toán học** $ay\'\' + by\' + cy = f(t)$ giải thích cả hai thế giới khác nhau: cơ học dao động lò xo và điện học mạch RLC nối tiếp! Hãy kéo thử các thanh trượt ở mô phỏng bên dưới để thấy rõ quá tắt dần, tắt dần tới hạn, thiếu tắt dần và cộng hưởng.',
      objectives: [
        'Lập phương trình $mx\'\' + cx\' + kx = F(t)$ từ định luật Hooke & Newton và phân loại 3 chế độ tắt dần.',
        'Nhận diện hiện tượng **cộng hưởng** ($\\omega_0 = \\omega$) và phân tách thành phần quá độ vs. xác lập.',
        'Sử dụng bảng tương tự giữa Lò xo và Mạch RLC nối tiếp, cùng tuyến tính hóa con lắc đơn góc nhỏ.',
      ],
      prerequisites: [
        { id: '6.1', reason: 'Dùng toàn bộ lý thuyết giải PTVP tuyến tính cấp hai hệ số hằng.' },
        { id: '2.4', reason: 'Áp dụng định luật II Newton $F = m x\'\'(t)$.' },
      ],
      leadsTo: [],
      simulator: 'oscillator',
      sections: [
        {
          type: 'table',
          title: 'Bảng tương tự Lò xo ↔ Mạch điện RLC (theo C6-P2.pdf)',
          headers: ['Hệ lò xo ($mx\'\'+cx\'+kx=F(t)$)', 'Ký hiệu', 'Mạch RLC ($LQ\'\'+RQ\'+\\frac{1}{C}Q=E(t)$)', 'Ký hiệu'],
          rows: [
            ['Li độ', '$x$', 'Điện tích trên tụ', '$Q$'],
            ['Vận tốc', '$x\'$', 'Dòng điện', '$I = Q\'$'],
            ['Khối lượng (quán tính)', '$m$', 'Độ tự cảm', '$L$'],
            ['Hằng số cản (tiêu hao)', '$c$', 'Điện trở', '$R$'],
            ['Hằng số lò xo (phục hồi)', '$k$', 'Nghịch đảo điện dung', '$1/C$'],
            ['Ngoại lực', '$F(t)$', 'Suất điện động nguồn', '$E(t)$'],
          ],
        },
        {
          type: 'note',
          title: '3 chế độ tắt dần dựa trên $\\Delta = c^2 - 4mk$',
          body: '- **Quá tắt dần** ($c^2 > 4mk$): 2 nghiệm thực âm $\\implies$ trở về cân bằng chậm, không dao động.\n- **Tắt dần tới hạn** ($c^2 = 4mk$): nghiệm kép $r = -c/(2m) \\implies$ trở về nhanh nhất không dao động qua lại (dùng trong giảm xóc ô tô!).\n- **Thiếu tắt dần** ($c^2 < 4mk$): nghiệm phức $\\implies$ dao động với biên độ tắt dần theo bao hình $e^{-ct/(2m)}$.\n- **Cộng hưởng** ($c = 0$ và $\\omega_0 = \\omega = \\sqrt{k/m}$): nghiệm riêng có dạng $t\\sin\\omega t$, biên độ tăng vô hạn!',
        },
      ],
      pitfalls: [
        'Quên đổi đơn vị về hệ SI (ví dụ cm $\\to$ m, mF $\\to$ F) khi tính hằng số lò xo $k = F/\\Delta l$.',
        'Trong bài mạch RLC với nguồn **một chiều** $E = E_0$ (hằng số), quên rằng phương trình cho dòng điện $I(t)$ trở thành thuần nhất ($E\'(t)=0$), nhưng $I\'(0)$ vẫn phải tính từ $LQ\'\'(0)+RQ\'(0)+Q(0)/C = E_0$!',
      ],
      workedExample: {
        title: 'Cộng hưởng vs. sai lệch tần số (Bài 12)',
        problem: 'Giải $x\'\' + 16x = 8\\cos\\omega_0 t$ với $x(0)=x\'(0)=0$ trong hai trường hợp $\\omega_0 = 4$ và $\\omega_0 = 5$.',
        steps: [
          'Tần số riêng $\\omega = \\sqrt{16} = 4$. Nghiệm thuần nhất $x_h = c_1\\cos 4t + c_2\\sin 4t$.',
          'Với $\\omega_0 = 4$ (**cộng hưởng**): thử $x_p = t(A\\cos 4t + B\\sin 4t) \\implies x(t) = t\\sin 4t$ (không bị chặn!).',
          'Với $\\omega_0 = 5$ (lệch tần số): $x_p = -\\frac{8}{9}\\cos 5t \\implies x(t) = \\frac{8}{9}(\\cos 4t - \\cos 5t)$ (bị chặn, hiện tượng phách).',
        ],
      },
      exerciseTags: { 9: 'Dao động điều hòa', 10: 'Phân loại tắt dần', 11: 'Qua cân bằng', 12: 'Cộng hưởng', 13: 'Quá độ & Xác lập', 14: 'Mạch RLC 1 chiều', 15: 'Con lắc đơn', 16: 'Tìm tham số' },
    },

    '6.3': {
      id: '6.3',
      chapter: 6,
      title: 'Nghiệm dạng chuỗi lũy thừa và hàm Bessel bậc 0',
      shortTitle: 'Chuỗi lũy thừa & Bessel',
      summary: 'Nhiều phương trình cực đơn giản như $y\'\' - 2xy\' + y = 0$ hay phương trình Bessel **không có** nghiệm viết bằng hàm sơ cấp! Chuỗi lũy thừa cho phép xây dựng nghiệm chính xác dưới dạng đa thức vô hạn và xấp xỉ Taylor quanh $x_0$.',
      objectives: [
        'Lấy đạo hàm chuỗi $y\', y\'\'$ và **dịch chỉ số** để gom mọi tổng về cùng lũy thừa $x^n$.',
        'Đồng nhất hệ số để lập hệ thức truy hồi, tách nhánh chẵn ($c_0$) và nhánh lẻ ($c_1$).',
        'Tính bán kính hội tụ bằng tiêu chuẩn tỉ số và nhận dạng hàm Bessel bậc 0 $J_0(x)$.',
      ],
      prerequisites: [
        { id: '6.1', reason: 'Liên hệ hai hằng số tự do $c_0=y(0), c_1=y\'(0)$ với hai nghiệm độc lập tuyến tính $y_1, y_2$.' },
        { id: '3.2', reason: 'Tổng riêng của chuỗi nghiệm chính là các đa thức xấp xỉ Taylor quanh $x=0$.' },
      ],
      leadsTo: [],
      sections: [
        {
          type: 'formula',
          title: 'Quy trình 5 bước & Đổi chỉ số vàng (C6-P3.pdf)',
          latex: 'y = \\sum_{n=0}^{\\infty} c_n x^n, \\qquad y\' = \\sum_{n=0}^{\\infty} (n+1)c_{n+1} x^n, \\qquad y\'\' = \\sum_{n=0}^{\\infty} (n+2)(n+1)c_{n+2} x^n',
          note: '**Lưu ý với $x y\'$**: không cần dịch chỉ số! Ta có $x y\' = x\\sum_{n=1}^{\\infty} n c_n x^{n-1} = \\sum_{n=0}^{\\infty} n c_n x^n$ (vì số hạng $n=0$ bằng $0$).',
        },
        {
          type: 'formula',
          title: 'Hàm Bessel bậc 0 — nghiệm giải tích của $x^2 y\'\' + xy\' + x^2 y = 0$',
          latex: 'J_0(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(n!)^2}\\left(\\frac{x}{2}\\right)^{2n} = 1 - \\frac{x^2}{4} + \\frac{x^4}{64} - \\frac{x^6}{2304} + \\cdots \\qquad (R = \\infty)',
          note: 'Đây là một trong những hàm đặc biệt quan trọng nhất của Vật lý – Kỹ thuật (mô tả sóng trên mặt trống tròn, truyền nhiệt trụ).',
        },
      ],
      pitfalls: [
        '5 lỗi kinh điển (từ C6-P3.pdf): **(1)** Quên dịch chỉ số; **(2)** Viết sai chỉ số bắt đầu $y\'\'$; **(3)** Đồng nhất hệ số khi chưa cùng lũy thừa $x^n$; **(4)** Nhầm $c_0, c_1$ tự do với các hệ số phụ thuộc; **(5)** Tưởng mọi nghiệm chuỗi đều rút gọn thành hàm sơ cấp!',
      ],
      workedExample: {
        title: 'Phương trình $y\'\' - 2xy\' + y = 0$ (C6-P3.pdf)',
        problem: 'Lập hệ thức truy hồi và viết nghiệm ứng với $y(0)=0,\\; y\'(0)=1$.',
        steps: [
          'Thay $y\'\' = \\sum_{n=0}^\\infty (n+2)(n+1)c_{n+2}x^n$, $-2xy\' = -2\\sum_{n=0}^\\infty nc_nx^n$, $y = \\sum_{n=0}^\\infty c_nx^n$.',
          'Gom tổng: $\\sum_{n=0}^\\infty [(n+2)(n+1)c_{n+2} - (2n-1)c_n]x^n = 0 \\implies c_{n+2} = \\dfrac{2n-1}{(n+1)(n+2)}c_n$.',
          'Từ $c_0 = y(0) = 0 \\implies$ mọi hệ số chẵn bằng $0$. Từ $c_1 = y\'(0) = 1$: $c_3 = \\frac{1}{3!},\\; c_5 = \\frac{1\\cdot 5}{5!},\\; c_7 = \\frac{1\\cdot 5\\cdot 9}{7!}\\ldots$',
          'Vậy $y(x) = x + \\sum_{n=1}^\\infty \\frac{1\\cdot 5\\cdot 9\\cdots(4n-3)}{(2n+1)!}x^{2n+1}$.',
        ],
      },
      exerciseTags: { 17: 'Truy hồi & Nhận dạng', 18: 'Tâm $x_0\\neq 0$', 19: 'Bán kính hữu hạn', 20: 'Hai nghiệm cơ bản', 21: 'Chỉ số truy hồi', 22: 'Không thuần nhất', 23: 'Hàm Bessel $J_0$', 24: 'Bắt lỗi dịch chỉ số' },
    },
  });
})();
