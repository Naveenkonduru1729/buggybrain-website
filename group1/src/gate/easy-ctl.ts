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
rootlocus: {
  parts: [
    { h: 'What the gain does to the poles', p: ['In a closed loop with the open loop K G₀(s), the poles are the roots of 1 + K G₀(s) = 0. They decide speed, overshoot and stability. If the gain K changes, all of them move at the same time.', 'The root locus is the set of all places that the closed-loop poles pass while K grows from 0 to infinity. With a few rules it can be drawn without solving the equation.'] },
    { h: 'Beginning and end', p: ['Write G₀ = Z(s)/P(s). Then the equation is P(s) + K Z(s) = 0. For K = 0 only P(s) = 0 is left, so the branches start at the open-loop poles. For very large K the term Z(s) decides, so they end at the open-loop zeros.', 'With n poles and m zeros there are n branches. m of them find a zero, and the other n - m run to infinity. The coefficients are real, so complex roots come in pairs, and the picture is symmetrical about the real axis.'] },
    { h: 'The angle condition', p: ['1 + K G₀(s) = 0 means G₀(s) = -1/K. This is a negative real number, so its angle is 180°. This one condition decides if a point s belongs to the locus.', 'On the real axis it is easy to test. A pole or zero to the left of the point gives the angle 0°, and one to the right gives 180°. Complex pairs cancel. So a point of the real axis belongs to the locus if the number of real poles and zeros to its right is odd.', 'K follows from the size: K = 1/|G₀(s)| = (product of the distances to the poles)/(product of the distances to the zeros).'] },
    { h: 'The way to infinity', p: ['Far away, all poles and zeros look like one point, the centroid σ = (sum of poles - sum of zeros)/(n - m). There G₀ is about 1/(s - σ)^(n - m). Its angle must be 180° or an odd multiple. So the asymptotes leave σ with the angles (2q + 1) × 180°/(n - m), q = 0, 1, 2, …', 'For n - m = 2 the angles are 90° and 270°. For n - m = 3 they are 60°, 180° and 300°, so two branches enter the right half, and for a large K the loop is unstable.'] },
    { h: 'Break points', p: ['If two branches meet on the real axis, they leave it there. Between two poles, K is 0 at both ends and has its maximum at the meeting point. So write K = -1/G₀(s) and solve dK/ds = 0. Use only solutions that lie on the locus.'] },
    { h: 'A full example', p: ['G = K/(s(s + 1)(s + 5)). The poles are 0, -1 and -5, and there is no zero. On the real axis the locus covers -1 to 0 and everything left of -5. The centroid is -6/3 = -2, with the angles 60°, 180° and 300°.', 'K = -(s³ + 6s² + 5s), so 3s² + 12s + 5 = 0 and s = -0.47 or -3.53. Only -0.47 lies on the locus.', 'The imaginary axis: s³ + 6s² + 5s + K = 0. The Routh test gives the border 6 × 5 = 30. There 6s² + 30 = 0, so ω = √5 = 2.24 rad/s. The loop is stable for 0 < K < 30.'], pic: r`                      jω
                      | /
                      |/
                      *   K = 30, ω = 2.24
                     /|
                    | |
   <-----x        x-+-x-----------
        -5       -1 | 0
                    | |
                     \|
                      *
                      |\
                      | \ ` },
    { h: 'Reading K at a point', p: ['G = K/(s(s + 2)). Does s = -1 + j2 belong to the locus? The angle from the pole 0 is 180° - arctan 2, and from the pole -2 it is arctan 2. Together 180°, so yes. The distances are √5 and √5, so K = 5.', 'Check: s² + 2s + 5 = 0 has the roots -1 ± j2.'], code: r`def G0(s): return 1 / (s * (s + 2))
s = -1 + 2j
g = G0(s)
print(abs(g.imag) < 1e-12 and g.real < 0)  # angle 180?
print(round(1 / abs(g), 3))                # K`, lang: 'py', out: 'True\n5.0\n' },
  ],
  words: [['root locus', 'the ways of the closed-loop poles while K grows'], ['branch', 'the way of one pole'], ['angle condition', 'the angle of G₀ is 180° at each point of the locus'], ['centroid', 'the point where the asymptotes start'], ['asymptote', 'the line that a branch follows far away'], ['break point', 'where two branches leave or enter the real axis']],
  ask: [['G₀ has 4 poles and 1 zero. How many branches go to infinity?', '3.'], ['G₀ = 1/(s(s + 8)). Where do the branches leave the real axis?', 'At -4, in the middle between the poles.'], ['G₀ = (s + 2)/(s(s + 6)). Does -4 belong to the locus?', 'To its right lie 0 and -2. Two is even, so no.']],
},
bodeplot: {
  parts: [
    { h: 'A curve over a million to one', p: ['If a sine wave enters a stable linear system, a sine wave with the same frequency ω comes out. Its size is multiplied by |G(jω)|, and its phase is shifted by the angle of G(jω). A Bode plot shows both over the frequency.', 'The frequencies may go from 1 to 1,000,000. On a normal axis nothing would be seen at the small ones. So the axis is logarithmic: each factor of 10, called a decade, has the same length.'] },
    { h: 'Decibels', p: ['The gain is given as 20 log₁₀|G| in decibels (dB). So a factor of 10 is 20 dB, 100 is 40 dB, 2 is about 6 dB, and 1/√2 is -3 dB. A gain of 1 is 0 dB.', 'The reason is the rule log(ab) = log a + log b. A transfer function is a product of simple factors. In dB their curves are added, and the phases are added too.'] },
    { h: 'The simple factors', p: ['Constant K: a flat line at 20 log K. The factor 1/s has the size 1/ω. Ten times the ω gives a tenth, so the line falls with 20 dB per decade and passes 0 dB at ω = 1. Its phase is -90°.', 'A pole 1/(1 + s/a) has the size 1/√(1 + ω²/a²). Far below a it is 1, so 0 dB. Far above a it is a/ω, so it falls with 20 dB per decade. Both lines meet at the corner ω = a. There the true value is -3 dB, and the phase is -45°. In all, the phase goes from 0 to -90°.', 'A zero 1 + s/a does the opposite: +20 dB per decade and up to +90°.'] },
    { h: 'Drawing a plot', p: ['First write every factor as 1 + s/a. G = 1000/((s + 1)(s + 10)) = 100/((1 + s)(1 + s/10)). Start on the left: 20 log 100 = 40 dB, flat. At ω = 1 the slope becomes -20, so at ω = 10 the line is at 20 dB. There it becomes -40, so at ω = 100 it is at -20 dB.', 'The program shows the true values. The lines are wrong by about 3 dB at the corners and almost exact elsewhere.'], code: r`from math import log10
for w, line in [(0.1, 40), (1, 40), (10, 20), (100, -20)]:
    g = 1000 / ((1j*w + 1) * (1j*w + 10))
    print(w, line, round(20 * log10(abs(g)), 1))`, lang: 'py', out: '0.1 40 40.0\n1 40 36.9\n10 20 16.9\n100 -20 -20.0\n', pic: r`    dB
    40 |--------.
       |         \  -20 dB per decade
    20 |          \
       |           \
     0 |            \  -40 dB per decade
       |             \
   -20 |              \
       +--------+---+---+---- ω (log)
                1  10  100` },
    { h: 'Integrators at the left', p: ['A factor 1/s^N gives the initial slope -20N dB per decade. So the left end of the plot shows the type N of an open loop.', 'For type 1 the first line is K/ω if all other factors are written as 1 + s/a. It reaches 0 dB at ω = K, and this K is the error constant K_v. If the line bends before, extend it.'] },
    { h: 'From the plot back to G', p: ['A plot falls with -20 from the left, becomes flat at 4 rad/s, and falls again with -20 from 60 rad/s. So there is 1/s, a zero at 4 and a pole at 60: G = K(1 + s/4)/(s(1 + s/60)).', 'One point gives K. If the first line has 26 dB at ω = 0.5, then K/0.5 = 20, because 20 log 20 = 26. So K = 10.'] },
    { h: 'Special cases', p: ['Two complex poles with the damping ζ cause a slope of -40 above ω_n. For ζ < 0.707 there is a peak with the height 1/(2ζ√(1 - ζ²)) at ω_n√(1 - 2ζ²).', 'A zero on the right, 1 - s/a, has the same size as 1 + s/a but the phase of a pole. A delay e^(-sT) leaves the gain at 0 dB and gives the phase -ωT in radians. Both can be seen only in the phase plot.'] },
  ],
  words: [['decibel (dB)', '20 log₁₀ of a gain'], ['decade', 'a factor of 10 in frequency'], ['corner frequency', 'where the slope of the line changes'], ['slope', 'dB per decade'], ['phase', 'the shift of the sine wave'], ['type', 'the number of factors 1/s in the open loop'], ['non-minimum phase', 'a system with a zero on the right or a delay']],
  ask: [['What is a gain of 0.01 in dB?', '-40 dB.'], ['G = 80/(s + 8). What are the gain at low frequencies and the corner?', '10, which is 20 dB, and 8 rad/s.'], ['What is the phase of 1/(s(1 + s/3)) at ω = 3 rad/s?', '-90° - 45° = -135°.']],
},
nyquistcrit: {
  parts: [
    { h: 'Testing without danger', p: ['If a loop is closed and unstable, a machine can be damaged. So we want to know the answer before. The open loop can often be measured safely: send in sine waves and note size and phase of the answer. The Nyquist criterion tells from these data if the closed loop will be stable. It also works with delays, where the Routh table fails.'] },
    { h: 'The dangerous point -1', p: ['GH is the gain once round the loop, before the subtraction. Assume GH(jω) = -1 at some ω. Then a sine wave comes back with the same size and the opposite sign. It is subtracted, so it is really added with the right sign. The wave keeps itself alive without any input.', 'So 1 + GH = 0 belongs to -1 in the plane of GH. The Nyquist plot draws the complex number G(jω)H(jω) for all ω, and we look at how it passes -1.'] },
    { h: 'The criterion', p: ['P is the number of open-loop poles on the right, and Z the number of closed-loop poles on the right. N is the number of turns of the plot round -1, counted against the clock. Then N = P - Z.', 'The reason: 1 + GH has its zeros at the closed-loop poles and its poles at the open-loop poles. If s goes round the whole right half plane with the clock, each zero inside turns the value of 1 + GH once round 0 with the clock. Each pole turns it once against the clock. Turns of 1 + GH round 0 are turns of GH round -1.', 'Stable means Z = 0, so N = P. If the open loop is stable, P = 0, and the plot must not go round -1. Some books count with the clock. Then N = Z - P.'] },
    { h: 'How far from the danger?', p: ['The gain margin GM: find the frequency where the phase is -180°. There, GM = 1/|GH|. It says by which factor the gain may grow until the loop is unstable.', 'The phase margin PM: find the frequency ω_gc where |GH| = 1. There, PM = 180° + phase. It says how much phase may still be lost. In usual systems with P = 0 both margins must be positive (GM in dB).'], pic: r`   where?              what do we read?

   phase is -180°      |GH|  = 1/GM
   |GH| is 1           phase = -180° + PM

   Both margins ask: how far is GH from -1?` },
    { h: 'Example: gain margin', p: ['GH = 5/(s(s + 2)(s + 3)). Multiply out: s³ + 5s² + 6s. With s = jω it is -5ω² + j(6ω - ω³). The phase of GH is -180° if the imaginary part is 0, so ω² = 6. Then GH = 5/(-5 × 6) = -1/6. So GM = 6, which is 15.6 dB.', 'The Routh test says the same: s³ + 5s² + 6s + K is stable for K < 30, and 30/5 = 6.'] },
    { h: 'Example: phase margin and delay', p: ['For the same loop a program finds |GH| = 1 at ω_gc = 0.756 rad/s. The phase there is -90° - arctan(0.756/2) - arctan(0.756/3) = -124.8°. So PM = 55°.', 'A delay T adds the phase -ωT in radians. The loop can take PM/ω_gc, with PM in radians: 0.963/0.756 = 1.27 s.'], code: r`from cmath import phase
from math import pi, degrees
GH = lambda w: 5 / (1j*w * (1j*w + 2) * (1j*w + 3))
a, b = 0.1, 2.0                 # |GH| falls from a to b
for _ in range(50):
    m = (a + b) / 2
    if abs(GH(m)) > 1: a = m
    else: b = m
PM = pi + phase(GH(a))
print(round(a, 3), round(degrees(PM), 1), round(PM / a, 2))`, lang: 'py', out: '0.756 55.2 1.27\n' },
    { h: 'What the margins tell', p: ['A plot that passes near -1 means that the closed loop is stable but swings strongly. For second-order systems PM in degrees is about 100 × ζ, up to ζ = 0.6. So a phase margin of 50° means ζ ≈ 0.5 and an overshoot of about 16%.', 'If the phase never reaches -180°, as with one or two poles, the gain margin is infinite. If P is not 0, too little gain can also make the loop unstable.'] },
  ],
  words: [['Nyquist plot', 'GH(jω) drawn in the complex plane for all ω'], ['P', 'open-loop poles on the right'], ['Z', 'closed-loop poles on the right'], ['N', 'turns round -1 against the clock'], ['gain margin', '1/|GH| where the phase is -180°'], ['phase margin', '180° + phase where |GH| = 1'], ['ω_gc', 'the frequency where |GH| = 1']],
  ask: [['Where the phase is -180°, |GH| = 0.25. By which factor may the gain grow?', 'By 4, about 12 dB.'], ['P = 1, and the plot goes once round -1 against the clock. Is the closed loop stable?', 'Yes. Z = P - N = 0.'], ['At |GH| = 1 the phase is -140°. What is the phase margin?', '40°.']],
},
compensators: {
  parts: [
    { h: 'One knob is not enough', p: ['A large gain makes the error small, but it lowers the phase margin, and the output swings. A small gain is calm but not exact. With the gain alone we can only choose a compromise. A compensator is a small transfer function in front of the plant that changes the loop in a useful range of frequencies.'] },
    { h: 'The three parts of PID', p: ['P, proportional: the output is K_p e. It reacts at once. But to give a constant output it needs a constant error, so usually an error remains.', 'I, integral: the output is K_i∫e dt. It grows as long as an error exists, so in the end the error for a step is 0. But it reacts late and turns the phase by -90°. This lowers the margin.', 'D, derivative: the output is K_d de/dt. It looks at how fast the error changes and brakes in time. This adds damping. It cannot remove a constant error, and it makes noise larger.'], pic: r`            +--[ K_p   ]--+
            |             |
   e ---->--+--[ K_i/s ]--+--(+)---> to the plant
            |             |
            +--[ K_d s ]--+` },
    { h: 'P against PI', p: ['The program controls the plant x′ = -x + u to the wish 1. With K_p = 4 alone, the end value is 4/(1 + 4) = 0.8. With K_i = 2 in addition it reaches 1.'], code: r`def end(Kp, Ki, dt=0.001):
    x = s = 0.0
    for _ in range(20000):          # 20 seconds
        e = 1 - x
        s += e * dt                 # integral of e
        x += (-x + Kp * e + Ki * s) * dt
    return round(x, 3)
print(end(4, 0), end(4, 2))`, lang: 'py', out: '0.8 1.0\n' },
    { h: 'Design with PD', p: ['The plant is 1/(s(s + 2)), and the controller K_p + K_d s, with unity feedback. We want ω_n = 5 rad/s and ζ = 0.6.', 'The characteristic equation is s² + 2s + K_d s + K_p = 0, so s² + (2 + K_d)s + K_p = 0. Compare with s² + 2ζω_n s + ω_n². K_p = 25 and 2 + K_d = 6, so K_d = 4. K_p sets the speed, and K_d sets the damping.'] },
    { h: 'Lead: more phase', p: ['A real circuit cannot build a pure derivative. The lead compensator (1 + aTs)/(1 + Ts) with a > 1 does nearly the same in a limited range. Its zero -1/(aT) lies nearer to 0 than its pole -1/T.', 'Between the two corners it adds positive phase. The maximum is in the middle on the logarithmic axis, at ω = 1/(T√a), with sin φ = (a - 1)/(a + 1). If this is placed near ω_gc, the phase margin grows. The gain rises by √a there, so the bandwidth also grows.', 'Example: (1 + 0.4s)/(1 + 0.1s). a = 4, sin φ = 3/5, so φ = 36.9° at ω = 1/(0.1 × 2) = 5 rad/s. The corners are 2.5 and 10, and √(2.5 × 10) = 5.'] },
    { h: 'Lag: more accuracy', p: ['The lag compensator (1 + Ts)/(1 + bTs) with b > 1 has its pole nearer to 0. At low frequencies its gain is 1, and at high frequencies it is 1/b. So the total gain can be raised by b without changing much near ω_gc. The steady-state error becomes smaller, almost as with a PI controller.', 'The price is a slower response. Quick test for a given (s + z)/(s + p): z < p is lead, and z > p is lag.'] },
    { h: 'Finding the numbers in practice', p: ['If no formula of the plant is known, Ziegler and Nichols gave a recipe. Use only K_p and raise it until the output swings steadily. This gain is K_u, and the period is P_u. Then take K_p = 0.6K_u, T_i = P_u/2 and T_d = P_u/8, where T_i = K_p/K_i and T_d = K_d/K_p. These are starting values.', 'If a valve is already fully open, the I part must be stopped. Otherwise it goes on growing and causes a large overshoot later. This is called integral wind-up.'] },
  ],
  words: [['compensator', 'a transfer function added to improve the loop'], ['PID', 'proportional, integral and derivative parts'], ['lead', 'zero nearer to 0, adds phase, makes the loop faster'], ['lag', 'pole nearer to 0, improves the accuracy'], ['K_u, P_u', 'gain and period of the steady swinging'], ['wind-up', 'the integral grows while the actuator is at its limit']],
  ask: [['Is (s + 8)/(s + 1) lead or lag?', 'Lag. The pole -1 is nearer to 0.'], ['A lead has a = 3. What is its largest phase?', 'sin φ = 2/4, so 30°.'], ['Which part of a PID removes the last constant error?', 'The I part.']],
},
statespace: {
  parts: [
    { h: 'What must be known about now', p: ['To predict the flight of a ball, its position is not enough. Its speed is needed too. But with both, the earlier way of the ball does not matter. Such a smallest set of numbers that describes the present fully is called the state.', 'In a circuit the state consists of the capacitor voltages and the coil currents, because these cannot jump and they store energy. An equation of order n needs n state variables. A transfer function shows only input and output. The state shows also the inside, and several inputs are no problem.'] },
    { h: 'The two equations', p: ['x is the column of the state variables, u the input and y the output. x′ = Ax + Bu says how the state changes. y = Cx + Du says what is measured. A, B, C and D are matrices.', 'Example: y″ + 3y′ + 2y = u. Choose x₁ = y and x₂ = y′. Then x₁′ = x₂ and x₂′ = -2x₁ - 3x₂ + u. This form, with the coefficients in the last row, is called companion form.'], pic: r`   | x1' |   |  0   1 | | x1 |   | 0 |
   |     | = |        | |    | + |   | u
   | x2' |   | -2  -3 | | x2 |   | 1 |

   y = | 1  0 | x` },
    { h: 'To the transfer function', p: ['Apply the Laplace transform with zero initial state: sX = AX + BU. So (sI - A)X = BU and X = (sI - A)⁻¹BU. Therefore G(s) = C(sI - A)⁻¹B + D.', 'The inverse contains 1/det(sI - A). So the poles are the roots of det(sI - A) = 0, and these are the eigenvalues of A. For a 2 × 2 matrix, det(sI - A) = s² - (trace)s + det A.', 'In the example the trace is -3 and the determinant 2. s² + 3s + 2 = 0 gives the poles -1 and -2, and G = 1/(s² + 3s + 2), as expected.'] },
    { h: 'The solution in time', p: ['For one variable x′ = ax has the solution e^(at)x(0). For a matrix it is x(t) = e^(At)x(0), where e^(At) is the inverse Laplace transform of (sI - A)⁻¹. It is called the state transition matrix.', 'In the example the first entry of (sI - A)⁻¹ is (s + 3)/((s + 1)(s + 2)) = 2/(s + 1) - 1/(s + 2). So the first entry of e^(At) is 2e^(-t) - e^(-2t).', 'Two checks: at t = 0, e^(At) must be I, and here 2 - 1 = 1. Its derivative at 0 must be A, and here -2 + 2 = 0. Do not take e to the power of each entry. This is right only for a diagonal matrix.'] },
    { h: 'Controllable and observable', p: ['Controllable: the input can bring the state from any point to any other. For two states the test is det[B, AB] ≠ 0. Observable: the initial state can be found from the output. The test is that the matrix with the rows C and CA has a determinant that is not 0.', 'In the example B = (0, 1) and AB = (1, -3). The determinant is 0 × (-3) - 1 × 1 = -1, so it is controllable. C = (1, 0) and CA = (0, 1) give 1, so it is observable.', 'If a pole and a zero cancel in G(s), at least one of the two properties is missing. A part of the system is then hidden.'] },
    { h: 'Moving the poles', p: ['If all states are measured, use u = -Kx. Then x′ = (A - BK)x, and the new poles are the eigenvalues of A - BK. If the system is controllable, they can be placed anywhere, as long as complex ones come in pairs.', 'Example: we want the poles -4 and -5, so s² + 9s + 20. With u = -k₁x₁ - k₂x₂ the equation becomes s² + (3 + k₂)s + (2 + k₁). So k₁ = 18 and k₂ = 6.'], code: r`def poles(a, b, c, d):            # eigenvalues of a 2 x 2
    t, det = a + d, a * d - b * c
    r = (t * t - 4 * det) ** 0.5
    return (t + r) / 2, (t - r) / 2
k1, k2 = 18, 6
print(poles(0, 1, -2, -3), poles(0, 1, -2 - k1, -3 - k2))`, lang: 'py', out: '(-1.0, -2.0) (-4.0, -5.0)\n' },
  ],
  words: [['state', 'the smallest set of numbers that describes the present'], ['A, B, C, D', 'the matrices of the state equations'], ['companion form', 'A with the coefficients of the equation in one row'], ['eigenvalues of A', 'the poles of the system'], ['e^(At)', 'the state transition matrix'], ['controllable', 'the input can reach every state'], ['observable', 'the output reveals the initial state']],
  ask: [['A has the rows (0, 1) and (-12, -7). What are the poles?', 's² + 7s + 12 = 0, so -3 and -4.'], ['How many state variables does a circuit with one coil and two independent capacitors have?', '3.'], ['A is diagonal with -1 and -4, and B = (0, 1). Is the system controllable?', 'No. The input never reaches the first state.']],
},
ctlindustry: {
  parts: [
    { h: 'From formula to factory', p: ['A PID formula gives a number. In a factory this number must move something, such as a valve, a motor or a heater, and it must do so for many years. This lesson describes the usual devices and the usual ways to connect loops. In the exam these questions are mostly short and ask for facts.'] },
    { h: 'Control valves', p: ['A control valve changes the opening in a pipe. In the narrow place the pressure difference ΔP turns into speed, and ΔP is proportional to density × speed². So the flow goes with the square root: Q = C_v √(ΔP/SG). C_v describes the size of the valve. SG is the density compared with water.', 'Example: C_v = 10 and ΔP = 9 give 30 units of water. With an oil of SG = 0.81 the flow is 10 × √(9/0.81) = 33.3 units. To double the flow, ΔP must be four times as large.'] },
    { h: 'Valve curves and safety', p: ['The lift x goes from 0 (closed) to 1 (open). In a linear valve the flow is proportional to x. In an equal percentage valve Q = Q_min R^x, so equal steps of x multiply the flow by equal factors. A quick opening valve gives most of the flow at the beginning.', 'Many valves are moved by air pressure against a spring. If the air is lost, the spring wins. "Air to open" therefore means fail closed, which is right for fuel gas. "Air to close" means fail open, which is right for cooling water. Always ask what is safe without air.'], code: r`R = 50                      # equal percentage valve
q = [R ** (i / 4) for i in range(5)]
print([round(v, 1) for v in q])
print([round(b / a, 2) for a, b in zip(q, q[1:])])`, lang: 'py', out: '[1.0, 2.7, 7.1, 18.8, 50.0]\n[2.66, 2.66, 2.66, 2.66]\n' },
    { h: 'Motors for positions', p: ['A stepper motor turns by a fixed angle for each electrical pulse. Step angle = 360°/(steps per turn). With 200 steps per turn it is 1.8°, and 2.5 turns need 500 pulses. It needs no sensor, as long as the load is not too heavy and no step is lost.', 'A servo motor measures its position and corrects it in a closed loop. It is used if the load changes or the movement must be fast.'] },
    { h: 'On-off control', p: ['A fridge switches its motor only on or off. With a single limit it would switch all the time. So there are two limits, and between them the state is kept. The temperature then swings a little between the limits. It is cheap, and good enough if the plant is slow.'] },
    { h: 'Connecting loops', p: ['Cascade: an outer, slow controller does not move the valve itself. It gives the goal to an inner, fast controller. For a heater the outer loop controls the temperature and the inner one the steam flow. If the steam pressure changes, the inner loop corrects the flow before the temperature notices.', 'Feed-forward: a disturbance is measured, and the controller acts before the output changes. It cannot see its own mistakes, so it is used together with feedback.', 'Ratio control: one flow is measured, and the other one follows in a fixed ratio, such as air to fuel in a burner.'], pic: r`   goal T             goal F
    --->[ outer, slow ]--->[ inner, fast ]--> valve
           ^                  ^                 |
           |                  +--- flow F ------+
           +------ temperature T --- heater <---+` },
    { h: 'The computers', p: ['A PLC is a strong small computer for on-off logic. It reads all inputs, solves its program, writes all outputs, and starts again. One round is called a scan. The program is often drawn as a ladder diagram, where contacts in series mean AND, and contacts in parallel mean OR.', 'A DCS consists of many controllers spread over a plant and joined by a network. It suits continuous processes, such as a refinery. SCADA watches and commands places that are far away, such as pumps and pipelines.'] },
  ],
  words: [['C_v', 'a number for the size of a valve'], ['fail closed', 'the valve closes when the air is lost'], ['stepper motor', 'turns by a fixed angle per pulse'], ['cascade', 'an outer loop gives the goal to an inner loop'], ['feed-forward', 'acts on a measured disturbance before the output changes'], ['PLC', 'a strong computer for on-off logic'], ['SCADA', 'watches and commands distant places']],
  ask: [['A valve passes 12 units at ΔP = 4. What does it pass at ΔP = 9?', '12 × 3/2 = 18 units.'], ['Which loop of a cascade must be the faster one?', 'The inner one.'], ['In a ladder diagram two contacts are parallel. Which logic is it?', 'OR.']],
},
};
