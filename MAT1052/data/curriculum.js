// Curriculum content for Giải tích 2 (VNU-UET) — Chapters 1, 2, 3
window.GT2_CURRICULUM = {
  meta: {
    course: 'Giải tích 2',
    institution: 'VNU — University of Engineering and Technology',
    axes: [
      { id: 1, title: 'Không gian 3D', subtitle: 'Hình học & Véc tơ', color: '#4f46e5', soft: 'rgba(79, 70, 229, 0.12)', lessons: ['1.1', '1.2', '1.3', '1.4'] },
      { id: 2, title: 'Đường cong 3D', subtitle: 'Hàm véc tơ', color: '#0891b2', soft: 'rgba(8, 145, 178, 0.12)', lessons: ['2.1', '2.2', '2.3', '2.4'] },
      { id: 3, title: 'Đạo hàm riêng', subtitle: 'Vi phân & Tối ưu', color: '#7c3aed', soft: 'rgba(124, 58, 237, 0.12)', lessons: ['3.1', '3.2', '3.3', '3.4'] },
      { id: 4, title: 'TP nhiều lớp', subtitle: 'Miền phẳng & Khối', color: '#059669', soft: 'rgba(5, 150, 105, 0.12)', lessons: ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6'] },
      { id: 5, title: 'Giải tích vectơ', subtitle: 'Đường, Mặt & Định lý', color: '#d97706', soft: 'rgba(217, 119, 6, 0.12)', lessons: ['5.1', '5.2', '5.3', '5.4'] },
      { id: 6, title: 'PTVP cấp 2', subtitle: 'Hệ động lực & Chuỗi', color: '#e11d48', soft: 'rgba(225, 29, 72, 0.12)', lessons: ['6.1', '6.2', '6.3'] },
    ],
  },
  chapters: [
    {
      id: 1,
      code: 'C1',
      title: 'Véc tơ và Hình học không gian',
      shortTitle: 'Véc tơ & Hình học',
      color: '#4f46e5',
      description: 'Xây dựng ngôn ngữ hình học 3 chiều: tọa độ Descartes, tích vô hướng / có hướng / hỗn tạp, đường thẳng, mặt phẳng và 6 mặt bậc hai chuẩn làm nền cho toàn bộ môn Giải tích 2.',
      slidesRef: 'C1.pdf · C1-ex.pdf · C1-P3-ex.pdf',
      reviewCount: { q: 20, e: 28 },
    },
    {
      id: 2,
      code: 'C2',
      title: 'Hàm véc tơ',
      shortTitle: 'Hàm véc tơ',
      color: '#0891b2',
      description: 'Đưa giải tích 1 biến (giới hạn, đạo hàm, tích phân) lên không gian 3D để mô tả đường cong tham số, độ cong, độ xoắn, khung Frenet và cơ học chuyển động.',
      slidesRef: 'C2.pdf · C2-P1/P2/P3-ex.pdf',
      reviewCount: { q: 20, e: 26 },
    },
    {
      id: 3,
      code: 'C3',
      title: 'Đạo hàm riêng',
      shortTitle: 'Đạo hàm riêng',
      color: '#7c3aed',
      description: 'Khảo sát hàm nhiều biến $z = f(x,y)$ và $w = f(x,y,z)$: từ đường mức, giới hạn, tính khả vi, mặt phẳng tiếp xúc đến gradient và bài toán tối ưu có ràng buộc Lagrange.',
      slidesRef: 'C3-P1..P4.pdf · C3-P1..P4-ex.pdf',
      reviewCount: { q: 20, e: 28 },
    },
  ],
  lessons: {
    '1.1': {
      id: '1.1',
      chapter: 1,
      title: 'Hệ tọa độ không gian, véc tơ và mặt cầu',
      shortTitle: 'Tọa độ & Mặt cầu',
      summary: 'Mở rộng mặt phẳng $Oxy$ thành không gian $\\mathbb{R}^3$ theo quy tắc bàn tay phải. Ta làm chủ tọa độ điểm, hình chiếu, phép toán véc tơ cơ bản và phương trình mặt cầu — đối tượng biên quen thuộc nhất trong Chương 4 và 5.',
      objectives: [
        'Xác định nhanh hình chiếu vuông góc và khoảng cách từ điểm $P(x,y,z)$ đến các mặt phẳng và trục tọa độ.',
        'Thực hiện thành thạo các phép toán cộng, trừ, nhân vô hướng, chuẩn hóa véc tơ và kiểm tra tính thẳng hàng.',
        'Hoàn thành bình phương để đưa phương trình mặt cầu về dạng chuẩn và phân tích thiết diện với mặt phẳng.',
      ],
      prerequisites: [],
      leadsTo: [
        { id: '1.2', reason: 'Cần biểu diễn tọa độ véc tơ trước khi định nghĩa tích vô hướng, có hướng và hỗn tạp.' },
        { id: '1.4', reason: 'Mặt cầu là trường hợp riêng đơn giản nhất dẫn tới ellipsoid và các mặt bậc hai.' },
        { id: '2.1', reason: 'Hàm véc tơ $\\mathbf{r}(t) = (x(t), y(t), z(t))$ mô tả quỹ đạo điểm trong chính hệ tọa độ này.' },
      ],
      sections: [
        {
          type: 'definition',
          title: 'Hệ tọa độ Descartes 3D & Hình chiếu',
          body: 'Ba trục $Ox, Oy, Oz$ đôi một vuông góc tuân theo quy tắc bàn tay phải chia $\\mathbb{R}^3$ thành 8 góc phần tám. Với điểm $P(a,b,c)$:\n- Hình chiếu lên mặt phẳng $Oxy$: $(a,b,0)$, khoảng cách $|c|$.\n- Hình chiếu lên mặt phẳng $Oxz$: $(a,0,c)$, khoảng cách $|b|$.\n- Hình chiếu lên mặt phẳng $Oyz$: $(0,b,c)$, khoảng cách $|a|$.\n- Khoảng cách đến trục $Oz$: $\\sqrt{a^2+b^2}$ (tương tự cho $Ox, Oy$).',
        },
        {
          type: 'formula',
          title: 'Khoảng cách, trung điểm & Véc tơ đơn vị',
          latex: '|AB| = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}, \\qquad M = \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)',
          note: 'Véc tơ đơn vị cùng hướng với $\\mathbf{v} \\neq \\mathbf{0}$ là $\\mathbf{u} = \\dfrac{\\mathbf{v}}{|\\mathbf{v}|}$. Điểm $P$ chia đoạn $AB$ theo tỉ số $k \\neq -1$ thỏa $\\overrightarrow{AP} = k\\overrightarrow{PB} \\implies P = \\dfrac{A + kB}{1+k}$.',
        },
        {
          type: 'theorem',
          title: 'Phương trình mặt cầu & Thiết diện phẳng',
          body: 'Mặt cầu tâm $I(a,b,c)$, bán kính $R > 0$ có phương trình:\n$$(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$$\nVới mặt phẳng $(P)$ cách tâm $I$ một khoảng $d = d(I, P)$:\n- $d < R$: giao là đường tròn tâm là hình chiếu của $I$ lên $(P)$, bán kính $r = \\sqrt{R^2 - d^2}$.\n- $d = R$: tiếp xúc tại 1 điểm duy nhất.\n- $d > R$: không giao nhau.',
        },
      ],
      pitfalls: [
        'Nhầm khoảng cách đến **trục** $Oz$ là $|z|$ — đúng phải là $\\sqrt{x^2+y^2}$ (còn $|z|$ là khoảng cách đến **mặt phẳng** $Oxy$).',
        'Quên điều kiện vế phải $R^2 > 0$ sau khi hoàn thành bình phương (vế phải $=0$ là 1 điểm, $<0$ là tập rỗng).',
      ],
      workedExample: {
        title: 'Tìm tâm, bán kính mặt cầu và vết trên $Oxy$',
        problem: 'Cho mặt cầu $x^2 + y^2 + z^2 - 4x + 6y - 2z + 5 = 0$. Tìm tâm, bán kính và thiết diện với mặt phẳng $Oxy$ ($z=0$).',
        steps: [
          'Nhóm theo từng biến và hoàn thành bình phương: $(x-2)^2 - 4 + (y+3)^2 - 9 + (z-1)^2 - 1 + 5 = 0$.',
          'Thu gọn được $(x-2)^2 + (y+3)^2 + (z-1)^2 = 9$. Vậy tâm $I(2,-3,1)$, bán kính $R = 3$.',
          'Khoảng cách từ $I$ đến $Oxy$ là $d = |1| = 1 < 3$. Thay $z = 0$ được $(x-2)^2 + (y+3)^2 = 8$: đường tròn tâm $(2,-3,0)$, bán kính $r = \\sqrt{9-1} = 2\\sqrt{2}$.',
        ],
      },
      exerciseTags: { 1: 'Hình chiếu', 2: 'Độ dài & Tam giác', 3: 'Tỉ số chia đoạn', 4: 'Mặt cầu chuẩn', 5: 'Đường kính', 6: 'Quỹ tích' },
    },

    '1.2': {
      id: '1.2',
      chapter: 1,
      title: 'Tích vô hướng, tích có hướng và tích hỗn tạp',
      shortTitle: 'Các tích véc tơ',
      summary: 'Ba phép nhân véc tơ là công cụ xương sống xuyên suốt cả môn: tích vô hướng đo góc, công cơ học và chiếu véc tơ; tích có hướng tìm pháp tuyến và diện tích; tích hỗn tạp kiểm tra đồng phẳng và tính thể tích.',
      objectives: [
        'Tính nhanh tích vô hướng, góc giữa hai véc tơ và phân tích $\\mathbf{b} = \\operatorname{proj}_{\\mathbf{a}}\\mathbf{b} + \\mathbf{b}_{\\perp}$.',
        'Tính chính xác định thức tích có hướng $\\mathbf{a} \\times \\mathbf{b}$ và áp dụng cho diện tích, pháp tuyến.',
        'Sử dụng tích hỗn tạp $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$ để kiểm tra đồng phẳng và tính thể tích hình hộp, tứ diện.',
      ],
      prerequisites: [
        { id: '1.1', reason: 'Cần tọa độ véc tơ và độ dài $|\\mathbf{a}|$ trong $\\mathbb{R}^3$.' },
      ],
      leadsTo: [
        { id: '1.3', reason: 'Pháp tuyến mặt phẳng và công thức khoảng cách dùng trực tiếp tích có hướng và hỗn tạp.' },
        { id: '2.3', reason: 'Độ cong $\\kappa$, độ xoắn $\\tau$ và véc tơ $\\mathbf{B} = \\mathbf{T}\\times\\mathbf{N}$ xây dựng từ 3 tích này.' },
        { id: '5.2', reason: 'Toán tử $\\operatorname{div}\\mathbf{F} = \\nabla\\cdot\\mathbf{F}$ và $\\operatorname{curl}\\mathbf{F} = \\nabla\\times\\mathbf{F}$ là dạng hình thức của hai tích này.' },
        { id: '5.3', reason: 'Phần tử diện tích mặt tham số là $dS = |\\mathbf{r}_u \\times \\mathbf{r}_v|\\,dA$.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'So sánh 3 tích véc tơ cơ bản',
          headers: ['Phép toán', 'Kết quả', 'Công thức', 'Ý nghĩa hình học / Vật lý'],
          rows: [
            ['Tích vô hướng $\\mathbf{a}\\cdot\\mathbf{b}$', 'Vô hướng', '$a_1b_1 + a_2b_2 + a_3b_3 = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$', 'Vuông góc ($=0$), góc nhọn ($>0$), công $W = \\mathbf{F}\\cdot\\mathbf{d}$'],
            ['Tích có hướng $\\mathbf{a}\\times\\mathbf{b}$', 'Véc tơ', '$\\begin{vmatrix}\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$', 'Vuông góc cả $\\mathbf{a},\\mathbf{b}$; $|\\mathbf{a}\\times\\mathbf{b}| = S_{\\text{hbh}}$; $S_{\\triangle}=\\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|$'],
            ['Tích hỗn tạp $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$', 'Vô hướng', '$\\begin{vmatrix}a_1&a_2&a_3\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}$', '$V_{\\text{hộp}} = |\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|$; $V_{\\text{tứ diện}} = \\frac{1}{6}V_{\\text{hộp}}$'],
          ],
        },
        {
          type: 'formula',
          title: 'Hình chiếu vô hướng & Hình chiếu véc tơ của $\\mathbf{b}$ lên $\\mathbf{a}$',
          latex: '\\operatorname{comp}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}|}, \\qquad \\operatorname{proj}_{\\mathbf{a}}\\mathbf{b} = \\left(\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}|^2}\\right)\\mathbf{a}',
          note: 'Thành phần vuông góc: $\\mathbf{b}_{\\perp} = \\mathbf{b} - \\operatorname{proj}_{\\mathbf{a}}\\mathbf{b}$, luôn thỏa $\\mathbf{b}_{\\perp}\\cdot\\mathbf{a} = 0$.',
        },
        {
          type: 'note',
          title: 'Lưu ý tính chất đại số quan trọng',
          body: 'Tích có hướng **phản giao hoán**: $\\mathbf{a}\\times\\mathbf{b} = -(\\mathbf{b}\\times\\mathbf{a})$, không có tính kết hợp. Nếu $\\mathbf{a}\\cdot\\mathbf{b} = 0$ chưa chắc một trong hai véc tơ bằng $\\mathbf{0}$ (có thể vuông góc); nếu $\\mathbf{a}\\times\\mathbf{b} = \\mathbf{0}$ thì hai véc tơ cùng phương.',
        },
      ],
      pitfalls: [
        'Quên **dấu trừ** ở thành phần $\\mathbf{j}$ khi khai triển định thức $3\\times 3$: $+\\mathbf{i}(\\cdot) - \\mathbf{j}(\\cdot) + \\mathbf{k}(\\cdot)$.',
        'Nhầm mẫu số giữa `comp` ($|\\mathbf{a}|$) và `proj` ($|\\mathbf{a}|^2$ nhân $\\mathbf{a}$).',
        'Quên hệ số $\\frac{1}{2}$ khi tính diện tích tam giác và $\\frac{1}{6}$ khi tính thể tích tứ diện.',
      ],
      workedExample: {
        title: 'Pháp tuyến và diện tích tam giác trong không gian',
        problem: 'Cho $A(1,0,2), B(2,1,0), C(0,2,1)$. Tính diện tích $\\triangle ABC$ và diện tích hình chiếu của nó lên $Oxy$.',
        steps: [
          '$\\overrightarrow{AB} = (1,1,-2)$ và $\\overrightarrow{AC} = (-1,2,-1)$.',
          '$\\overrightarrow{AB}\\times\\overrightarrow{AC} = \\begin{vmatrix}\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\1&1&-2\\\\-1&2&-1\\end{vmatrix} = (3, 3, 3)$.',
          '$S_{\\triangle ABC} = \\frac{1}{2}\\sqrt{9+9+9} = \\frac{3\\sqrt{3}}{2}$. Diện tích hình chiếu lên $Oxy$ đọc trực tiếp từ thành phần $z$: $\\frac{1}{2}|3| = \\frac{3}{2}$.',
        ],
      },
      exerciseTags: { 7: 'Góc & Vuông góc', 8: 'Hình chiếu véc tơ', 9: 'Công cơ học', 10: 'Diện tích tam giác', 11: 'Tích hỗn tạp', 12: 'Diện tích chiếu', 13: 'Giải hệ tích' },
    },

    '1.3': {
      id: '1.3',
      chapter: 1,
      title: 'Đường thẳng, mặt phẳng, góc và khoảng cách',
      shortTitle: 'Đường thẳng & Mặt phẳng',
      summary: 'Chuyển các mối quan hệ song song, vuông góc, cắt nhau và chéo nhau trong $\\mathbb{R}^3$ thành phương trình đại số. Đây là bước đệm trực tiếp cho đường tiếp tuyến (Chương 2) và mặt phẳng tiếp xúc (Chương 3).',
      objectives: [
        'Lập phương trình tham số, đối xứng của đường thẳng và phương trình mặt phẳng qua các dữ kiện hình học.',
        'Phân loại vị trí tương đối của 2 đường thẳng (trùng, song song, cắt, chéo nhau) và đường–mặt.',
        'Tính chính xác góc và 3 loại khoảng cách: điểm–mặt phẳng, điểm–đường thẳng, hai đường chéo nhau.',
      ],
      prerequisites: [
        { id: '1.2', reason: 'Dùng tích có hướng tìm véc tơ pháp tuyến, chỉ phương giao tuyến và tích hỗn tạp tính khoảng cách.' },
      ],
      leadsTo: [
        { id: '2.1', reason: 'Phương trình tham số đường thẳng là dạng đơn giản nhất của đường cong tham số $\\mathbf{r}(t)$.' },
        { id: '2.2', reason: 'Đường tiếp tuyến của đường cong cần phương trình đường thẳng qua $\\mathbf{r}(t_0)$ theo $\\mathbf{r}\'(t_0)$.' },
        { id: '3.2', reason: 'Mặt phẳng tiếp xúc $z - z_0 = f_x(x-x_0) + f_y(y-y_0)$ dùng chính pháp tuyến $(-f_x, -f_y, 1)$.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'Bảng phương trình chuẩn',
          headers: ['Đối tượng', 'Dữ kiện', 'Phương trình'],
          rows: [
            ['Đường thẳng $L$', 'Điểm $P_0(x_0,y_0,z_0)$, VTCP $\\mathbf{v}=(a,b,c)$', '$\\mathbf{r} = \\mathbf{r}_0 + t\\mathbf{v}$; tham số $x=x_0+at, y=y_0+bt, z=z_0+ct$'],
            ['Mặt phẳng $(P)$', 'Điểm $P_0$, VTPT $\\mathbf{n}=(A,B,C)$', '$A(x-x_0)+B(y-y_0)+C(z-z_0)=0 \\iff Ax+By+Cz+D=0$'],
            ['Giao tuyến 2 mp', 'Hai VTPT $\\mathbf{n}_1, \\mathbf{n}_2$ không cùng phương', 'VTCP $\\mathbf{v} = \\mathbf{n}_1 \\times \\mathbf{n}_2$; lấy 1 điểm chung bằng cách gán $z=0$'],
          ],
        },
        {
          type: 'formula',
          title: 'Ba công thức khoảng cách & hai công thức góc',
          latex: 'd(P_1, \\alpha) = \\frac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}, \\quad d(P, L) = \\frac{|\\overrightarrow{P_0P}\\times\\mathbf{v}|}{|\\mathbf{v}|}, \\quad d(L_1, L_2) = \\frac{|\\overrightarrow{P_1P_2}\\cdot(\\mathbf{v}_1\\times\\mathbf{v}_2)|}{|\\mathbf{v}_1\\times\\mathbf{v}_2|}',
          note: 'Góc giữa 2 mặt phẳng: $\\cos\\theta = \\dfrac{|\\mathbf{n}_1\\cdot\\mathbf{n}_2|}{|\\mathbf{n}_1||\\mathbf{n}_2|}$. Góc giữa đường thẳng và mặt phẳng: $\\sin\\theta = \\dfrac{|\\mathbf{v}\\cdot\\mathbf{n}|}{|\\mathbf{v}||\\mathbf{n}|}$ (vì $\\mathbf{n}$ vuông góc với mặt phẳng!).',
        },
      ],
      pitfalls: [
        'Khi kiểm tra hai đường thẳng có cắt nhau không, phải dùng **hai tham số khác nhau** ($t$ và $s$), không được dùng chung một biến $t$.',
        'Nhầm `cos` và `sin` khi tính góc giữa đường thẳng và mặt phẳng.',
        'Nếu một thành phần VTCP bằng $0$ (ví dụ $b=0$), dạng đối xứng viết là $\\frac{x-x_0}{a} = \\frac{z-z_0}{c},\\; y = y_0$ chứ không chia cho $0$.',
      ],
      workedExample: {
        title: 'Khoảng cách giữa hai đường thẳng chéo nhau',
        problem: 'Cho $L_1: (t, 0, 0)$ và $L_2: (1, s, 2+s)$. Chứng minh chéo nhau và tính khoảng cách.',
        steps: [
          'Lấy $P_1(0,0,0), \\mathbf{v}_1=(1,0,0)$ và $P_2(1,0,2), \\mathbf{v}_2=(0,1,1)$.',
          '$\\mathbf{v}_1 \\times \\mathbf{v}_2 = (0,-1,1) \\neq \\mathbf{0}$ (không song song).',
          '$\\overrightarrow{P_1P_2} = (1,0,2)$, tích hỗn tạp $\\overrightarrow{P_1P_2}\\cdot(\\mathbf{v}_1\\times\\mathbf{v}_2) = 0 + 0 + 2 = 2 \\neq 0 \\implies$ chéo nhau.',
          '$d(L_1, L_2) = \\dfrac{|2|}{\\sqrt{0+1+1}} = \\sqrt{2}$.',
        ],
      },
      exerciseTags: { 14: 'Đường thẳng đặc biệt', 15: 'Mặt phẳng 3 điểm', 16: 'Giao tuyến', 17: 'Vị trí 2 đường', 18: 'Đường & Mặt', 19: 'Góc', 20: 'Kc đến mp', 21: 'Kc đến đường', 22: 'Hai đường chéo nhau' },
    },

    '1.4': {
      id: '1.4',
      chapter: 1,
      title: 'Mặt trụ, mặt bậc hai và giao tuyến',
      shortTitle: 'Mặt trụ & Mặt bậc hai',
      summary: 'Kỹ năng “đọc hình” trong không gian $\\mathbb{R}^3$ bằng phương pháp vết (thiết diện). Mọi miền lấy tích phân ở Chương 4 và mặt cong ở Chương 5 đều được ghép từ 6 mặt bậc hai chuẩn và mặt trụ.',
      objectives: [
        'Nhận diện ngay mặt trụ từ biến vắng mặt và chỉ ra phương đường sinh.',
        'Phân biệt chính xác 6 loại mặt bậc hai chuẩn qua vết $x=k, y=k, z=k$.',
        'Tìm giao tuyến hai mặt và xác định hình chiếu của khối lên $Oxy$ để chuẩn bị lập cận tích phân.',
      ],
      prerequisites: [
        { id: '1.1', reason: 'Dùng kỹ thuật hoàn thành bình phương để đưa phương trình bậc hai về dạng chuẩn.' },
      ],
      leadsTo: [
        { id: '2.1', reason: 'Giao tuyến giữa hai mặt (ví dụ trụ và mặt phẳng) tạo thành đường cong tham số $\\mathbf{r}(t)$.' },
        { id: '3.1', reason: 'Các đường mức $f(x,y)=c$ chính là vết ngang $z=c$ của đồ thị mặt cong.' },
        { id: '4.1', reason: 'Xác định mặt trên, mặt dưới và miền chiếu xuống $Oxy$ là bước đầu tiên của mọi bài tích phân kép và bội ba.' },
        { id: '4.5', reason: 'Mặt trụ, mặt nón và mặt cầu tạo nên các khối đặc trưng cho tọa độ trụ và tọa độ cầu.' },
      ],
      sections: [
        {
          type: 'definition',
          title: 'Mặt trụ (Cylinders)',
          body: 'Trong $\\mathbb{R}^3$, một phương trình **thiếu hẳn một biến** mô tả một mặt trụ có đường sinh song song với trục của biến vắng mặt đó. Ví dụ: $z = x^2$ thiếu $y \\implies$ trụ parabolic dọc trục $Oy$; $x^2 + y^2 = 4$ thiếu $z \\implies$ trụ tròn dọc trục $Oz$.',
        },
        {
          type: 'table',
          title: 'Bảng nhận dạng nhanh 6 mặt bậc hai chuẩn',
          headers: ['Tên mặt', 'Phương trình chuẩn', 'Đặc điểm vết & Dấu hiệu nhớ nhanh'],
          rows: [
            ['Ellipsoid', '$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}=1$', '3 dấu $+$. Mọi vết đều là ellipse. Bị chặn trong hộp $[-a,a]\\times[-b,b]\\times[-c,c]$.'],
            ['Elliptic Paraboloid', '$\\dfrac{z}{c}=\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}$', '1 biến bậc nhất ($z$). Vết ngang là ellipse ($z/c>0$), vết dọc là parabola. Hình cái bát.'],
            ['Hyperbolic Paraboloid', '$\\dfrac{z}{c}=\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}$', '1 biến bậc nhất, 2 biến bậc hai trái dấu. Hình yên ngựa; vết ngang là hyperbola.'],
            ['Mặt nón bậc hai', '$\\dfrac{z^2}{c^2}=\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}$', '3 biến bậc hai, vế phải $=0$ khi chuyển vế. Vết dọc qua gốc là 2 đường thẳng cắt nhau.'],
            ['Hyperboloid 1 tầng', '$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}-\\dfrac{z^2}{c^2}=1$', '**1 dấu $-$**, vế phải $+1$. Liên thông; trục đối xứng là trục ứng với dấu $-$.'],
            ['Hyperboloid 2 tầng', '$-\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}=1$', '**2 dấu $-$**, vế phải $+1$. Tách 2 nhánh ($|z|\\ge c$); trục đối xứng ứng với dấu $+$.'],
          ],
        },
      ],
      pitfalls: [
        'Quên rằng $x^2 + y^2 = 1$ trong $\\mathbb{R}^3$ là **mặt trụ** vô hạn, KHÔNG phải đường tròn (muốn là đường tròn phải kèm $z=0$).',
        'Nhầm hyperboloid 1 tầng ($x^2+y^2-z^2=1$) và 2 tầng ($x^2+y^2-z^2=-1$): hãy đặt $z=0$ — nếu có nghiệm thì 1 tầng, vô nghiệm thì 2 tầng!',
      ],
      workedExample: {
        title: 'Tìm giao tuyến và miền chiếu giữa paraboloid và mặt phẳng',
        problem: 'Xét khối giới hạn bởi $z = x^2 + y^2$ và $z = 4 - x^2 - y^2$. Tìm giao tuyến và miền chiếu lên $Oxy$.',
        steps: [
          'Khử $z$: $x^2 + y^2 = 4 - x^2 - y^2 \\implies x^2 + y^2 = 2$, khi đó $z = 2$.',
          'Giao tuyến là đường tròn bán kính $\\sqrt{2}$ nằm trên mặt phẳng $z = 2$.',
          'Miền chiếu xuống $Oxy$ là đĩa $x^2 + y^2 \\le 2$. Trên đĩa này, $x^2+y^2 \\le 4-x^2-y^2$ nên mặt dưới là $z=x^2+y^2$ và mặt trên là $z=4-x^2-y^2$.',
        ],
      },
      exerciseTags: { 23: 'Mặt trụ', 24: 'Hoàn thành bình phương', 25: 'Hai hyperboloid', 26: 'Yên ngựa', 27: 'Giao tuyến & Miền chiếu', 28: 'Quỹ tích mặt nón' },
    },

    '2.1': {
      id: '2.1',
      chapter: 2,
      title: 'Hàm véc tơ và đường cong tham số',
      shortTitle: 'Đường cong tham số',
      summary: 'Thay vì biểu diễn $y=f(x)$, một đường cong trong không gian được mô tả bởi vị trí phụ thuộc tham số thời gian: $\\mathbf{r}(t) = \\langle f(t), g(t), h(t) \\rangle$. Chìa khóa là xử lý **từng thành phần**!',
      objectives: [
        'Tìm tập xác định (giao 3 miền thành phần), giới hạn và kiểm tra liên tục của hàm véc tơ.',
        'Tham số hóa đoạn thẳng, đường tròn, đường xoắn ốc và giao tuyến hai mặt.',
        'Phân biệt rạch ròi **hai quỹ đạo giao nhau** với **hai hạt va chạm**.',
      ],
      prerequisites: [
        { id: '1.1', reason: 'Dùng tọa độ 3D và véc tơ vị trí.' },
        { id: '1.3', reason: 'Tham số hóa đoạn thẳng nối $A$ đến $B$: $\\mathbf{r}(t)=(1-t)A+tB,\\; t\\in[0,1]$.' },
        { id: '1.4', reason: 'Đường cong trong $\\mathbb{R}^3$ thường là giao tuyến của hai mặt trụ/mặt phẳng.' },
      ],
      leadsTo: [
        { id: '2.2', reason: 'Giới hạn hàm véc tơ định nghĩa trực tiếp đạo hàm $\\mathbf{r}\'(t)$ và tích phân.' },
        { id: '5.1', reason: 'Tích phân đường $\\int_C f\\,ds$ và $\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$ bắt buộc phải tham số hóa đường cong $C$.' },
      ],
      sections: [
        {
          type: 'definition',
          title: 'Tập xác định, Giới hạn & Liên tục',
          body: 'Với $\\mathbf{r}(t) = \\langle f(t), g(t), h(t) \\rangle$:\n- $D_{\\mathbf{r}} = D_f \\cap D_g \\cap D_h$ (lấy **giao** cả 3 điều kiện).\n- $\\lim_{t\\to a} \\mathbf{r}(t) = \\langle \\lim_{t\\to a} f(t),\\; \\lim_{t\\to a} g(t),\\; \\lim_{t\\to a} h(t) \\rangle$ (tồn tại khi và chỉ khi cả 3 giới hạn thành phần tồn tại).\n- Liên tục tại $a \\iff \\lim_{t\\to a}\\mathbf{r}(t) = \\mathbf{r}(a)$.',
        },
        {
          type: 'formula',
          title: 'Ba phép tham số hóa vàng',
          latex: '\\text{Đoạn } AB: \\mathbf{r}(t) = (1-t)\\mathbf{r}_A + t\\mathbf{r}_B\\;(0\\le t\\le 1); \\qquad \\text{Xoắn ốc: } \\mathbf{r}(t) = (a\\cos t, a\\sin t, bt)',
          note: 'Giao tuyến trụ $x^2+y^2=R^2$ với mặt $z=g(x,y)$: đặt $x=R\\cos t,\\; y=R\\sin t,\\; z=g(R\\cos t, R\\sin t)$.',
        },
        {
          type: 'note',
          title: 'Giao quỹ đạo vs. Va chạm',
          body: '- **Quỹ đạo giao nhau**: tồn tại $t_1, t_2$ (có thể khác nhau) sao cho $\\mathbf{r}_1(t_1) = \\mathbf{r}_2(t_2)$.\n- **Va chạm**: tồn tại cùng một thời điểm $t$ sao cho $\\mathbf{r}_1(t) = \\mathbf{r}_2(t)$.',
        },
      ],
      pitfalls: [
        'Dùng chung tham số $t$ khi tìm **giao điểm** của hai quỹ đạo (làm bỏ sót giao điểm xảy ra ở hai thời điểm khác nhau!).',
        'Khi khử tham số, quên ghi kèm khoảng giá trị của biến (ví dụ $\\cos^2 t + \\sin^2 t = 1$ với $t\\in[0,\\pi]$ chỉ là **nửa** đường tròn).',
      ],
      workedExample: {
        title: 'Tham số hóa giao tuyến mặt trụ và mặt phẳng',
        problem: 'Tham số hóa giao tuyến của mặt trụ $x^2 + y^2 = 1$ và mặt phẳng $y + z = 2$.',
        steps: [
          'Từ phương trình mặt trụ đặt $x = \\cos t,\\; y = \\sin t$ với $t \\in [0, 2\\pi]$.',
          'Thay vào phương trình mặt phẳng suy ra $z = 2 - y = 2 - \\sin t$.',
          'Kết luận: $\\mathbf{r}(t) = \\langle \\cos t, \\sin t, 2 - \\sin t \\rangle,\\; t \\in [0, 2\\pi]$ (hình chiếu lên $Oxy$ là đường tròn đơn vị, còn trong $\\mathbb{R}^3$ là một ellipse nghiêng).',
        ],
      },
      exerciseTags: { 1: 'Tập xác định', 2: 'Giới hạn', 3: 'Hình chiếu đường cong', 4: 'Giao tuyến tham số', 5: 'Va chạm vs Giao' },
    },

    '2.2': {
      id: '2.2',
      chapter: 2,
      title: 'Đạo hàm, tích phân và tiếp tuyến',
      shortTitle: 'Đạo hàm & Tiếp tuyến',
      summary: 'Mọi phép vi tích phân của hàm véc tơ vẫn thực hiện theo từng thành phần, nhưng ý nghĩa hình học cực kỳ đẹp: $\\mathbf{r}\'(t)$ là véc tơ tiếp tuyến và định hướng đường cong.',
      objectives: [
        'Tính đạo hàm $\\mathbf{r}\'(t)$, véc tơ tiếp tuyến đơn vị $\\mathbf{T}(t)$ và lập phương trình đường tiếp tuyến.',
        'Áp dụng quy tắc đạo hàm cho tích vô hướng và tích có hướng (giữ đúng thứ tự!).',
        'Chứng minh tính chất vuông góc $|\\mathbf{r}(t)|=c \\implies \\mathbf{r}(t)\\perp\\mathbf{r}\'(t)$ và tính tích phân véc tơ.',
      ],
      prerequisites: [
        { id: '2.1', reason: 'Định nghĩa $\\mathbf{r}\'(t) = \\lim_{h\\to 0}\\frac{\\mathbf{r}(t+h)-\\mathbf{r}(t)}{h}$.' },
        { id: '1.2', reason: 'Áp dụng quy tắc tích vô hướng và tích có hướng.' },
      ],
      leadsTo: [
        { id: '2.3', reason: 'Tốc độ $|\\mathbf{r}\'(t)|$ cho công thức độ dài cung, còn $\\mathbf{T}\'(t)$ cho độ cong và véc tơ pháp tuyến $\\mathbf{N}$.' },
        { id: '2.4', reason: '$\\mathbf{v}(t)=\\mathbf{r}\'(t)$ và $\\mathbf{a}(t)=\\mathbf{r}\'\'(t)$ là nền tảng của cơ học.' },
        { id: '3.3', reason: 'Đạo hàm hàm hợp $\\frac{d}{dt}f(\\mathbf{r}(t)) = \\nabla f(\\mathbf{r}(t))\\cdot\\mathbf{r}\'(t)$ nối tiếp tuyến với gradient.' },
      ],
      sections: [
        {
          type: 'formula',
          title: 'Véc tơ tiếp tuyến đơn vị & Các quy tắc đạo hàm tích',
          latex: '\\mathbf{T}(t) = \\frac{\\mathbf{r}\'(t)}{|\\mathbf{r}\'(t)|} \\;(\\mathbf{r}\'(t)\\neq\\mathbf{0})',
          note: 'Quy tắc đạo hàm: $(\\mathbf{u}\\cdot\\mathbf{v})\' = \\mathbf{u}\'\\cdot\\mathbf{v} + \\mathbf{u}\\cdot\\mathbf{v}\'$; $(\\mathbf{u}\\times\\mathbf{v})\' = \\mathbf{u}\'\\times\\mathbf{v} + \\mathbf{u}\\times\\mathbf{v}\'$ (**giữ đúng thứ tự**); $(\\mathbf{u}(f(t)))\' = f\'(t)\\mathbf{u}\'(f(t))$.',
        },
        {
          type: 'theorem',
          title: 'Định lý độ dài không đổi (cực hay ra thi!)',
          body: 'Nếu $|\\mathbf{r}(t)| = c$ (hằng số) với mọi $t$, thì $\\mathbf{r}(t)\\cdot\\mathbf{r}(t) = c^2$. Lấy đạo hàm hai vế được $2\\mathbf{r}(t)\\cdot\\mathbf{r}\'(t) = 0 \\implies \\mathbf{r}(t) \\perp \\mathbf{r}\'(t)$.\nHệ quả: mọi đường cong nằm trên mặt cầu tâm $O$ có véc tơ tiếp tuyến luôn vuông góc với bán kính.',
        },
      ],
      pitfalls: [
        'Đảo thứ tự trong quy tắc $(\\mathbf{u}\\times\\mathbf{v})\'$ làm sai dấu một số hạng.',
        'Khi $\\mathbf{r}\'(t_0) = \\mathbf{0}$, **không được** kết luận đường cong không có tiếp tuyến — phải xét giới hạn cát tuyến hoặc $\\lim_{t\\to t_0}\\mathbf{T}(t)$ (xem Bài 7!).',
        'Khi tích phân bất định hàm véc tơ, hằng số cộng là một **véc tơ** $\\mathbf{C} = (C_1, C_2, C_3)$, không phải số thực.',
      ],
      workedExample: {
        title: 'Phương trình đường tiếp tuyến tại điểm trên đường xoắn',
        problem: 'Cho $\\mathbf{r}(t) = \\langle t^2, 2t, e^t \\rangle$. Viết phương trình tiếp tuyến tại $t = 0$.',
        steps: [
          'Điểm đi qua: $\\mathbf{r}(0) = (0, 0, 1)$.',
          'Đạo hàm: $\\mathbf{r}\'(t) = \\langle 2t, 2, e^t \\rangle \\implies \\mathbf{r}\'(0) = (0, 2, 1)$.',
          'Tiếp tuyến: $x = 0,\\; y = 2s,\\; z = 1 + s$ ($s\\in\\mathbb{R}$).',
        ],
      },
      exerciseTags: { 6: 'Tiếp tuyến 3D', 7: 'Điểm kỳ dị r\'=0', 8: 'Đạo hàm tích', 9: 'Đường trên mặt cầu', 10: 'Tích phân véc tơ' },
    },

    '2.3': {
      id: '2.3',
      chapter: 2,
      title: 'Độ dài cung, độ cong, độ xoắn và khung Frenet',
      shortTitle: 'Độ cong & Khung Frenet',
      summary: 'Mọi đặc tính hình học nội tại của một đường cong trong không gian (dài bao nhiêu, uốn cong gắt cỡ nào, xoắn ra khỏi mặt phẳng ra sao) được đóng gói trọn vẹn trong 3 đại lượng $s, \\kappa, \\tau$ và bộ khung trực chuẩn thuận $(\\mathbf{T}, \\mathbf{N}, \\mathbf{B})$.',
      objectives: [
        'Tính độ dài cung $L = \\int_a^b |\\mathbf{r}\'(t)|\\,dt$ và tham số hóa lại đường cong theo độ dài cung $s$.',
        'Tính độ cong $\\kappa(t)$, độ xoắn $\\tau(t)$, bán kính và tâm đường tròn mật tiếp.',
        'Lập khung Frenet $(\\mathbf{T}, \\mathbf{N}, \\mathbf{B})$, mặt phẳng pháp tuyến (VTPT $\\mathbf{T}$) và mặt phẳng mật tiếp (VTPT $\\mathbf{B}$).',
      ],
      prerequisites: [
        { id: '2.2', reason: 'Cần $\\mathbf{r}\'(t)$ và véc tơ tiếp tuyến đơn vị $\\mathbf{T}(t)$.' },
        { id: '1.2', reason: 'Dùng tích có hướng và tích hỗn tạp để tính $\\kappa, \\tau, \\mathbf{B}$.' },
      ],
      leadsTo: [
        { id: '2.4', reason: 'Gia tốc phân tích theo khung $(\\mathbf{T}, \\mathbf{N})$: $\\mathbf{a} = v\'\\mathbf{T} + \\kappa v^2\\mathbf{N}$.' },
        { id: '5.1', reason: 'Phần tử độ dài cung $ds = |\\mathbf{r}\'(t)|\\,dt$ xuất hiện nguyên vẹn trong tích phân đường loại một $\\int_C f\\,ds$.' },
      ],
      simulator: 'frenet',
      sections: [
        {
          type: 'formula',
          title: 'Độ dài cung, Độ cong $\\kappa$ và Độ xoắn $\\tau$',
          latex: 'L = \\int_a^b |\\mathbf{r}\'(t)|\\,dt, \\qquad \\kappa(t) = \\frac{|\\mathbf{T}\'(t)|}{|\\mathbf{r}\'(t)|} = \\frac{|\\mathbf{r}\'(t)\\times\\mathbf{r}\'\'(t)|}{|\\mathbf{r}\'(t)|^3}, \\qquad \\tau(t) = \\frac{(\\mathbf{r}\'\\times\\mathbf{r}\'\')\\cdot\\mathbf{r}\'\'\'}{|\\mathbf{r}\'\\times\\mathbf{r}\'\'|^2}',
          note: 'Với đồ thị phẳng $y = f(x)$: $\\kappa(x) = \\dfrac{|f\'\'(x)|}{[1+(f\'(x))^2]^{3/2}}$. Đường cong phẳng $\\iff \\tau \\equiv 0$. Bán kính đường tròn mật tiếp: $R = 1/\\kappa$.',
        },
        {
          type: 'table',
          title: 'Khung Frenet-Serret $(\\mathbf{T}, \\mathbf{N}, \\mathbf{B})$ & Hai mặt phẳng gắn với đường cong',
          headers: ['Véc tơ', 'Công thức', 'Mặt phẳng nhận làm pháp tuyến'],
          rows: [
            ['Tiếp tuyến $\\mathbf{T}$', '$\\mathbf{T} = \\dfrac{\\mathbf{r}\'}{|\\mathbf{r}\'|}$', '**Mặt phẳng pháp tuyến** (chứa $\\mathbf{N}, \\mathbf{B}$)'],
            ['Pháp tuyến chính $\\mathbf{N}$', '$\\mathbf{N} = \\dfrac{\\mathbf{T}\'}{|\\mathbf{T}\'|}$', 'Mặt phẳng trực đạc (chứa $\\mathbf{T}, \\mathbf{B}$), chỉ về phía cong lõm'],
            ['Phó pháp tuyến $\\mathbf{B}$', '$\\mathbf{B} = \\mathbf{T}\\times\\mathbf{N}$', '**Mặt phẳng mật tiếp** (chứa $\\mathbf{T}, \\mathbf{N}$ — “ôm” sát đường cong nhất)'],
          ],
        },
      ],
      pitfalls: [
        'Quên rằng $\\mathbf{N}$ hướng về phía tâm đường tròn mật tiếp, và với $\\mathbf{T}(t)$ không phụ thuộc độ dài ($|\\mathbf{T}|=1$) ta có $\\mathbf{T}\' \\perp \\mathbf{T}$.',
        'Nhầm mẫu số mũ $3$ ở công thức độ cong $\\kappa = \\frac{|\\mathbf{r}\'\\times\\mathbf{r}\'\'|}{|\\mathbf{r}\'|^3}$ và mũ $2$ ở độ xoắn $\\tau$.',
      ],
      workedExample: {
        title: 'Đường xoắn ốc $\\mathbf{r}(t) = (3\\cos t, 3\\sin t, 4t)$',
        problem: 'Tính tốc độ, $\\kappa, \\tau$ và bộ khung $\\mathbf{T}, \\mathbf{N}, \\mathbf{B}$.',
        steps: [
          '$\\mathbf{r}\' = (-3\\sin t, 3\\cos t, 4) \\implies |\\mathbf{r}\'| = \\sqrt{9+16} = 5$. Do đó $\\mathbf{T} = (-\\frac{3}{5}\\sin t, \\frac{3}{5}\\cos t, \\frac{4}{5})$.',
          '$\\mathbf{T}\' = (-\\frac{3}{5}\\cos t, -\\frac{3}{5}\\sin t, 0) \\implies |\\mathbf{T}\'| = \\frac{3}{5}$. Vậy $\\kappa = \\frac{|\\mathbf{T}\'|}{|\\mathbf{r}\'|} = \\frac{3}{25}$ và $\\mathbf{N} = (-\\cos t, -\\sin t, 0)$.',
          '$\\mathbf{B} = \\mathbf{T}\\times\\mathbf{N} = (\\frac{4}{5}\\sin t, -\\frac{4}{5}\\cos t, \\frac{3}{5})$.',
          'Tính $\\tau = \\frac{b}{a^2+b^2} = \\frac{4}{9+16} = \\frac{4}{25}$ (kiểm tra bằng công thức tích hỗn tạp cho cùng kết quả!).',
        ],
      },
      exerciseTags: { 11: 'Độ dài cung', 12: 'Tham số độ dài cung', 13: 'Độ cong parabola', 14: 'Khung Frenet', 15: 'Mặt phẳng mật tiếp', 16: 'Đường cong phẳng', 17: 'Bất biến $\\kappa$', 18: 'Cubic xoắn' },
    },

    '2.4': {
      id: '2.4',
      chapter: 2,
      title: 'Vận tốc, gia tốc và chuyển động trong không gian',
      shortTitle: 'Vận tốc & Gia tốc',
      summary: 'Đặt biến $t$ là thời gian: mọi công thức hình học ở Bài 2.3 hóa thành các định luật cơ học sống động — phân tích gia tốc thành thành phần tiếp tuyến $a_T$ (đổi tốc độ) và pháp tuyến $a_N$ (đổi hướng), vật ném xiên và định luật Kepler thứ hai.',
      objectives: [
        'Tính $\\mathbf{v}(t), |\\mathbf{v}(t)|, \\mathbf{a}(t)$ và tích phân ngược khi biết $\\mathbf{a}(t)$ cùng điều kiện đầu.',
        'Phân tích gia tốc $\\mathbf{a} = a_T\\mathbf{T} + a_N\\mathbf{N}$ và tính nhanh bằng tích vô hướng/có hướng.',
        'Giải bài toán ném xiên, công suất tức thời $P = \\mathbf{F}\\cdot\\mathbf{v}$ và chứng minh bảo toàn mô men góc.',
      ],
      prerequisites: [
        { id: '2.2', reason: 'Đạo hàm và tích phân véc tơ gắn liền với quan hệ $\\mathbf{r} \\leftrightarrow \\mathbf{v} \\leftrightarrow \\mathbf{a}$.' },
        { id: '2.3', reason: 'Dùng độ cong $\\kappa$ và khung $(\\mathbf{T}, \\mathbf{N})$ trong phân tích gia tốc.' },
      ],
      leadsTo: [
        { id: '6.2', reason: 'Định luật II Newton $\\mathbf{F} = m\\mathbf{r}\'\'(t)$ dẫn trực tiếp đến phương trình vi phân cấp hai cho lò xo và con lắc.' },
      ],
      sections: [
        {
          type: 'formula',
          title: 'Phân tích gia tốc tiếp tuyến & pháp tuyến',
          latex: '\\mathbf{a} = a_T\\mathbf{T} + a_N\\mathbf{N}, \\qquad a_T = v\' = \\frac{\\mathbf{r}\'\\cdot\\mathbf{r}\'\'}{|\\mathbf{r}\'|}, \\qquad a_N = \\kappa v^2 = \\frac{|\\mathbf{r}\'\\times\\mathbf{r}\'\'|}{|\\mathbf{r}\'|}',
          note: 'Nhanh nhất để kiểm tra: $a_T^2 + a_N^2 = |\\mathbf{a}|^2$. Nếu tốc độ không đổi ($v = \\text{const}$) thì $a_T = 0$ và $\\mathbf{a} \\perp \\mathbf{v}$!',
        },
        {
          type: 'theorem',
          title: 'Lực hướng tâm & Bảo toàn mô men góc (Định luật II Kepler)',
          body: 'Với mô men góc $\\mathbf{L} = \\mathbf{r}\\times(m\\mathbf{v})$, ta có $\\mathbf{L}\' = \\mathbf{r}\\times\\mathbf{F}$. Khi lực luôn hướng tâm ($\\mathbf{F} \\parallel \\mathbf{r}$), $\\mathbf{L}\' = \\mathbf{0} \\implies \\mathbf{L} = \\text{const}$.\n- Quỹ đạo nằm trong mặt phẳng vuông góc với $\\mathbf{L}$.\n- Tốc độ quét diện tích không đổi: $\\dfrac{dA}{dt} = \\dfrac{|\\mathbf{r}\\times\\mathbf{v}|}{2} = \\dfrac{|\\mathbf{L}|}{2m}$.',
        },
      ],
      pitfalls: [
        'Nhầm $a_T = |\\mathbf{a}|$ (sai! $|\\mathbf{a}|$ là độ lớn véc tơ gia tốc, còn $a_T = \\frac{d}{dt}|\\mathbf{v}|$ là tốc độ thay đổi độ lớn vận tốc và có thể âm).',
        'Trong bài toán ném xiên từ độ cao $h > 0$, phương trình $y(t) = 0$ phải chọn nghiệm $t > 0$ (không dùng công thức $T = \\frac{2v_0\\sin\\alpha}{g}$ vốn chỉ đúng khi $h=0$).',
      ],
      workedExample: {
        title: 'Tính nhanh $a_T$ và $a_N$ mà không cần tìm khung Frenet',
        problem: 'Cho $\\mathbf{r}(t) = \\langle t, t^2, t^3 \\rangle$. Tính $a_T$ và $a_N$ tại $t = 1$.',
        steps: [
          '$\\mathbf{v}(t) = (1, 2t, 3t^2) \\implies \\mathbf{v}(1) = (1, 2, 3),\\; |\\mathbf{v}(1)| = \\sqrt{14}$.',
          '$\\mathbf{a}(t) = (0, 2, 6t) \\implies \\mathbf{a}(1) = (0, 2, 6),\\; |\\mathbf{a}(1)|^2 = 40$.',
          '$a_T(1) = \\frac{\\mathbf{v}(1)\\cdot\\mathbf{a}(1)}{|\\mathbf{v}(1)|} = \\frac{0+4+18}{\\sqrt{14}} = \\frac{22}{\\sqrt{14}}$.',
          '$a_N(1) = \\sqrt{|\\mathbf{a}|^2 - a_T^2} = \\sqrt{40 - \\frac{484}{14}} = \\sqrt{\\frac{76}{14}} = \\sqrt{\\frac{38}{7}}$.',
        ],
      },
      exerciseTags: { 19: 'Thành phần $a_T, a_N$', 20: 'Tìm $\\mathbf{r}$ từ $\\mathbf{a}$', 21: 'Tốc độ nhỏ nhất', 22: 'Công suất', 23: 'Ném xiên', 24: 'Tốc độ không đổi', 25: 'PT $\\mathbf{r}\'=\\mathbf{b}\\times\\mathbf{r}$', 26: 'Kepler II' },
    },

    '3.1': {
      id: '3.1',
      chapter: 3,
      title: 'Hàm nhiều biến, đường mức, giới hạn và liên tục',
      shortTitle: 'Hàm nhiều biến & Giới hạn',
      summary: 'Chuyển từ đồ thị phẳng sang mặt cong $z = f(x,y)$ trong không gian. Điểm khác biệt lớn nhất so với Giải tích 1: tại $(a,b)$ có **vô số đường đi** tiến tới nó, nên không thể dùng L\'Hôpital một cách máy móc!',
      objectives: [
        'Xác định miền xác định (căn, logarit, mẫu số), vẽ đường mức $f(x,y)=k$ và đọc hình dạng đồ thị.',
        'Chứng minh giới hạn **không tồn tại** bằng hai đường đi cho hai kết quả khác nhau.',
        'Chứng minh giới hạn **tồn tại** bằng định lý kẹp hoặc tọa độ cực $x=r\\cos\\theta, y=r\\sin\\theta$.',
      ],
      prerequisites: [
        { id: '1.4', reason: 'Đường mức $f(x,y)=k$ chính là hình chiếu của vết ngang $z=k$ trên mặt cong.' },
      ],
      leadsTo: [
        { id: '3.2', reason: 'Định nghĩa đạo hàm riêng, khả vi và kiểm tra liên tục của $f_x, f_y$ đều dựa trên giới hạn 2 biến.' },
        { id: '4.1', reason: 'Miền xác định và đường biên phẳng chính là miền lấy tích phân hai lớp $D$.' },
      ],
      sections: [
        {
          type: 'definition',
          title: 'Đường mức & Chiến lược xét giới hạn $\\lim_{(x,y)\\to(0,0)} f(x,y)$',
          body: '- **Đường mức $k$**: tập $\\{(x,y)\\in D : f(x,y) = k\\}$ (giống đường đồng mức trên bản đồ địa hình).\n- **Để BÁC BỎ giới hạn**: chọn các họ đường $y = mx$, $y = kx^2$, $x = ky^2$... Nếu hai đường cho hai giá trị giới hạn khác nhau $\\implies$ **không tồn tại**.\n- **Để CHỨNG MINH giới hạn $= L$**: đánh giá $|f(x,y) - L| \\le g(r)$ với $r = \\sqrt{x^2+y^2}$ (hàm $g(r)$ **độc lập với $\\theta$**!) và $g(r) \\to 0$ khi $r \\to 0^+$.',
        },
        {
          type: 'formula',
          title: 'Các bất đẳng thức kẹp hay dùng nhất',
          latex: '|x| \\le \\sqrt{x^2+y^2} = r, \\qquad |y| \\le r, \\qquad 2|xy| \\le x^2+y^2 = r^2, \\qquad \\left|\\frac{x^2}{x^2+y^2}\\right| \\le 1',
          note: 'Ví dụ dùng tọa độ cực: nếu $|f(r\\cos\\theta, r\\sin\\theta) - L| \\le C\\,r^p$ với $p > 0$ và hằng số $C$ không phụ thuộc $\\theta$, thì chắc chắn giới hạn bằng $L$.',
        },
      ],
      pitfalls: [
        'Kết luận giới hạn tồn tại chỉ vì **mọi đường thẳng** $y=mx$ đều cho cùng một giá trị $0$ (phản ví dụ kinh điển: $\\frac{x^2y}{x^4+y^2}$ cho $0$ theo mọi đường thẳng nhưng cho $\\frac{1}{2}$ theo $y=x^2$!).',
        'Trong tọa độ cực, thấy biểu thức phụ thuộc $\\theta$ nhân với $r$ thì **không sao** nếu hệ số $\\theta$ bị chặn (như $|\\cos\\theta|\\le 1$), nhưng nếu nó không bị chặn (như $\\frac{\\cos\\theta}{\\sin\\theta}$) thì đánh giá sai.',
      ],
      workedExample: {
        title: 'Phân biệt tồn tại và không tồn tại bằng bậc tử – mẫu',
        problem: 'So sánh hai giới hạn tại $(0,0)$: (a) $\\dfrac{x^2y}{x^4+y^2}$ và (b) $\\dfrac{3x^2y}{x^2+y^2}$.',
        steps: [
          '(a) Theo $y = mx$: $\\frac{mx^3}{x^4+m^2x^2} = \\frac{mx}{x^2+m^2} \\to 0$. Nhưng theo $y = x^2$: $\\frac{x^4}{x^4+x^4} = \\frac{1}{2} \\neq 0 \\implies$ **không tồn tại**.',
          '(b) Chuyển cực: $\\left|\\frac{3r^3\\cos^2\\theta\\sin\\theta}{r^2}\\right| = 3r|\\cos^2\\theta\\sin\\theta| \\le 3r \\to 0 \\implies$ giới hạn **bằng $0$**.',
        ],
      },
      exerciseTags: { 1: 'Miền xác định', 2: 'Đường mức', 3: 'Bác bỏ giới hạn', 4: 'Chứng minh kẹp', 5: 'Mở rộng liên tục', 6: 'Miền liên tục' },
    },

    '3.2': {
      id: '3.2',
      chapter: 3,
      title: 'Đạo hàm riêng, khả vi, mặt phẳng tiếp xúc và xấp xỉ tuyến tính',
      shortTitle: 'Đạo hàm riêng & Khả vi',
      summary: 'Giữ cố định các biến khác, ta lấy đạo hàm theo từng biến một. Nhưng cẩn thận: ở nhiều biến, “có đạo hàm riêng” **chưa đủ** để hàm khả vi hay thậm chí liên tục! Điều kiện vàng là $f_x, f_y$ **liên tục** (hàm $C^1$).',
      objectives: [
        'Tính đạo hàm riêng cấp 1, cấp 2 và kiểm tra điều kiện áp dụng định lý Clairaut ($f_{xy}=f_{yx}$).',
        'Kiểm tra tính khả vi bằng định nghĩa phần dư và hiểu rõ sơ đồ quan hệ: $C^1 \\implies$ Khả vi $\\implies$ Liên tục & có ĐHR.',
        'Lập phương trình mặt phẳng tiếp xúc, xấp xỉ tuyến tính $L(x,y)$ và ước lượng sai số bằng vi phân toàn phần $dz$.',
      ],
      prerequisites: [
        { id: '3.1', reason: 'Kiểm tra khả vi và tính liên tục của đạo hàm riêng dựa vào giới hạn 2 biến.' },
        { id: '1.3', reason: 'Mặt phẳng tiếp xúc được xây dựng từ phương trình mặt phẳng với pháp tuyến $(-f_x, -f_y, 1)$.' },
      ],
      leadsTo: [
        { id: '3.3', reason: 'Quy tắc dây chuyền, hàm ẩn và gradient đều đòi hỏi tính khả vi của hàm.' },
        { id: '3.4', reason: 'Tiêu chuẩn đạo hàm cấp hai $D = f_{xx}f_{yy} - f_{xy}^2$ dùng định lý Clairaut.' },
        { id: '4.4', reason: 'Công thức diện tích mặt $dS = \\sqrt{1 + f_x^2 + f_y^2}\\,dA$ xuất phát từ xấp xỉ bằng mảnh mặt phẳng tiếp xúc.' },
        { id: '5.2', reason: 'Định lý Clairaut là chìa khóa chứng minh $\\operatorname{curl}(\\nabla f)=\\mathbf{0}$ và $\\operatorname{div}(\\operatorname{curl}\\mathbf{F})=0$.' },
        { id: '6.3', reason: 'Xấp xỉ tuyến tính mở rộng lên bậc cao chính là khai triển chuỗi Taylor ở Chương 6.3.' },
      ],
      sections: [
        {
          type: 'theorem',
          title: 'Định lý Clairaut & Sơ đồ suy ra tính khả vi',
          body: '- **Clairaut**: Nếu $f_{xy}$ và $f_{yx}$ đều **liên tục** trên một đĩa mở chứa $(a,b)$ thì $f_{xy}(a,b) = f_{yx}(a,b)$.\n- **Khả vi**: $f$ khả vi tại $(a,b)$ nếu $\\Delta z = f_x\\Delta x + f_y\\Delta y + \\varepsilon_1\\Delta x + \\varepsilon_2\\Delta y$ với $\\varepsilon_1, \\varepsilon_2 \\to 0$ khi $(\\Delta x, \\Delta y) \\to (0,0)$, hay tương đương:\n$$\\lim_{(h,k)\\to(0,0)} \\frac{f(a+h,b+k)-f(a,b)-f_x(a,b)h-f_y(a,b)k}{\\sqrt{h^2+k^2}} = 0$$\n- **Chuỗi kéo theo**: $f_x, f_y$ liên tục ($C^1$) $\\implies$ $f$ khả vi $\\implies$ $f$ liên tục VÀ tồn tại $f_x, f_y$. (Chiều ngược lại ĐỀU sai!)',
        },
        {
          type: 'formula',
          title: 'Mặt phẳng tiếp xúc, Tuyến tính hóa & Vi phân toàn phần',
          latex: 'z - z_0 = f_x(a,b)(x-a) + f_y(a,b)(y-b), \\qquad dz = f_x\\,dx + f_y\\,dy',
          note: 'Ước lượng sai số đo bậc nhất: $|\\Delta z| \\approx |dz| \\le |f_x|\\,|\\Delta x| + |f_y|\\,|\\Delta y|$.',
        },
      ],
      pitfalls: [
        'Tưởng rằng “có đủ $f_x(0,0), f_y(0,0)$ thì hàm khả vi (hoặc liên tục)” — **SAI**! Phản ví dụ: $f(x,y) = \\frac{xy}{x^2+y^2}$ (với $f(0,0)=0$) có $f_x(0,0)=f_y(0,0)=0$ nhưng không liên tục.',
        'Dùng quy tắc đạo hàm thông thường tại điểm phân nhánh $(0,0)$ thay vì quay về định nghĩa $f_x(0,0) = \\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h}$.',
      ],
      workedExample: {
        title: 'Ước lượng sai số thể tích hình trụ bằng vi phân',
        problem: 'Bán kính $r=10$ cm ($|\\Delta r|\\le 0.1$), chiều cao $h=20$ cm ($|\\Delta h|\\le 0.2$). Ước lượng sai số tuyệt đối cực đại của $V = \\pi r^2 h$.',
        steps: [
          'Tính đạo hàm riêng: $V_r = 2\\pi rh = 400\\pi$, $V_h = \\pi r^2 = 100\\pi$.',
          'Vi phân: $|\\Delta V| \\le |V_r|\\,|\\Delta r| + |V_h|\\,|\\Delta h| = 400\\pi(0.1) + 100\\pi(0.2) = 60\\pi \\approx 188.5\\text{ cm}^3$.',
          'Sai số tương đối: $\\frac{|\\Delta V|}{V} \\le \\frac{60\\pi}{2000\\pi} = 3\\%$.',
        ],
      },
      exerciseTags: { 7: 'ĐHR cấp 1', 8: 'Laplace', 9: 'Phản ví dụ Clairaut', 10: 'Không khả vi', 11: 'Khả vi nhưng ĐHR gián đoạn', 12: 'Tiếp diện', 13: 'Sai số vi phân' },
    },

    '3.3': {
      id: '3.3',
      chapter: 3,
      title: 'Đạo hàm hàm hợp, hàm ẩn, đạo hàm theo hướng và Gradient',
      shortTitle: 'Hàm hợp, Ẩn & Gradient',
      summary: 'Đây là đỉnh cao hình học của vi phân nhiều biến: véc tơ **Gradient** $\\nabla f$ luôn chỉ theo hướng tăng nhanh nhất và luôn **vuông góc** với đường mức / mặt mức!',
      objectives: [
        'Vẽ sơ đồ cây để viết đúng quy tắc dây chuyền cho hàm hợp 1 biến và nhiều biến.',
        'Tính đạo hàm hàm ẩn $y\' = -F_x/F_y$ và $z_x = -F_x/F_z,\\; z_y = -F_y/F_z$.',
        'Tính đạo hàm theo hướng đơn vị $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$, tìm hướng tăng/giảm nhanh nhất và tiếp diện mặt mức.',
      ],
      prerequisites: [
        { id: '3.2', reason: 'Quy tắc dây chuyền và công thức $D_{\\mathbf{u}}f = \\nabla f\\cdot\\mathbf{u}$ đòi hỏi hàm khả vi.' },
        { id: '2.2', reason: 'Khi đi dọc đường cong $\\mathbf{r}(t)$, tốc độ thay đổi là $\\nabla f(\\mathbf{r}(t))\\cdot\\mathbf{r}\'(t)$.' },
        { id: '1.2', reason: 'Tính $D_{\\mathbf{u}}f = |\\nabla f||\\mathbf{u}|\\cos\\theta$ dùng tích vô hướng.' },
      ],
      leadsTo: [
        { id: '3.4', reason: 'Điều kiện nhân tử Lagrange $\\nabla f = \\lambda\\nabla g$ xuất phát từ tính trực giao của $\\nabla g$ với đường ràng buộc.' },
        { id: '5.1', reason: 'Trường bảo toàn là trường gradient $\\mathbf{F} = \\nabla f$; định lý cơ bản tích phân đường là $\\int_C \\nabla f\\cdot d\\mathbf{r} = f(B) - f(A)$.' },
        { id: '5.2', reason: 'Toán tử nabla $\\nabla = (\\partial_x, \\partial_y, \\partial_z)$ sinh ra cả Gradient, Curl và Div.' },
      ],
      simulator: 'gradient',
      sections: [
        {
          type: 'formula',
          title: 'Quy tắc dây chuyền & Đạo hàm hàm ẩn',
          latex: '\\frac{\\partial z}{\\partial s} = \\frac{\\partial z}{\\partial x}\\frac{\\partial x}{\\partial s} + \\frac{\\partial z}{\\partial y}\\frac{\\partial y}{\\partial s}, \\qquad \\frac{dy}{dx} = -\\frac{F_x}{F_y}, \\qquad \\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}',
          note: 'Điều kiện để $F(x,y,z)=0$ xác định cục bộ hàm ẩn $z=z(x,y)$ quanh điểm $(a,b,c)$ là $F(a,b,c)=0$, $F$ thuộc lớp $C^1$ và $F_z(a,b,c) \\neq 0$.',
        },
        {
          type: 'theorem',
          title: 'Ba tính chất vàng của véc tơ Gradient $\\nabla f = (f_x, f_y, f_z)$',
          body: '1. **Đạo hàm theo hướng đơn vị** ($|\\mathbf{u}| = 1$): $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u} = |\\nabla f|\\cos\\theta$.\n2. **Cực trị tốc độ thay đổi**: Tăng nhanh nhất theo hướng $\\mathbf{u} = +\\frac{\\nabla f}{|\\nabla f|}$ (giá trị $+|\\nabla f|$); giảm nhanh nhất theo $-\\frac{\\nabla f}{|\\nabla f|}$ (giá trị $-|\\nabla f|$); không đổi ($D_{\\mathbf{u}}f=0$) khi $\\mathbf{u}\\perp\\nabla f$.\n3. **Vuông góc mặt mức**: Với mặt mức $F(x,y,z) = k$, $\\nabla F(x_0,y_0,z_0)$ chính là VTPT của mặt phẳng tiếp xúc.',
        },
      ],
      pitfalls: [
        'Quên **chuẩn hóa** véc tơ hướng $\\mathbf{v}$ thành $\\mathbf{u} = \\mathbf{v}/|\\mathbf{v}|$ trước khi tính $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$.',
        'Quên **dấu trừ** trong công thức hàm ẩn $z_x = -F_x/F_z$.',
        'Khi tính đạo hàm cấp hai của hàm hợp $\\frac{\\partial^2 z}{\\partial s\\partial t}$, quên rằng $f_x, f_y$ vẫn phụ thuộc cả $s, t$ nên phải áp dụng lại quy tắc dây chuyền!',
      ],
      workedExample: {
        title: 'Mặt phẳng tiếp xúc mặt mức bằng Gradient',
        problem: 'Tìm mặt phẳng tiếp xúc mặt $x^2 + 2y^2 + z^2 = 7$ tại điểm $P(2, 1, 1)$.',
        steps: [
          'Đặt $F(x,y,z) = x^2 + 2y^2 + z^2$. Điểm $P$ thỏa $F(2,1,1) = 4+2+1 = 7$.',
          'Tính gradient: $\\nabla F = (2x, 4y, 2z) \\implies \\nabla F(2,1,1) = (4, 4, 2)$ (hoặc lấy pháp tuyến gọn $(2,2,1)$).',
          'Mặt phẳng tiếp xúc: $2(x-2) + 2(y-1) + 1(z-1) = 0 \\iff 2x + 2y + z = 7$.',
        ],
      },
      exerciseTags: { 14: 'Dây chuyền $t$', 15: 'Hàm hợp cấp 2', 16: 'Hàm ẩn', 17: 'Tốc độ hướng', 18: 'Tiếp diện mặt mức', 19: 'Khôi phục $\\nabla f$', 20: 'Gradient descent' },
    },

    '3.4': {
      id: '3.4',
      chapter: 3,
      title: 'Cực trị địa phương, cực trị tuyệt đối và nhân tử Lagrange',
      shortTitle: 'Cực trị & Lagrange',
      summary: 'Mọi bài toán tối ưu nhiều biến quy về 3 mô hình rõ ràng: không ràng buộc (dùng định thức Hessian $D$), trên miền đóng bị chặn (xét trong miền + trên biên), và có ràng buộc phương trình (nhân tử Lagrange).',
      objectives: [
        'Tìm điểm tới hạn và phân loại cực đại, cực tiểu, điểm yên ngựa bằng tiêu chuẩn đạo hàm cấp hai $D$.',
        'Tìm giá trị lớn nhất và nhỏ nhất tuyệt đối trên hình chữ nhật, tam giác, đĩa tròn đóng.',
        'Giải bài toán tối ưu với 1 và 2 ràng buộc bằng nhân tử Lagrange và kiểm tra điểm suy biến $\\nabla g = \\mathbf{0}$.',
      ],
      prerequisites: [
        { id: '3.2', reason: 'Dùng đạo hàm riêng cấp 1 và cấp 2 ($f_{xx}, f_{yy}, f_{xy}$).' },
        { id: '3.3', reason: 'Ý nghĩa hình học của $\\nabla f = \\lambda\\nabla g$ dựa vào việc hai đường mức tiếp xúc nhau.' },
      ],
      leadsTo: [
        { id: '4.1', reason: 'Thường cần tìm GTLN/GTNN của hàm trên miền để ước lượng tích phân nhiều lớp.' },
      ],
      sections: [
        {
          type: 'table',
          title: 'Tiêu chuẩn đạo hàm cấp hai: $D = f_{xx}(a,b)f_{yy}(a,b) - [f_{xy}(a,b)]^2$',
          headers: ['Điều kiện tại điểm tới hạn $(a,b)$', 'Kết luận'],
          rows: [
            ['$D > 0$ và $f_{xx}(a,b) > 0$', '**Cực tiểu địa phương** (đồ thị lõm lên như bát)'],
            ['$D > 0$ và $f_{xx}(a,b) < 0$', '**Cực đại địa phương** (đồ thị úp xuống)'],
            ['$D < 0$', '**Điểm yên ngựa** (không phải cực trị)'],
            ['$D = 0$', '**Không kết luận được** — phải xét dấu $\\Delta f$ trực tiếp quanh $(a,b)$!'],
          ],
        },
        {
          type: 'formula',
          title: 'Hệ nhân tử Lagrange (1 ràng buộc & 2 ràng buộc)',
          latex: '\\begin{cases}\\nabla f = \\lambda\\nabla g\\\\ g(x,y,z) = k\\end{cases} \\qquad \\text{hoặc} \\qquad \\begin{cases}\\nabla f = \\lambda\\nabla g + \\mu\\nabla h\\\\ g = k_1,\\; h = k_2\\end{cases}',
          note: 'Trên miền đóng bị chặn $D$: **Bước 1** tìm điểm tới hạn nằm hẳn *bên trong* $D$. **Bước 2** tìm ứng viên trên *biên* $\\partial D$ (gồm cả các đỉnh/góc!). **Bước 3** tính $f$ tại tất cả ứng viên và chọn max/min.',
        },
      ],
      pitfalls: [
        'Quên kiểm tra **đỉnh góc** khi tìm cực trị tuyệt đối trên hình chữ nhật hoặc tam giác.',
        'Khi giải hệ Lagrange $\\lambda x = 2x$, vội chia hai vế cho $x$ làm mất nghiệm $x = 0$! Luôn đưa về dạng tích $x(\\lambda - 2) = 0$.',
        'Quên kiểm tra điểm **suy biến của ràng buộc** nơi $\\nabla g = \\mathbf{0}$ (xem Bài 27 — cực tiểu nằm ngay tại điểm $\\nabla g = \\mathbf{0}$ nên hệ Lagrange bỏ sót!).',
      ],
      workedExample: {
        title: 'Lagrange trên ellipse',
        problem: 'Tìm GTLN, GTNN của $f(x,y) = xy$ trên ellipse $x^2 + 4y^2 = 4$.',
        steps: [
          'Hệ Lagrange: $y = 2\\lambda x$, $x = 8\\lambda y$, $x^2 + 4y^2 = 4$. (Kiểm tra $\\nabla g = (2x, 8y) \\neq \\mathbf{0}$ trên ellipse.)',
          'Nhân chéo: $x^2 = 4y^2$. Thế vào ràng buộc: $8y^2 = 4 \\implies y = \\pm \\frac{1}{\\sqrt{2}},\\; x = \\pm \\sqrt{2}$.',
          'So sánh $f = xy$: GTLN là $1$ tại $(\\sqrt{2}, \\frac{1}{\\sqrt{2}}), (-\\sqrt{2}, -\\frac{1}{\\sqrt{2}})$; GTNN là $-1$ tại $(\\sqrt{2}, -\\frac{1}{\\sqrt{2}}), (-\\sqrt{2}, \\frac{1}{\\sqrt{2}})$.',
        ],
      },
      exerciseTags: { 21: 'Điểm tới hạn', 22: 'Trường hợp $D=0$', 23: 'Hình chữ nhật', 24: 'Đĩa tròn', 25: 'Lagrange 1 rb', 26: 'Lagrange 2 rb', 27: 'Điểm suy biến', 28: 'Bình phương tối thiểu' },
    },
  },
};
