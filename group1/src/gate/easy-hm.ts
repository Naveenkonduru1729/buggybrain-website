import type { Easy } from './easy';
const r = String.raw;
export const EASY_HM: Record<string, Easy> = {
partials: {
  parts: [
    { h: 'A function of two variables', p: ['The profit of a shop depends on the price and on the amount of advertising. Such a function f(x, y) has a value at each point of a plane. Its graph is a surface, like a landscape with hills and valleys. We want to know its slopes, its highest and its lowest points.'] },
    { h: 'Partial derivatives', p: ['Hold y fixed and change only x. Then f is a normal function of x, and its derivative is the partial derivative f_x. In the same way f_y is made with x fixed. Example: f = x²y + 3y² gives f_x = 2xy and f_y = x² + 6y.', 'Differentiate again: f_xx, f_yy and f_xy. For smooth functions the order does not matter, f_xy = f_yx. Here f_xy = 2x.'] },
    { h: 'Small changes and the chain rule', p: ['Near a point the surface looks like a plane. So Δf ≈ f_x Δx + f_y Δy. If x and y depend on a time t, divide by Δt: df/dt = f_x dx/dt + f_y dy/dt.', 'Example: f = xy², x = 2t, y = t². At t = 1: f_x = y² = 1, f_y = 2xy = 4. So df/dt = 1 × 2 + 4 × 2 = 10. Check: f = 2t⁵, and the derivative 10t⁴ is 10.', 'If F(x, y) = 0 defines a curve, then F_x dx + F_y dy = 0 along it. So dy/dx = -F_x/F_y.'] },
    { h: 'Flat points', p: ['At a maximum or a minimum inside the region the surface is flat in all directions: f_x = 0 and f_y = 0. But the reverse is not true. On a mountain pass the surface is also flat. It goes up in one direction and down in the other. This is a saddle point.'], pic: r`   minimum       maximum        saddle

   \       /       ___        up       up
    \     /      /     \        \     /
     \___/      /       \        \___/ across
                                  / \
   D > 0        D > 0          down   down
   f_xx > 0     f_xx < 0       D < 0` },
    { h: 'The test', p: ['Near a flat point f changes by ½(f_xx h² + 2f_xy hk + f_yy k²) for small steps h and k. Call the bracket q. Then f_xx q = (f_xx h + f_xy k)² + D k², with D = f_xx f_yy - f_xy².', 'If D > 0, q has the same sign in all directions, the sign of f_xx: a minimum for f_xx > 0 and a maximum for f_xx < 0. If D < 0, q has both signs: a saddle. If D = 0, the test does not decide.', 'Example: f = x³ - 3x + y². f_x = 3x² - 3 = 0 gives x = ±1, and f_y = 2y = 0 gives y = 0. D = 6x × 2 - 0 = 12x. At (1, 0) D = 12 and f_xx = 6: minimum. At (-1, 0) D = -12: saddle.'], code: r`def f(x, y): return x**3 - 3*x + y*y
for a in [1, -1]:
    near = [f(a + h, k) - f(a, 0) for h, k in
            [(0.1, 0), (-0.1, 0), (0, 0.1), (0, -0.1)]]
    print(a, [round(v, 3) for v in near])`, lang: 'py', out: '1 [0.031, 0.029, 0.01, 0.01]\n-1 [-0.029, -0.031, 0.01, 0.01]\n' },
    { h: 'With a condition', p: ['Find the largest xy with 2x + y = 12. We may only walk on the line g = 2x + y - 12 = 0. At the best point f does not change along this line. So the gradient of f has no part along the line, and it is parallel to the gradient of g. This gives the equations of Lagrange: f_x = λg_x and f_y = λg_y.', 'Here y = 2λ and x = λ. Insert: 2λ + 2λ = 12, so λ = 3, x = 3, y = 6 and xy = 18.'] },
    { h: 'Euler’s theorem', p: ['A function is homogeneous with the degree n if f(kx, ky) = kⁿf(x, y). Differentiate with respect to k and put k = 1: x f_x + y f_y = n f. Example: f = x³ + xy² has the degree 3, so x f_x + y f_y = 3f without any derivative. A fraction has the degree of the top minus the degree of the bottom.'] },
  ],
  words: [['partial derivative f_x', 'the derivative with the other variable fixed'], ['flat point', 'f_x = 0 and f_y = 0 (also: stationary point)'], ['saddle point', 'up in one direction, down in another'], ['D', 'f_xx f_yy - f_xy²'], ['Lagrange factor λ', 'joins the gradients of f and of the condition'], ['homogeneous', 'f(kx, ky) = kⁿ f(x, y)']],
  ask: [['f = x³y. What is f_x at (2, 1)?', '3x²y = 12.'], ['f_xx = 2, f_yy = 5, f_xy = 3 at a flat point. What is it?', 'D = 10 - 9 = 1 > 0 and f_xx > 0, so a minimum.'], ['x² + y² = 25. What is dy/dx at (3, 4)?', '-2x/(2y) = -3/4.']],
},
multint: {
  parts: [
    { h: 'Adding over an area', p: ['A normal integral adds thin strips under a curve. If a quantity is spread over an area, such as rain on a field, we cut the area into small pieces dA. We multiply each with the value of f there and add. This is the double integral ∬f dA. With f = 1 it gives the area, and with a height f it gives a volume.'] },
    { h: 'Two integrals, one inside the other', p: ['dA = dy dx. First add along one strip: fix x and integrate over y. Then add all strips: integrate over x. The inner limits may depend on the outer variable. The outer limits are always numbers.', 'Example: ∬xy dA over the triangle 0 ≤ y ≤ x ≤ 2. Inner: ∫ from 0 to x of xy dy = x³/2. Outer: ∫ from 0 to 2 of x³/2 dx = 2.'] },
    { h: 'Changing the order', p: ['∫ from 0 to 2 ∫ from y/2 to 1 of e^(x²) dx dy cannot be calculated in this order, because e^(x²) has no simple antiderivative. But the area can also be cut into the other strips.', 'Draw it: x goes from y/2 to 1, so y = 2x is the upper border. Now fix x: y goes from 0 to 2x, and x from 0 to 1. The inner integral is 2x e^(x²). The outer one is e^(x²) from 0 to 1, so e - 1 = 1.718. Never swap dx and dy without reading the limits again.'], pic: r`   y
   2 |         /|
     |       /  |     given:   strips along x
     |     /    |     better:  strips along y,
     |   /      |              from 0 to 2x
     | /________|
   0 +----------+--- x
     0          1`, code: r`from math import exp, e
n = 400; s = 0
for i in range(n):              # x in the middle of a strip
    x = (i + 0.5) / n
    for j in range(n):          # y from 0 to 2x
        s += exp(x * x) * (1 / n) * (2 * x / n)
print(round(s, 4), round(e - 1, 4))`, lang: 'py', out: '1.7183 1.7183\n' },
    { h: 'Polar coordinates', p: ['For circles use the distance r and the angle θ. A small piece between two circles and two rays has the length dr in one direction and r dθ in the other, because a circle with a larger r is longer. So dA = r dr dθ. Forgetting the factor r is the most common mistake.', 'Example: ∬(4 - x² - y²) dA over the circle with the radius 2. This is 2π∫(4 - r²)r dr from 0 to 2 = 2π(8 - 4) = 8π.'] },
    { h: 'A famous result', p: ['I = ∫ from -∞ to ∞ of e^(-x²) dx has no simple antiderivative. But I² is the double integral of e^(-x² - y²) over the whole plane. In polar coordinates it is 2π∫e^(-r²)r dr = 2π × ½ = π. So I = √π. The normal distribution needs this number.'] },
    { h: 'Improper integrals', p: ['If a limit is infinite, integrate up to b and let b → ∞. ∫ from 1 to b of 1/xᵖ dx = (1 - b^(1 - p))/(p - 1). For p > 1 this tends to 1/(p - 1). For p ≤ 1 it grows without limit, also for p = 1, where it is ln b.', 'At 0 it is the other way: ∫ from 0 to 1 of 1/xᵖ dx exists for p < 1 and is 1/(1 - p).', 'If f is infinite between the limits, split the integral there. ∫ of 1/x² from -1 to 1 has no value, although the antiderivative -1/x seems to give -2.'] },
    { h: 'Three dimensions and turned curves', p: ['In cylinder coordinates dV = r dr dθ dz. In sphere coordinates dV = r² sin θ dr dθ dφ, where θ is the angle from the z axis.', 'If the curve y(x) turns round the x axis, each slice is a circle with the area πy². So the volume is π∫y² dx. For y = 1/x from 1 to ∞ it is π, a finite volume for an infinitely long body.', 'Also useful: ∫ from 0 to ∞ of xⁿe^(-ax) dx = n!/a^(n + 1).'] },
  ],
  words: [['double integral', 'adds f over an area'], ['inner limits', 'they may depend on the outer variable'], ['polar coordinates', 'distance r and angle θ'], ['r dr dθ', 'the small area in polar coordinates'], ['improper integral', 'an infinite limit or an infinite function'], ['converges', 'has a finite value']],
  ask: [['What is ∫ from 0 to 1 ∫ from 0 to 2 of 3y² dy dx?', '8.'], ['What is ∬1 dA in polar coordinates for 0 ≤ r ≤ 3 and 0 ≤ θ ≤ π?', 'π × 9/2, half the area of the circle.'], ['Is ∫ from 1 to ∞ of 1/x^1.5 dx finite?', 'Yes, 1/0.5 = 2.']],
},
odefirst: {
  parts: [
    { h: 'An equation whose solution is a function', p: ['Hot tea cools quickly at first and slowly later. The speed is proportional to the difference from the room temperature. This sentence is a differential equation: it contains a function and its derivative. We look for the function itself.', 'The order is the order of the highest derivative. The degree is the power of this highest derivative, after roots and fractions are removed. A first-order equation has one free constant C, and a starting value fixes it.'] },
    { h: 'Separate the variables', p: ['If y′ = f(x)g(y), bring all y to one side and all x to the other, and integrate: ∫dy/g(y) = ∫f(x) dx + C.', 'Example: y′ = 2xy², y(0) = 1. dy/y² = 2x dx gives -1/y = x² + C. From y(0) = 1, C = -1. So y = 1/(1 - x²). The solution exists only up to x = 1, where it becomes infinite.', 'When you divide by g(y), check if g(y) = 0 gives an extra constant solution, here y = 0.'] },
    { h: 'Cooling', p: ['T′ = -k(T - T_room). The difference u = T - T_room satisfies u′ = -ku, so u = u₀e^(-kt). Equal times multiply the difference by equal factors.', 'Example: a cup falls from 85° to 55° in 10 minutes in a room with 25°. The difference halves, from 60 to 30. After 10 more minutes it is 15, so the cup has 40°.'] },
    { h: 'Linear equations', p: ['y′ + P(x)y = Q(x). The left side looks almost like a product rule. Multiply by a function μ such that μy′ + μPy = (μy)′. This needs μ′ = μP, so μ = e^(∫P dx), the integrating factor. Then μy = ∫μQ dx + C.', 'Example: y′ + y/x = 3x, y(1) = 2. ∫dx/x = ln x, so μ = x. (xy)′ = 3x², so xy = x³ + C. C = 1, and y = x² + 1/x. At x = 2 this is 4.5. The program goes there in small steps.'], code: r`x, y, n = 1.0, 2.0, 100000
h = 1 / n
for _ in range(n):
    y += (3 * x - y / x) * h     # y' = 3x - y/x
    x += h
print(round(y, 3))`, lang: 'py', out: '4.5\n' },
    { h: 'Exact equations', p: ['M dx + N dy = 0 is exact if it is the total change of some function F: F_x = M and F_y = N. Because F_xy = F_yx, this requires M_y = N_x. The solution is F(x, y) = C.', 'Example: (2x + y) dx + (x + 2y) dy = 0. M_y = 1 = N_x. Integrate M over x: F = x² + xy + g(y). F_y = x + g′ must be x + 2y, so g = y². The solution is x² + xy + y² = C.'] },
    { h: 'Two substitutions', p: ['If y′ depends only on y/x, put y = vx. Then y′ = v + xv′, and the variables can be separated. Example: y′ = 1 + y/x gives xv′ = 1, v = ln x + C, y = x(ln x + C).', 'Bernoulli: y′ + Py = Qyⁿ. Put v = y^(1 - n), and the equation becomes linear: v′ + (1 - n)Pv = (1 - n)Q.'] },
    { h: 'Which method?', p: ['Test in this order. If the exam gives four answers, putting them into the equation is often faster than solving it.'], pic: r`   y' = f(x) g(y) ?        separate
         | no
   y' + P(x) y = Q(x) ?    factor e^(int P dx)
         | no
   only y/x appears ?      y = v x
         | no
   M_y = N_x ?             exact: find F
         | no
   y^n on the right ?      Bernoulli` },
  ],
  words: [['order', 'the highest derivative in the equation'], ['degree', 'the power of the highest derivative, without roots'], ['separable', 'x and y can be put on different sides'], ['integrating factor', 'makes the left side one derivative'], ['exact', 'M_y = N_x'], ['initial value', 'a known point of the solution']],
  ask: [['y′ = 4y and y(0) = 3. What is y?', '3e^(4x).'], ['What is the integrating factor of y′ + 2xy = x?', 'e^(x²).'], ['Is (3x² + y) dx + (x + 1) dy = 0 exact?', 'Yes. M_y = 1 and N_x = 1.']],
},
odesecond: {
  parts: [
    { h: 'Where second derivatives come from', p: ['A mass on a spring: the force is mass × acceleration, and acceleration is a second derivative. Also an RLC circuit and a bending beam give such equations. In this lesson they are linear and mostly have constant coefficients: ay″ + by′ + cy = R(x).', 'The solution always has two parts. The complementary function y_c solves the equation with 0 on the right and contains two free constants. The particular integral y_p is any one solution with R on the right. Because the equation is linear, y = y_c + y_p solves it.'] },
    { h: 'The equation with 0 on the right', p: ['We need a function whose derivatives look like itself. Try y = e^(mx): (am² + bm + c)e^(mx) = 0. So m must be a root of the characteristic equation am² + bm + c = 0.'], pic: r`   roots            y_c

   m1, m2 real      C1 e^(m1 x) + C2 e^(m2 x)
   m twice          (C1 + C2 x) e^(m x)
   p + jq, p - jq   e^(px) (C1 cos qx + C2 sin qx)` },
    { h: 'Example with initial values', p: ['y″ - y′ - 6y = 0, y(0) = 5, y′(0) = 0. m² - m - 6 = (m - 3)(m + 2). So y = C₁e^(3x) + C₂e^(-2x). The conditions are C₁ + C₂ = 5 and 3C₁ - 2C₂ = 0. So C₁ = 2 and C₂ = 3.', 'The reverse way is also asked. If the roots are known, the equation is m² - (sum)m + (product) = 0.'] },
    { h: 'The forced part', p: ['Write D for the derivative and F(D) for the left side. Since D e^(ax) = a e^(ax), F(D)e^(ax) = F(a)e^(ax). So for R = e^(ax), y_p = e^(ax)/F(a).', 'Example: y″ - y′ - 6y = 12e^(2x). F(2) = 4 - 2 - 6 = -4, so y_p = -3e^(2x).', 'For sin ax and cos ax, D² acts like the number -a². Example: y″ + 3y = 4 sin x gives y_p = 4 sin x/(-1 + 3) = 2 sin x.'] },
    { h: 'Resonance', p: ['If F(a) = 0, e^(ax) already belongs to y_c, and the formula fails. Then y_p = x e^(ax)/F′(a). Example: y″ - 4y = 8e^(2x). F(2) = 0 and F′(D) = 2D, so F′(2) = 4 and y_p = 2x e^(2x).', 'For an undamped swing that is driven with its own frequency, the factor x means that the swings grow without limit. For y″ + 9y = sin 3x, y_p = -(x/6) cos 3x. The program shows the largest swing in three time ranges.'], code: r`from math import sin
y = v = t = 0.0; h = 1e-4; top = 0
for k in range(1, 300001):       # y'' = sin 3t - 9y
    v += (sin(3 * t) - 9 * y) * h
    y += v * h; t += h
    top = max(top, abs(y))
    if k % 100000 == 0: print(round(t), round(top, 1))`, lang: 'py', out: '10 1.6\n20 3.3\n30 4.9\n' },
    { h: 'Euler-Cauchy equations', p: ['x²y″ + axy′ + by = 0 has the power of x that fits each derivative. Here y = xᵐ works: m(m - 1) + am + b = 0. Example: x²y″ + xy′ - 4y = 0 gives m² - 4 = 0 and y = C₁x² + C₂/x². With a double root the second solution gets the factor ln x.'] },
    { h: 'Are two solutions really different?', p: ['y₁ and y₂ must not be multiples of each other. The Wronskian W = y₁y₂′ - y₂y₁′ tests this. If it is not 0, they are independent. For e^(3x) and e^(-2x), W = -2e^x - 3e^x = -5e^x, never 0.', 'With W every right side R can be treated, by variation of parameters, for y″ + Py′ + Qy = R: y_p = -y₁∫(y₂R/W) dx + y₂∫(y₁R/W) dx.'] },
  ],
  words: [['characteristic equation', 'am² + bm + c = 0'], ['complementary function', 'the solution with 0 on the right, with two constants'], ['particular integral', 'one solution with the right side R'], ['D', 'the derivative d/dx'], ['resonance', 'the force has the own frequency of the system'], ['Wronskian', 'y₁y₂′ - y₂y₁′, tests independence']],
  ask: [['y″ + 6y′ + 9y = 0. What is the solution?', '(C₁ + C₂x)e^(-3x).'], ['y″ + 2y′ + 10y = 0. What are the roots?', '-1 ± 3j.'], ['y″ + y = 10e^(3x). What is the particular integral?', '10e^(3x)/10 = e^(3x).']],
},
pdes: {
  parts: [
    { h: 'More than one variable', p: ['The temperature in a rod depends on the place x and on the time t. An equation with partial derivatives of u(x, t) is a partial differential equation, PDE. Three of them describe a large part of physics.', 'Heat: u_t = c²u_xx. If the curve u(x) bends upwards, its neighbours are warmer on average, so the temperature rises. Wave: u_tt = c²u_xx. Here the bending causes an acceleration. Laplace: u_xx + u_yy = 0. This is the state when nothing changes any more.'] },
    { h: 'Three types', p: ['For Au_xx + Bu_xy + Cu_yy + … = 0 look at B² - 4AC. The names come from the conic sections, which have the same test. B is the whole factor of u_xy.', 'Example: u_xx + 2u_xy + 5u_yy = 0 has 4 - 20 = -16, so it is elliptic.'], pic: r`   B² - 4AC    type         example

     > 0       hyperbolic   wave
     = 0       parabolic    heat
     < 0       elliptic     Laplace` },
    { h: 'Boundary values', p: ['An initial value problem gives all conditions at one point. A boundary value problem gives conditions at two ends. This changes much: there can be one solution, none, or infinitely many.', 'Take y″ + λy = 0 with y(0) = y(L) = 0. For λ > 0 the solution is A sin √λx, because the cosine is not 0 at x = 0. At L it must be 0 too. So A = 0, or √λ L = nπ. Solutions other than 0 exist only for λ = (nπ/L)². These are the eigenvalues. A string that is fixed at both ends therefore has only certain tones.'] },
    { h: 'Separating the variables', p: ['Try u(x, t) = X(x)T(t) in the heat equation: XT′ = c²X″T. Divide by c²XT: T′/(c²T) = X″/X. The left side depends only on t and the right side only on x. So both are the same constant, which we call -k².', 'With ends at 0, X = sin(nπx/L) and k = nπ/L, as above. From T′ = -c²k²T follows T = e^(-c²k²t).'] },
    { h: 'The heat equation', p: ['The sum of all such solutions is u = Σbₙ sin(nπx/L) e^(-(cnπ/L)²t). At t = 0 it must be the given start curve f(x). This is a Fourier sine series with bₙ = (2/L)∫f(x) sin(nπx/L) dx. If the start curve is already a sine, no integral is needed.', 'Parts with a large n die out n² times as fast, so sharp corners become smooth first. Example: c = 1, L = 1, start sin πx. In the middle after t = 0.1 we have e^(-π² × 0.1) = 0.373. The program divides the rod into 50 pieces.'], code: r`from math import sin, pi, exp
n, h = 50, 1 / 50
u = [sin(pi * i * h) for i in range(n + 1)]
u[0] = u[n] = 0
dt = 0.0001
for _ in range(1000):            # until t = 0.1
    u = [0] + [u[i] + dt / h**2 * (u[i-1] - 2*u[i] + u[i+1])
               for i in range(1, n)] + [0]
print(round(u[n // 2], 3), round(exp(-pi * pi * 0.1), 3))`, lang: 'py', out: '0.373 0.373\n' },
    { h: 'The wave equation', p: ['The same X appear, but now T″ = -c²k²T, so T is a cosine or a sine with the angular frequency cnπ/L. The frequencies are f = nc/(2L). Example: a string of 0.65 m with c = 286 m/s has the lowest tone 220 Hz, and the next ones are 440 and 660 Hz.', 'Without ends, every u = f(x - ct) + g(x + ct) is a solution: two pictures that travel to the right and to the left with the speed c.'] },
    { h: 'When nothing changes', p: ['After a long time the heat equation gives u_xx = 0, a straight line. A rod of 0.5 m with 15° and 65° at its ends has at 0.2 m from the cold end 15 + 50 × 0.4 = 35°.', 'In the plane it becomes Laplace’s equation. Test for it: u = x² - y² gives 2 - 2 = 0, so it is a solution.'] },
  ],
  words: [['PDE', 'an equation with partial derivatives'], ['boundary value', 'a condition at an end of the region'], ['eigenvalue', 'a λ for which a solution other than 0 exists'], ['separation', 'the attempt u = X(x)T(t)'], ['hyperbolic, parabolic, elliptic', 'the types of wave, heat and Laplace'], ['steady state', 'nothing changes with time']],
  ask: [['What type is u_xx + 6u_xy + u_yy = 0?', '36 - 4 = 32 > 0, so hyperbolic.'], ['u_tt = 9u_xx. What is the wave speed?', '3.'], ['u_t = u_xx on 0 to π with ends at 0, start 5 sin 2x. What is u?', '5 sin 2x e^(-4t).']],
},
vectorfields: {
  parts: [
    { h: 'Numbers and arrows at every point', p: ['A weather map shows two kinds of fields. The temperature is a number at each point: a scalar field. The wind is an arrow at each point: a vector field. This lesson has three kinds of derivatives for them. All use the sign ∇, which stands for the vector (∂/∂x, ∂/∂y, ∂/∂z).'] },
    { h: 'Dot and cross product', p: ['a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ is a number. It is 0 if the vectors are at a right angle. a × b is a vector at a right angle to both, with the length |a||b| sin θ. b × a has the opposite sign.', 'The triple product a·(b × c) is the determinant with the three rows. Its size is the volume of the box with these edges. If it is 0, the three vectors lie in one plane. Example: (1, 2, 0), (0, 1, 3), (2, 0, 1) give 1(1 - 0) - 2(0 - 6) + 0 = 13.'] },
    { h: 'Gradient: number field to vector field', p: ['∇f = (f_x, f_y, f_z). Walk a small step in the direction u, where u has the length 1. Then f changes by ∇f·u per unit of length. This is the directional derivative. It equals |∇f| cos θ, so it is largest along ∇f. The gradient points where f grows fastest, and its length is this largest slope.', 'Along a surface f = constant the change is 0. So ∇f is perpendicular to it.', 'Example: f = x² + yz at (1, 2, 3). ∇f = (2x, z, y) = (2, 3, 2). In the direction (1, 2, 2), first divide by its length 3: (2 + 6 + 4)/3 = 4. The largest slope is √17 = 4.12.'] },
    { h: 'Divergence: vector field to number field', p: ['∇·F = ∂F₁/∂x + ∂F₂/∂y + ∂F₃/∂z. Think of F as the flow of water and of a tiny box. The divergence is what flows out of the box minus what flows in, per volume. Positive means a source, negative a sink. A field with divergence 0 everywhere is called solenoidal.'], pic: r`   divergence > 0      curl not 0

       \  |  /           --->--->
        \ | /           ^        |
     ---- o ----        |   o    v
        / | \           |        |
       /  |  \           <---<---` },
    { h: 'Curl: vector field to vector field', p: ['∇×F is the determinant with i, j, k in the first row, the derivatives in the second and F in the third. Written out: (∂F₃/∂y - ∂F₂/∂z, ∂F₁/∂z - ∂F₃/∂x, ∂F₂/∂x - ∂F₁/∂y). A small wheel with paddles in the flow would turn round this vector.', 'Example: F = (-y, x, 0) turns round the z axis. Its curl is (0, 0, 1 - (-1)) = (0, 0, 2).'] },
    { h: 'Two rules that always hold', p: ['∇×(∇f) = 0. In the first component stands f_zy - f_yz, and this is 0. ∇·(∇×F) = 0 for the same reason.', 'So a field that is a gradient has no curl. In a region without holes the reverse is also true: if ∇×F = 0, there is an f with F = ∇f. Such a field is called conservative.', 'Example: F = (2xy, x² + z, y). The curl is (1 - 1, 0 - 0, 2x - 2x) = 0. Integrate: f = x²y + yz.'], code: r`def f(x, y, z): return x*x*y + y*z
def grad(x, y, z, h=1e-5):
    return [round((f(x+h, y, z) - f(x-h, y, z)) / (2*h), 3),
            round((f(x, y+h, z) - f(x, y-h, z)) / (2*h), 3),
            round((f(x, y, z+h) - f(x, y, z-h)) / (2*h), 3)]
x, y, z = 1, 2, 3
print(grad(x, y, z), [2*x*y, x*x + z, y])`, lang: 'py', out: '[4.0, 4.0, 2.0] [4, 4, 2]\n' },
    { h: 'The Laplace operator', p: ['The divergence of the gradient is ∇·∇f = ∇²f = f_xx + f_yy + f_zz. It is a number field. If it is 0 everywhere, f is called harmonic. It appears in the equations for heat, waves and electric potentials. For r = (x, y, z): ∇·r = 3 and ∇×r = 0.'] },
  ],
  words: [['gradient ∇f', 'points where f grows fastest'], ['directional derivative', '∇f·u with a u of length 1'], ['divergence ∇·F', 'the strength of the source at a point'], ['curl ∇×F', 'the axis and strength of the turning'], ['conservative', 'F is the gradient of some f'], ['solenoidal', 'the divergence is 0'], ['harmonic', '∇²f = 0']],
  ask: [['F = (x², xy, z). What is ∇·F at (1, 0, 5)?', '2x + x + 1 = 4.'], ['f = 6x - 8y. What is the largest slope?', '√(36 + 64) = 10.'], ['Is F = (y, x, 0) conservative?', 'Yes. The curl is 0, and f = xy.']],
},
vectorints: {
  parts: [
    { h: 'Work along a path', p: ['If a constant force F pulls along a straight way s, the work is F·s. If the force or the direction changes, cut the path into small steps dr and add F·dr. This is the line integral ∫F·dr.', 'To calculate it, describe the path with one parameter t. Insert x(t) and y(t) into F, multiply with the derivatives x′ and y′, and integrate over t.'] },
    { h: 'Does the path matter?', p: ['F = (y², x) from (0, 0) to (1, 1). On the line x = y = t: ∫(t² + t) dt = 5/6. On the parabola y = x²: ∫(x⁴ + x × 2x) dx = 1/5 + 2/3 = 13/15. The results differ.', 'If F = ∇f, each step adds the change of f. So ∫F·dr = f(end) - f(start) for every path. On a closed path it is 0. Example: F = (2xy, x²) is the gradient of x²y. From (0, 0) to (1, 1) it gives 1 on every path. Test for it: in the plane Q_x = P_y.'], code: r`def work(F, path, n=100000):
    s = 0; x, y = path(0)
    for k in range(1, n + 1):
        a, b = path(k / n)
        P, Q = F((x + a) / 2, (y + b) / 2)
        s += P * (a - x) + Q * (b - y); x, y = a, b
    return round(s, 4)
line, curve = lambda t: (t, t), lambda t: (t, t * t)
for F in [lambda x, y: (y*y, x), lambda x, y: (2*x*y, x*x)]:
    print(work(F, line), work(F, curve))`, lang: 'py', out: '0.8333 0.8667\n1.0 1.0\n' },
    { h: 'Green: from the border to the area', p: ['Divide an area into tiny squares and go round each one against the clock. Inner edges are walked twice in opposite directions and cancel. Only the outer border is left. For one tiny square the sum is (Q_x - P_y) dA.', 'So ∮(P dx + Q dy) = ∬(Q_x - P_y) dA, with the area on your left. Example: ∮(xy dx + x² dy) round the rectangle 0 ≤ x ≤ 2, 0 ≤ y ≤ 1. Q_x - P_y = 2x - x = x. ∬x dA = 2 × 1 = 2.'], pic: r`   +-->--+-->--+
   |  <  |  <  |     inner edges: once up,
   +-->--+-->--+     once down, they cancel
   |  <  |  <  |
   +-->--+-->--+     only the border is left` },
    { h: 'Flux through a surface', p: ['How much water flows through a net? Only the part of the flow across the net counts. So the flux is ∬F·n dS, where n is the vector of length 1 perpendicular to the surface.'] },
    { h: 'Gauss: closed surfaces', p: ['Divide a body into tiny boxes. What flows out of one box flows into its neighbour, so inside everything cancels. Out of one box flows ∇·F dV. So ∯F·n dS = ∭∇·F dV, with n pointing outwards.', 'Example: F = (x², y, z) and the cube from 0 to 1. ∇·F = 2x + 2, and the integral is 1 + 2 = 3. Direct check: each of the faces x = 1, y = 1 and z = 1 gives 1, and the three others give 0.', 'If the surface is open, close it with a lid, use Gauss, and subtract the flux through the lid.'] },
    { h: 'Stokes: Green in space', p: ['A surface in space with an edge can also be divided into tiny pieces. ∮F·dr along the edge = ∬(∇×F)·n dS. If the fingers of the right hand follow the edge, the thumb shows n.', 'The result depends only on the edge. So choose the simplest surface with this edge. Example: ∇×F = (0, 0, 4), and the edge is the circle x² + y² = 4 in the plane z = 0. For a half sphere above it, use the flat disc: 4 × 4π = 16π.'] },
    { h: 'Which one?', p: ['Closed path in the plane: Green. Closed path in space: Stokes. Closed surface: Gauss. Open path with a field that has no curl: find f. All three theorems need a smooth field in the whole region. If F is infinite at one point inside, this point must be cut out first.'] },
  ],
  words: [['line integral', 'adds F·dr along a path'], ['conservative', 'the path does not matter'], ['flux', 'the flow through a surface'], ['n', 'vector of length 1 perpendicular to the surface'], ['Green', 'closed path in the plane and the area inside'], ['Gauss', 'closed surface and the volume inside'], ['Stokes', 'edge of a surface and the curl on it']],
  ask: [['f = xy. What is ∫∇f·dr from (1, 1) to (3, 4)?', '12 - 1 = 11.'], ['∇·F = 5 everywhere. What is the flux out of a body with the volume 6?', '30.'], ['What is ∮(3x dy) round an area of 7, against the clock?', 'Q_x = 3, so 21.']],
},
analyticfn: {
  parts: [
    { h: 'Numbers in a plane', p: ['A complex number z = x + jy, with j² = -1, is a point in a plane. Its length is |z| = √(x² + y²), and its angle is θ. So z = r(cos θ + j sin θ) = re^(jθ), with r = |z|.', 'This form makes products easy: multiply the lengths and add the angles. The conjugate z* = x - jy is the mirror image, and zz* = |z|².'] },
    { h: 'Powers and roots', p: ['zⁿ = rⁿe^(jnθ). Example: 1 + j√3 has r = 2 and θ = 60°. Its sixth power has the length 64 and the angle 360°, so it is 64.', 'Roots go the other way. zⁿ = a has n solutions, because an angle can be written as θ, θ + 360°, θ + 720°, and so on. Divide by n: the solutions stand 360°/n apart on a circle. z³ = 8 has the solutions 2 and -1 ± j√3.'], pic: r`                 Im
      -1+j√3 *   |
                 |
                 |        circle with radius 2,
      -----------+------* 2     Re
                 |        120° apart
                 |
      -1-j√3 *   |`, code: r`from cmath import exp, pi
for k in range(3):
    z = 2 * exp(2j * pi * k / 3)
    print(round(z.real, 3), round(z.imag, 3),
          round((z**3).real, 3))`, lang: 'py', out: '2.0 0.0 8.0\n-1.0 1.732 8.0\n-1.0 -1.732 8.0\n' },
    { h: 'Functions of a complex variable', p: ['w = f(z) gives one complex number for another. Split it into real and imaginary part: f = u(x, y) + jv(x, y). Example: z² = (x² - y²) + j2xy. So u = x² - y² and v = 2xy.'] },
    { h: 'A strong kind of derivative', p: ['f′ is the limit of Δf/Δz. But Δz can go to 0 from every direction, and the result must always be the same. f is called analytic at a point if it has such a derivative there and everywhere near it.', 'This is much more than having smooth u and v. Example: f = z*. A step along x gives Δf/Δz = 1. A step along y gives (-j dy)/(j dy) = -1. So z* has no derivative at any point.'] },
    { h: 'Cauchy-Riemann', p: ['Compare the two directions in general. Along x: f′ = u_x + jv_x. Along y, where Δz = j dy: f′ = (u_y + jv_y)/j = v_y - ju_y. Both must be equal: u_x = v_y and u_y = -v_x. If the derivatives are continuous, these two equations are also sufficient.', 'For z²: u_x = 2x = v_y, and u_y = -2y = -v_x. Correct.', 'Polynomials, eᶻ, sin z and cos z are analytic everywhere. 1/z is analytic except at 0. If a formula contains z*, |z| or Re z, it is usually not analytic.'] },
    { h: 'Finding v from u', p: ['Differentiate u_x = v_y by x and u_y = -v_x by y and add: u_xx + u_yy = v_xy - v_xy = 0. So u is harmonic, and v too.', 'Example: u = x² - y² + 3x. Check: 2 - 2 = 0. v_y = u_x = 2x + 3, so v = 2xy + 3y + g(x). v_x = 2y + g′ must be -u_y = 2y, so g is a constant. f = z² + 3z + jC. v is called the harmonic conjugate of u.', 'The curves u = constant and v = constant cross at right angles where f′ is not 0, like the lines of potential and field in electrostatics.'] },
    { h: 'The logarithm has many values', p: ['e^(jθ) repeats after 2π. So ln z = ln r + j(θ + 2πk) for every whole k. The principal value takes -π < θ ≤ π.', 'With this, powers like jʲ are defined: jʲ = e^(j ln j) = e^(j × jπ/2) = e^(-π/2) = 0.208. It is a real number.'] },
  ],
  words: [['conjugate z*', 'the mirror image x - jy'], ['polar form', 'z = re^(jθ)'], ['analytic', 'has a derivative at the point and near it'], ['entire', 'analytic everywhere'], ['Cauchy-Riemann', 'u_x = v_y and u_y = -v_x'], ['harmonic', 'u_xx + u_yy = 0'], ['principal value', 'the logarithm with -π < θ ≤ π']],
  ask: [['What is |(1 + 2j)⁴|?', '(√5)⁴ = 25.'], ['How many solutions has z⁵ = 32, and what is their length?', '5 solutions with the length 2.'], ['u = 2x and v = -2y. Is f = u + jv analytic?', 'No. u_x = 2, but v_y = -2. f is 2z*.']],
},
residues: {
  parts: [
    { h: 'Integrals along a way in the plane', p: ['For complex functions an integral follows a path, the contour. A closed contour is written ∮, and we go against the clock. To calculate it, describe the path: a circle round a with the radius r is z = a + re^(jθ), dz = jre^(jθ) dθ.', 'The surprise of this lesson: such integrals can often be found without integrating. Even difficult real integrals become easy.'] },
    { h: 'Cauchy’s theorem', p: ['If f is analytic on and inside a closed contour, ∮f dz = 0. The reason: split f = u + jv and dz = dx + j dy and use Green’s theorem. Inside the double integrals stand exactly the two differences that Cauchy-Riemann makes 0.', 'So a contour may be moved without changing the integral, as long as it does not pass a point where f is not analytic.'] },
    { h: 'The one integral that counts', p: ['Calculate ∮(z - a)ⁿ dz on a circle round a, for a whole number n. Insert the circle: ∫jr^(n + 1)e^(j(n + 1)θ) dθ from 0 to 2π. This is 0, because the exponential makes whole turns. The only exception is n = -1. There the integrand is j, and the result is 2πj.'] },
    { h: 'Residues', p: ['Near a point a where f is infinite, f can usually be written as a Laurent series: a sum of powers of (z - a), including negative ones. By the result above, only the term with 1/(z - a) adds something to ∮f dz. Its coefficient is the residue.', 'The residue theorem: ∮f dz = 2πj × (sum of the residues at the points inside). Points outside do not count.'], pic: r`        contour, against the clock
         _______________
       /                 \
      |   x a1            |       x a3
      |          x a2     |       (outside:
       \                 /         ignored)
         ---------------

   integral = 2πj (Res a1 + Res a2)` },
    { h: 'Finding residues', p: ['Simple pole, where the denominator has a simple root: Res = lim (z - a)f(z). For f = p/q this is p(a)/q′(a).', 'Example: f = (2z + 1)/(z(z - 3)). At 0: 1/(-3) = -1/3. At 3: 7/3. On |z| = 1 only 0 is inside: ∮ = -2πj/3. On |z| = 5 both are inside: 2πj × 2 = 4πj.', 'Pole of order 2: differentiate (z - a)²f once and put in a. Example: e^(2z)/(z - 1)² has the residue 2e². For order n, differentiate n - 1 times and divide by (n - 1)!.'], code: r`from cmath import exp, pi
def contour(f, R, n=4000):
    s = 0
    for k in range(n):
        z = R * exp(2j * pi * k / n)
        s += f(z) * 1j * z * 2 * pi / n
    return round((s / (pi * 1j)).real, 3)      # as k in k*pi*j
f = lambda z: (2*z + 1) / (z * (z - 3))
print(contour(f, 1), contour(f, 5))`, lang: 'py', out: '-0.667 4.0\n' },
    { h: 'Series instead of limits', p: ['For e^(1/z) there is no simple rule, because it has infinitely many negative powers. Write the series: z e^(1/z) = z + 1 + 1/(2z) + 1/(6z²) + …. The factor of 1/z is 1/2, and this is the residue at 0. Such a point is called essential.', 'In sin z/z the series begins with 1, and there is no negative power. The point 0 is removable.', 'A Taylor series round a converges up to the nearest point where f is not analytic. For 1/(z² + 9) round 4 the distance to ±3j is 5.'] },
    { h: 'Real integrals', p: ['∫ from -∞ to ∞ of dx/(x² + 9). Close the real axis with a very large half circle above. On it f is so small that it adds nothing. Inside lies the pole 3j with the residue 1/(2 × 3j). So the integral is 2πj/(6j) = π/3.', 'Integrals from 0 to 2π with cos θ: put z = e^(jθ), dθ = dz/(jz) and cos θ = (z + 1/z)/2. Then it is a contour integral on the circle |z| = 1. For 1/(5 + 3cos θ) the result is π/2.'] },
  ],
  words: [['contour', 'the path of a complex integral'], ['pole', 'a point where f is infinite like 1/(z - a)ⁿ'], ['order of a pole', 'the highest power n in 1/(z - a)ⁿ'], ['Laurent series', 'a series with negative powers too'], ['residue', 'the coefficient of 1/(z - a)'], ['essential point', 'infinitely many negative powers'], ['radius of convergence', 'the distance to the nearest bad point']],
  ask: [['What is ∮z³ dz round the circle |z| = 2?', '0, because z³ is analytic.'], ['What is the residue of 5/(z - 2) at z = 2?', '5.'], ['What is ∮dz/(z - 4) on |z| = 3?', '0. The pole 4 is outside.']],
},
numerics: {
  parts: [
    { h: 'When no formula helps', p: ['Most equations and integrals in engineering have no solution that can be written down. A computer then finds a number that is near enough. A numerical method needs three things: a rule that is repeated, a test when to stop, and an idea of how large the error is.'] },
    { h: 'Finding zeros', p: ['Bisection: if a continuous f has different signs at a and b, there is a zero between them. Take the middle and keep the half in which the sign changes. Each step halves the interval. From length 1 to below 0.001 needs 10 steps, because 2¹⁰ = 1024. It is slow but safe.', 'Newton: near x the curve is almost its tangent, f(x) + f′(x)(new - x). Put this to 0: new = x - f(x)/f′(x). Near a simple zero the error is about squared in each step, so the number of right digits doubles. But it can fail if f′ is near 0 or the start is bad.', 'The program finds √5 as the zero of x² - 5.'], pic: r`   f |            /
     |           /
     |         .o  f(x)
     |       . /|
     |     .  / |     . . tangent
   --+---.--o---+------ x
        new zero x`, code: r`x = 2.0
for step in range(3):
    x = x - (x * x - 5) / (2 * x)
    print(f"{x:.9f}  error {abs(x - 5**0.5):.1e}")`, lang: 'py', out: '2.250000000  error 1.4e-02\n2.236111111  error 4.3e-05\n2.236067978  error 4.2e-10\n' },
    { h: 'Areas', p: ['Cut the area under a curve into n strips of the width h. The trapezium rule joins the points by straight lines: h(½y₀ + y₁ + … + ½yₙ). Simpson joins three points each by a parabola: (h/3)(y₀ + 4y₁ + 2y₂ + 4y₃ + … + yₙ). So n must be even.', 'Example: ∫1/x dx from 1 to 3 with 2 strips, h = 1. Trapezium: ½ + ½ + 1/6 = 1.167. Simpson: (1 + 4 × ½ + ⅓)/3 = 1.111. The true value is ln 3 = 1.099.', 'The error of the trapezium rule goes with h², and that of Simpson with h⁴. Simpson is exact for polynomials up to x³.'] },
    { h: 'Differential equations', p: ['y′ = f(x, y) gives the slope at each point. Euler goes a small step h along this slope: y_new = y + h f(x, y). The error at the end is proportional to h.', 'Heun, a Runge-Kutta method of order 2, uses the mean of two slopes, one at the beginning and one at the estimated end: k₁ = h f(x, y), k₂ = h f(x + h, y + k₁), y_new = y + (k₁ + k₂)/2.', 'Example: y′ = x - y, y(0) = 1, h = 0.1. Euler: 1 + 0.1 × (-1) = 0.9. Heun: k₁ = -0.1, k₂ = 0.1(0.1 - 0.9) = -0.08, so y = 0.91. The true value is 0.9097.'] },
    { h: 'Systems of equations', p: ['Solve each row for its own unknown and repeat. 5x + y = 12 and x + 4y = 10 become x = (12 - y)/5 and y = (10 - x)/4. Start with x = y = 0.', 'Gauss-Seidel uses each new value at once: x = 2.4, y = 1.9, then x = 2.02, y = 1.995. The solution is 2 and 2. Jacobi uses only values of the last round and is usually slower.', 'Both surely work if in each row the number on the diagonal is larger than the sum of the sizes of the others.'] },
    { h: 'Too large steps', p: ['A numerical solution can explode although the true one is calm. For y′ = -ky with k > 0, Euler multiplies y by (1 - hk) in each step. Its size is below 1 only if h < 2/k. For k = 50 the step must be below 0.04.'] },
    { h: 'A line through points', p: ['Measured points do not lie exactly on a line. The least squares line makes the sum of the squares of the vertical distances as small as possible. Its slope is Σ(x - x̄)(y - ȳ)/Σ(x - x̄)², and it passes through the point of the mean values (x̄, ȳ).', 'Example: (1, 1), (2, 3), (3, 5), (4, 5). Means 2.5 and 3.5. The top sum is (-1.5)(-2.5) + (-0.5)(-0.5) + (0.5)(1.5) + (1.5)(1.5) = 7, and the bottom sum is 5. The slope is 1.4.'] },
  ],
  words: [['bisection', 'halves an interval with a change of sign'], ['Newton’s method', 'follows the tangent to the axis'], ['trapezium rule', 'straight lines between the points'], ['Simpson’s rule', 'parabolas through three points each'], ['step h', 'the width of a strip or a step'], ['Gauss-Seidel', 'solves row by row with the newest values'], ['order', 'how fast the error falls with h']],
  ask: [['One Newton step for x² - 7 from x = 3?', '3 - 2/6 = 2.667.'], ['Can Simpson be used with 5 strips?', 'No, the number must be even.'], ['y′ = 3y, y(0) = 2, h = 0.1. What does one Euler step give?', '2 + 0.1 × 6 = 2.6.']],
},
};
