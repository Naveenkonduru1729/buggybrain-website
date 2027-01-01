import type { Easy } from './easy';
const r = String.raw;
export const EASY_CTL: Record<string, Easy> = {
ctlbasics: {
  parts: [
    { h: 'Keeping a value in a changing world', p: ['A motor must keep its speed although the load changes, and an oven must keep its temperature although the door is opened. Control theory asks how to build a machine that does this by itself.', 'The thing to be controlled is called the plant. In open loop we give a command and do not look at the result, as with a toaster that has only a timer. In closed loop a sensor measures the output. The controller compares it with the wish and corrects the difference. This is feedback.'] },
    { h: 'Blocks and transfer functions', p: ['Each part is drawn as a box with a transfer function G(s): output = G × input, in the Laplace domain. Two boxes in a row multiply. Two boxes side by side, whose outputs are added, add. A circle adds or subtracts signals.'], pic: r`    R    + ___  E              C
   ------>(   )----->[ G ]--+---->
           ---              |
          - ^               |
            +------[ H ]<---+` },
    { h: 'The closed loop', p: ['The error is E = R - HC, where R is the wish, C the output and H the sensor. The output is C = GE. Insert E: C = GR - GHC, so C(1 + GH) = GR. The closed-loop transfer function is T = C/R = G/(1 + GH).', 'If the signal is added and not subtracted, the same steps give G/(1 - GH).', 'Example: G = 12/(s + 3) and H = 0.5. T = 12/(s + 3 + 6) = 12/(s + 9). The pole has moved from -3 to -9, so the system reacts three times faster. But its gain for constant signals has fallen from 4 to 4/3.'] },
    { h: 'What feedback does', p: ['Relative changes of G reach T only divided by 1 + GH. With GH = 24 a change of G by 5% changes T by about 0.2%. This factor S = 1/(1 + GH) is called sensitivity.', 'For H it is different. With a large GH, T is almost 1/H. So an error of the sensor goes fully into the output. The sensor must be exact.', 'A disturbance that enters between G₁ and G₂ reaches the output with G₂/(1 + G₁G₂H). A large G₁ makes it small.', 'The poles of T are the roots of 1 + GH = 0, the characteristic equation. Feedback moves the poles. It can make an unstable plant stable, and also a stable plant unstable.'] },
    { h: 'Simplifying block diagrams', p: ['Replace the inner loops first by G/(1 + GH), and then work outwards. Sometimes a point must be moved first. The rule is that every signal must stay the same.', 'A branch that takes its signal behind G is moved to the front of G. There the signal is not yet multiplied, so the branch gets an extra box G. In the other direction it gets 1/G.'] },
    { h: 'Signal flow graphs and Mason', p: ['If loops cross each other, a signal flow graph is easier. Nodes are signals and arrows are gains. Mason gives T directly: T = ΣPₖΔₖ/Δ.', 'Pₖ is the gain of a forward path from the input to the output. Δ = 1 - (sum of all loop gains) + (sum of products of two loops that do not touch) - (the same for three) + …. Two loops touch if they share a node. Δₖ is Δ with only those loops that do not touch the path k.'] },
    { h: 'Example for Mason', p: ['Forward paths: 2 × 5 × 3 = 30 and 4. The loops are L₁ = -1 and L₂ = -2. They do not touch each other. Both touch the first path. The second path touches only L₁.', 'Δ = 1 - (-1 - 2) + (-1)(-2) = 1 + 3 + 2 = 6. Δ₁ = 1. Δ₂ = 1 - (-2) = 3. So T = (30 × 1 + 4 × 3)/6 = 42/6 = 7.', 'Write three lists in the exam: the paths, the loops, and the pairs of loops that do not touch.'] },
  ],
  words: [['plant', 'the thing that is controlled'], ['open loop', 'a command without measuring the result'], ['closed loop', 'the output is measured and compared'], ['transfer function', 'output divided by input in the Laplace domain'], ['characteristic equation', '1 + GH = 0, its roots are the closed-loop poles'], ['sensitivity', 'relative change of T per relative change of G'], ['forward path', 'a way from input to output that visits no node twice']],
  ask: [['G = 30 and H = 0.3, negative feedback. What is T?', '30/10 = 3.'], ['G = 8/(s + 1), H = 1, negative feedback. Where is the pole of T?', 'At -9.'], ['Two loops -2 and -5 touch each other. What is Δ?', '1 + 7 = 8. There is no product, because they touch.']],
},
timeresp: {
  parts: [
    { h: 'How good is a reaction?', p: ['A lift is told to go to the third floor. It should arrive soon, but it should not pass the floor and come back. We need numbers for "soon" and for "passing". For this all systems get the same test input, a step: the wish jumps from 0 to 1 at t = 0. Then we look at the output c(t).'] },
    { h: 'First-order systems', p: ['T(s) = K/(1 + sT₀) has one pole at -1/T₀. Its step response is c(t) = K(1 - e^(-t/T₀)). T₀ is the time constant. After T₀ the output has reached 1 - 1/e = 63% of its final value, and after 4T₀ about 98%. It never passes the final value.', 'Example: a system reaches 80% after 5 s. Then e^(-5/T₀) = 0.2, so T₀ = 5/ln 5 = 3.1 s.'] },
    { h: 'Second-order systems', p: ['The standard form is T(s) = ω_n²/(s² + 2ζω_n s + ω_n²). ω_n is the natural frequency, and ζ (zeta) is the damping ratio. The poles are -ζω_n ± ω_n√(ζ² - 1).', 'If ζ > 1, there are two real poles, and the output creeps to its final value. If ζ = 1, the system is critically damped: the fastest response without overshoot. If 0 < ζ < 1, the poles are complex, -ζω_n ± jω_d with ω_d = ω_n√(1 - ζ²). Then the output swings with ω_d while the swings die out like e^(-ζω_n t).'], pic: r`    c(t)      M_p
     |       _
     |     /   \
   1 |----/-----\-------____--------
     |   /        \ __ /
     |  /
     | /
     +--------+-----------------+---- t
             t_p               t_s` },
    { h: 'Numbers for the curve', p: ['The derivative of the response is 0 for the first time at the peak time t_p = π/ω_d. There the output is 1 + e^(-ζω_n t_p). So the overshoot is M_p = e^(-πζ/√(1 - ζ²)). It depends only on ζ: ζ = 0.5 gives 16.3%, and ζ = 0.6 gives 9.5%.', 'The settling time t_s is the time after which the output stays near its final value. With a tolerance of 2% it is about 4/(ζω_n), because e^(-4) = 0.018. With 5% it is about 3/(ζω_n).'] },
    { h: 'Reading the poles', p: ['Draw the pole -ζω_n + jω_d in the plane. Its distance from 0 is ω_n. The angle θ to the negative real axis has cos θ = ζ.', 'Poles with the same real part have the same settling time. Poles with the same height have the same peak time. Poles on the same line through 0 have the same ζ, so the same overshoot.', 'If a system has more poles, those nearest to the imaginary axis are dominant. Poles about 5 times further left die out quickly and hardly matter.'] },
    { h: 'A full example', p: ['G = 100/(s(s + 12)) with unity feedback, which means H = 1. First close the loop: T = 100/(s² + 12s + 100). Now compare. ω_n = 10 rad/s, 2ζω_n = 12, so ζ = 0.6 and ω_d = 10 × 0.8 = 8 rad/s.', 't_p = π/8 = 0.393 s. t_s = 4/6 = 0.667 s with 2%. The overshoot is 9.5%. The program checks this with small time steps.'], code: r`c, v, t, dt = 0.0, 0.0, 0.0, 1e-5
best, when = 0, 0
while t < 2:
    a = 100 * (1 - c) - 12 * v   # c'' + 12c' + 100c = 100
    v += a * dt; c += v * dt; t += dt
    if c > best: best, when = c, t
print(round(best, 3), round(when, 3))`, lang: 'py', out: '1.095 0.393\n' },
    { h: 'Choosing the gain', p: ['G = K/(s(s + 8)) gives s² + 8s + K. So ω_n = √K and ζ = 4/√K. For critical damping K = 16. For ζ = 0.5, √K = 8 and K = 64. A larger K makes ω_n larger but ζ smaller, so the overshoot grows. The settling time 4/(ζω_n) = 1 s stays the same here.', 'A zero in the left half of the plane makes the response quicker, with more overshoot. A zero in the right half can make it start in the wrong direction.'] },
  ],
  words: [['step response', 'the output after the input jumps from 0 to 1'], ['time constant', 'the time to reach 63% in a first-order system'], ['ω_n', 'natural frequency, distance of the pole from 0'], ['ζ', 'damping ratio'], ['overshoot M_p', 'how far the peak lies above the final value'], ['settling time', 'after it the output stays near the final value'], ['dominant poles', 'the poles nearest to the imaginary axis']],
  ask: [['T(s) = 49/(s² + 7s + 49). What is ζ?', 'ω_n = 7, so 7/14 = 0.5.'], ['The poles are -5 ± j3. What is the settling time with 2%?', '4/5 = 0.8 s.'], ['Two systems have the same ζ but different ω_n. What is equal?', 'The overshoot.']],
},
steadyerror: {
  parts: [
    { h: 'Does it arrive?', p: ['A system can be stable and still stop at the wrong place. A heater whose power is proportional to the error is an example. If the error were 0, its power would be 0, and the room would cool down. So an error must remain. The steady-state error is the difference between wish and output after a long time.'] },
    { h: 'The general formula', p: ['Take unity feedback. E = R - C and C = GE, so E = R/(1 + G). The final value rule of the Laplace transform says: the value of e(t) for t → ∞ is the limit of sE(s) for s → 0. So e = lim sR(s)/(1 + G(s)).', 'This rule is valid only if the closed loop is stable. Otherwise there is no final value, and the formula gives a number without meaning. So check the stability first.'] },
    { h: 'Three test inputs', p: ['A step of the height A has R = A/s. A ramp At, a wish that moves with constant speed, has A/s². A parabola At²/2, a wish with constant acceleration, has A/s³. Insert them into the formula.', 'Step: e = A/(1 + K_p) with K_p = lim G(s). Ramp: e = A/K_v with K_v = lim sG(s). Parabola: e = A/K_a with K_a = lim s²G(s). All limits are for s → 0. The three are called error constants.'] },
    { h: 'The type decides', p: ['The type is the number of factors 1/s in the open loop GH. Each factor 1/s is an integrator. It adds up the error over time, so it can give out a constant value although the error is 0. This is what the heater was missing.', 'If G has a factor 1/s, K_p is infinite, and the error for a step is 0. Each further integrator removes the error for the next input. But it also makes the loop harder to keep stable.'], pic: r`   type     step A       ramp At     parabola At²/2

    0     A/(1 + K_p)   infinite     infinite
    1          0         A/K_v       infinite
    2          0           0          A/K_a` },
    { h: 'Two examples', p: ['G = 24/((s + 2)(s + 3)). Type 0, K_p = 24/6 = 4. A step of 10 gives the error 10/5 = 2, so the output stops at 8.', 'G = 30(s + 1)/(s(s + 6)). Type 1, K_v = 30 × 1/6 = 5. The closed loop is s² + 36s + 30, which is stable. The input 4 + 3t consists of a step and a ramp. The system is linear, so the errors are added: 0 + 3/5 = 0.6.', 'Be careful with t²: the input 3t² is At²/2 with A = 6.'], code: r`# G = 30(s+1)/(s(s+6)), wish 4 + 3t, small steps
dt, t, x, u = 1e-4, 0.0, 0.0, 0.0
while t < 20:
    c = 30 * (x + u)            # c = 30(s+1) x/s, u = x'
    e = 4 + 3 * t - c
    u += (e - 6 * u) * dt       # u = e/(s+6)
    x += u * dt                 # x = u/s
    t += dt
print(round(e, 3))`, lang: 'py', out: '0.6\n' },
    { h: 'When the sensor is not 1', p: ['If H is not 1, the error constants do not give R - C. Then work with T itself: R - C = R(1 - T), so e = lim sR(s)(1 - T(s)).', 'Example: G = 20/((s + 1)(s + 5)) and H = 0.25. G(0) = 4, so T(0) = 4/(1 + 4 × 0.25) = 2. For a unit step the output ends at 2, and R - C = -1.', 'For a ramp and T = (b₁s + b₀)/(… + a₁s + a₀) with a₀ = b₀, the same formula gives (a₁ - b₁)/a₀.'] },
    { h: 'Disturbances', p: ['A load on a motor is a disturbance that enters between the controller and the plant. An integrator removes its effect only if it sits in front of this place, so in the controller. An integrator behind it does not help, although the type of the loop is the same.', 'The reason: the controller must give out a constant value against the disturbance while the error is 0. Only an integrator in the controller can do this.'] },
  ],
  words: [['steady-state error', 'wish minus output after a long time'], ['unity feedback', 'the sensor has H = 1'], ['type', 'the number of integrators 1/s in the open loop'], ['K_p, K_v, K_a', 'error constants for step, ramp and parabola'], ['ramp', 'a wish that changes with constant speed'], ['disturbance', 'an unwanted input, such as a load']],
  ask: [['G = 14/((s + 1)(s + 2)), unity feedback. What is the error for a unit step?', 'K_p = 7, so 1/8.'], ['G = 12/(s(s + 4)), unity feedback. What is the error for the ramp 6t?', 'K_v = 3, so 2.'], ['Why must you check the stability first?', 'An unstable loop has no final value, and the formula is not valid.']],
},
routh: {
  parts: [
    { h: 'A question with yes or no', p: ['A closed loop is stable if all its poles have a negative real part. Each pole p gives a term like e^(pt), and only for a negative real part does it die out. One pole in the right half of the plane is enough to let the output grow without limit.', 'The poles are the roots of 1 + GH = 0. For order 5 there is no general formula for them. But we need not know where they are, only how many lie on the right. The Routh table tells this with a few multiplications.'] },
    { h: 'A first look', p: ['If all roots have a negative real part, the polynomial is a product of factors (s + a) and (s² + bs + c) with positive numbers. Multiplied out, all coefficients are positive, and none is missing. So a missing or negative coefficient means: not stable (if the first coefficient is positive).', 'The reverse is true only up to order 2. From order 3 on, all coefficients can be positive and the system can still be unstable.'] },
    { h: 'The table', p: ['Write the coefficients in turn into the first two rows. Each new number uses the two rows above: (left × upper right - upper left × right)/left. "Left" is the first number of the row directly above, and "upper left" is the one over it.', 'Example: s⁴ + 2s³ + 6s² + 8s + 10. The s² row: (2 × 6 - 1 × 8)/2 = 2 and then 10. The s¹ row: (2 × 8 - 2 × 10)/2 = -2. The last row: 10.', 'Look only at the first column: 1, 2, 2, -2, 10. The number of sign changes is the number of poles on the right. Here there are two changes, from 2 to -2 and from -2 to 10. So two poles lie on the right.'], pic: r`   s⁴ |   1     6    10
   s³ |   2     8
   s² |   2    10
   s¹ |  -2
   s⁰ |  10
          ^
          only this column counts` },
    { h: 'Order 3 in one line', p: ['For as³ + bs² + cs + d the table has the first column a, b, (bc - ad)/b, d. So the system is stable if all four coefficients are positive and bc > ad. It helps to read it as: the inner product must be larger than the outer product.', 'Example: s³ + 2s² + 3s + 7. 2 × 3 = 6 is smaller than 7, so it is unstable although all coefficients are positive.'] },
    { h: 'For which gain is it stable?', p: ['G = K/(s(s + 3)(s + 5)) with unity feedback. 1 + G = 0 gives s(s + 3)(s + 5) + K = s³ + 8s² + 15s + K. The condition is 8 × 15 > K and K > 0. So 0 < K < 120.', 'At the border K = 120 the s¹ row becomes 0. Two poles lie exactly on the imaginary axis, and the output swings without end. The speed comes from the s² row: 8s² + 120 = 0 gives s = ±j√15, so ω = 3.87 rad/s.'], code: r`def right(a):                   # poles on the right, order 3
    a3, a2, a1, a0 = a
    col = [a3, a2, (a2*a1 - a3*a0) / a2, a0]
    return sum(x * y < 0 for x, y in zip(col, col[1:]))
for K in [50, 119, 121]:
    print(K, right([1, 8, 15, K]))`, lang: 'py', out: '50 0\n119 0\n121 2\n' },
    { h: 'Two special cases', p: ['Only the first number of a row is 0: replace it by a very small positive number ε and continue. Then look at the signs for ε → 0.', 'A whole row is 0: the polynomial then has roots that lie symmetrically to 0, such as ±j2. Use the row above as an equation, the auxiliary equation. Its roots are also roots of the system. Put its derivative into the row of zeros and continue.', 'Example: s³ + 3s² + 4s + 12. The s¹ row is (12 - 12)/3 = 0. The s² row gives 3s² + 12 = 0, so s = ±j2. The third root is -3. The system is on the border, and this is called marginally stable.'] },
    { h: 'Stable with some distance', p: ['Sometimes all poles must lie to the left of -a, so that everything dies out quickly. Put s = z - a into the polynomial and make the table for z. A root with z < 0 is the same as s < -a.', 'Example: do the roots of s² + 5s + 6 lie to the left of -2.5? With s = z - 2.5 we get z² - 0.25. A term is missing, so no. The roots -2 and -3 confirm it.'] },
  ],
  words: [['stable', 'all closed-loop poles have a negative real part'], ['Routh table', 'finds the number of poles on the right without solving'], ['first column', 'its sign changes count the poles on the right'], ['auxiliary equation', 'made from the row above a row of zeros'], ['marginally stable', 'single poles on the imaginary axis, none on the right'], ['characteristic polynomial', 'the numerator of 1 + GH']],
  ask: [['s³ + 5s² + 4s + K. For which K is it stable?', '0 < K < 20.'], ['The first column is 1, 4, -3, -2, 6. How many poles lie on the right?', 'Two: from 4 to -3 and from -2 to 6.'], ['Why is s³ + 2s + 5 not stable?', 'The term with s² is missing.']],
},
};
