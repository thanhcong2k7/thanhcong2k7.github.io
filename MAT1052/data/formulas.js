// Master Formula & Theorem Cheat Sheet for Giải tích 2 (VNU-UET)
window.GT2_FORMULAS = {
  unification: [
    {
      name: 'Cơ bản Giải tích 1',
      domain: 'Đoạn $[a, b]$',
      boundary: 'Hai điểm đầu mút $\\{a, b\\}$',
      formula: '$\\int_a^b f\'(x)\\,dx = f(b) - f(a)$',
      lesson: '5.1',
    },
    {
      name: 'Cơ bản Tích phân đường',
      domain: 'Đường cong $C$',
      boundary: 'Điểm đầu $A$, cuối $B$',
      formula: '$\\int_C \\nabla f\\cdot d\\mathbf{r} = f(B) - f(A)$',
      lesson: '5.1',
    },
    {
      name: 'Định lý Green (2D)',
      domain: 'Miền phẳng $D$',
      boundary: 'Đường kín $C = \\partial D$ (trái)',
      formula: '$\\iint_D \\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA = \\oint_C P\\,dx + Q\\,dy$',
      lesson: '5.1',
    },
    {
      name: 'Định lý Stokes (3D)',
      domain: 'Mặt cong $S$',
      boundary: 'Đường kín $C = \\partial S$ (bàn tay phải)',
      formula: '$\\iint_S (\\operatorname{curl}\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$',
      lesson: '5.4',
    },
    {
      name: 'Định lý Gauss–Ostrogradsky',
      domain: 'Khối 3D $E$',
      boundary: 'Mặt kín $S = \\partial E$ (hướng ngoài)',
      formula: '$\\iiint_E (\\operatorname{div}\\mathbf{F})\\,dV = \\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$',
      lesson: '5.4',
    },
  ],
  cards: [
    { chapter: 1, lesson: '1.1', title: 'Mặt cầu chuẩn', latex: '(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2', desc: 'Thiết diện với mặt phẳng cách tâm $d<R$: bán kính $r = \\sqrt{R^2-d^2}$.' },
    { chapter: 1, lesson: '1.2', title: 'Hình chiếu véc tơ $\\mathbf{b}$ lên $\\mathbf{a}$', latex: '\\operatorname{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}|^2}\\mathbf{a}, \\qquad \\operatorname{comp}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}|}', desc: 'Thành phần vuông góc: $\\mathbf{b} - \\operatorname{proj}_{\\mathbf{a}}\\mathbf{b}$.' },
    { chapter: 1, lesson: '1.2', title: 'Tích có hướng & Hỗn tạp', latex: 'S_{\\triangle} = \\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|, \\qquad V_{\\text{tứ diện}} = \\frac{1}{6}|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|', desc: 'Đồng phẳng $\\iff \\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})=0$.' },
    { chapter: 1, lesson: '1.3', title: '3 Công thức khoảng cách', latex: '\\begin{aligned} d(P,\\alpha) &= \\frac{|Ax+By+Cz+D|}{\\sqrt{A^2+B^2+C^2}} \\\\ d(P,L) &= \\frac{|\\overrightarrow{P_0P}\\times\\mathbf{v}|}{|\\mathbf{v}|}, \\qquad d(L_1,L_2) = \\frac{|\\overrightarrow{P_1P_2}\\cdot(\\mathbf{v}_1\\times\\mathbf{v}_2)|}{|\\mathbf{v}_1\\times\\mathbf{v}_2|} \\end{aligned}', desc: 'Góc đường–mặt dùng $\\sin\\theta$; góc mặt–mặt dùng $\\cos\\theta$.' },
    { chapter: 1, lesson: '1.4', title: '6 mặt bậc hai chuẩn', latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\pm\\frac{z^2}{c^2}=1,\\; \\frac{z}{c}=\\frac{x^2}{a^2}\\pm\\frac{y^2}{b^2},\\; \\frac{z^2}{c^2}=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}', desc: 'Ellipsoid, Hyperboloid 1/2 tầng, Paraboloid elliptic/hyperbolic, Mặt nón.' },

    { chapter: 2, lesson: '2.2', title: 'Đạo hàm độ dài không đổi', latex: '|\\mathbf{r}(t)| = c \\implies \\mathbf{r}(t)\\cdot\\mathbf{r}\'(t) = 0', desc: 'Đường trên mặt cầu có tiếp tuyến vuông góc với bán kính.' },
    { chapter: 2, lesson: '2.3', title: 'Độ dài cung & Độ cong', latex: 'L = \\int_a^b |\\mathbf{r}\'(t)|\\,dt, \\qquad \\kappa = \\frac{|\\mathbf{T}\'|}{|\\mathbf{r}\'|} = \\frac{|\\mathbf{r}\'\\times\\mathbf{r}\'\'|}{|\\mathbf{r}\'|^3}', desc: 'Với $y=f(x)$: $\\kappa = |f\'\'|/(1+f\'^2)^{3/2}$. Bán kính mật tiếp $R=1/\\kappa$.' },
    { chapter: 2, lesson: '2.3', title: 'Độ xoắn & Khung Frenet', latex: '\\tau = \\frac{(\\mathbf{r}\'\\times\\mathbf{r}\'\')\\cdot\\mathbf{r}\'\'\'}{|\\mathbf{r}\'\\times\\mathbf{r}\'\'|^2}, \\qquad \\mathbf{B} = \\mathbf{T}\\times\\mathbf{N}', desc: 'Mặt pháp tuyến: VTPT $\\mathbf{T}$. Mặt mật tiếp: VTPT $\\mathbf{B}$.' },
    { chapter: 2, lesson: '2.4', title: 'Gia tốc tiếp tuyến & pháp tuyến', latex: 'a_T = \\frac{\\mathbf{r}\'\\cdot\\mathbf{r}\'\'}{|\\mathbf{r}\'|}, \\qquad a_N = \\kappa v^2 = \\frac{|\\mathbf{r}\'\\times\\mathbf{r}\'\'|}{|\\mathbf{r}\'|}', desc: 'Kiểm tra nhanh: $a_T^2 + a_N^2 = |\\mathbf{a}|^2$.' },

    { chapter: 3, lesson: '3.2', title: 'Mặt phẳng tiếp xúc & Vi phân', latex: 'z - z_0 = f_x(x-a)+f_y(y-b), \\qquad dz = f_x\\,dx + f_y\\,dy', desc: 'Hàm $C^1 \\implies$ Khả vi $\\implies$ Liên tục & có ĐHR.' },
    { chapter: 3, lesson: '3.3', title: 'Hàm ẩn & Đạo hàm theo hướng', latex: 'z_x = -\\frac{F_x}{F_z}, \\qquad D_{\\mathbf{u}} f = \\nabla f\\cdot\\mathbf{u} \\;(|\\mathbf{u}|=1)', desc: 'Tăng nhanh nhất theo $+\\nabla f$ với tốc độ $|\\nabla f|$; vuông góc mặt mức.' },
    { chapter: 3, lesson: '3.4', title: 'Tiêu chuẩn cấp 2 & Lagrange', latex: 'D = f_{xx}f_{yy}-f_{xy}^2, \\qquad \\nabla f = \\lambda\\nabla g', desc: '$D>0, f_{xx}>0$: CT; $D>0, f_{xx}<0$: CĐ; $D<0$: yên ngựa.' },

    { chapter: 4, lesson: '4.2', title: 'Tọa độ cực', latex: 'x=r\\cos\\theta,\\; y=r\\sin\\theta, \\qquad dA = r\\,dr\\,d\\theta', desc: 'Đừng quên nhân $r$! Đường tròn $r=2a\\cos\\theta$ có $\\theta\\in[-\\pi/2,\\pi/2]$.' },
    { chapter: 4, lesson: '4.3', title: 'Trọng tâm & Mô men quán tính', latex: '\\bar{x}=\\frac{1}{m}\\iint_D x\\rho\\,dA,\\; I_x=\\iint_D y^2\\rho\\,dA,\\; I_y=\\iint_D x^2\\rho\\,dA', desc: 'Đọc ngược: $I_x$ dùng $y^2$, $I_y$ dùng $x^2$.' },
    { chapter: 4, lesson: '4.4', title: 'Diện tích bề mặt đồ thị', latex: 'A(S) = \\iint_D \\sqrt{1 + f_x^2 + f_y^2}\\,dA', desc: 'Dùng tương tự khi chiếu lên $Oxz$ hoặc $Oyz$.' },
    { chapter: 4, lesson: '4.5', title: 'Tọa độ trụ & cầu (UET)', latex: 'dV_{\\text{trụ}} = r\\,dz\\,dr\\,d\\theta, \\qquad dV_{\\text{cầu}} = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta', desc: '$\\phi$ đo từ $Oz^+$ ($0\\le\\phi\\le\\pi$).' },
    { chapter: 4, lesson: '4.6', title: 'Định thức Jacobi', latex: '\\iint_R f\\,dA = \\iint_S f(T(u,v))\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\,du\\,dv', desc: 'Luôn lấy trị tuyệt đối $|J|$; nghịch đảo $\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|=\\left|\\frac{\\partial(u,v)}{\\partial(x,y)}\\right|^{-1}$.' },

    { chapter: 5, lesson: '5.1', title: 'Tích phân đường & Green', latex: '\\int_C f\\,ds = \\int_a^b f|\\mathbf{r}\'|\\,dt, \\qquad \\oint_C P\\,dx+Q\\,dy = \\iint_D (Q_x-P_y)\\,dA', desc: 'Kiểm tra bảo toàn: $P_y=Q_x$ trên miền **đơn liên**.' },
    { chapter: 5, lesson: '5.2', title: 'Curl, Div & Đồng nhất thức', latex: '\\operatorname{curl}(\\nabla f) = \\mathbf{0}, \\qquad \\operatorname{div}(\\operatorname{curl}\\mathbf{F}) = 0, \\qquad \\nabla^2 f = f_{xx}+f_{yy}+f_{zz}', desc: 'Nếu $\\operatorname{div}\\mathbf{F}\\neq 0$ thì không tồn tại $\\mathbf{G}$ để $\\mathbf{F}=\\operatorname{curl}\\mathbf{G}$.' },
    { chapter: 5, lesson: '5.3', title: 'Tích phân mặt & Thông lượng', latex: '\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iint_D \\mathbf{F}\\cdot(\\mathbf{r}_u\\times\\mathbf{r}_v)\\,dA', desc: 'Mặt đồ thị hướng lên: $d\\mathbf{S}=(-g_x,-g_y,1)\\,dA$.' },
    { chapter: 5, lesson: '5.4', title: 'Stokes & Gauss–Ostrogradsky', latex: '\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\operatorname{curl}\\mathbf{F})\\cdot d\\mathbf{S}, \\qquad \\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_E (\\operatorname{div}\\mathbf{F})\\,dV', desc: 'Nhớ khoét quả cầu quanh điểm kỳ dị!' },

    { chapter: 6, lesson: '6.1', title: 'PT đặc trưng & Wronskian', latex: 'ar^2+br+c=0, \\qquad W = y_1y_2\'-y_2y_1\' \\neq 0', desc: 'Biến đổi tham số: chuẩn hóa hệ số $y\'\'$ bằng $1$ trước.' },
    { chapter: 6, lesson: '6.2', title: 'Dao động lò xo & Mạch RLC', latex: 'mx\'\'+cx\'+kx=F(t) \\iff LQ\'\'+RQ\'+\\frac{1}{C}Q=E(t)', desc: 'Phân loại theo dấu của $\\Delta = c^2 - 4mk$ (hoặc $R^2 - 4L/C$).' },
    { chapter: 6, lesson: '6.3', title: 'Chuỗi lũy thừa & Bessel $J_0$', latex: 'y\'\' = \\sum_{n=0}^{\\infty}(n+2)(n+1)c_{n+2}x^n, \\qquad J_0(x) = \\sum_{n=0}^{\\infty}\\frac{(-1)^n}{(n!)^2}\\left(\\frac{x}{2}\\right)^{2n}', desc: 'Đồng nhất hệ số khi mọi tổng cùng lũy thừa $x^n$.' },
  ],
};
