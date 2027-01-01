import type { Easy } from './easy';
const r = String.raw;
export const EASY_NW: Record<string, Easy> = {
nodemesh: {
  parts: [
    { h: 'From a drawing to equations', p: ['Two resistors on a battery can be solved with the law of Ohm, V = IR. With two sources and five resistors this is not enough, because every current depends on all parts.', 'Two laws turn every such circuit into a system of linear equations. Everything else in this lesson is only a good way to write these equations with few unknowns.'] },
    { h: 'The two laws of Kirchhoff', p: ['A node is a point where several parts are connected by wires. The current law, KCL: the sum of the currents that flow into a node equals the sum of those that flow out. The reason is that charge cannot collect there.', 'The voltage law, KVL: if you go round any closed loop, all voltages add up to 0. Each point has one fixed potential, so after a full round you are back at the same value.', 'Two short cuts follow. Resistors in series carry the same current, so R = R₁ + R₂. In parallel they have the same voltage, so R = R₁R₂ / (R₁ + R₂).'] },
    { h: 'Dividers', p: ['If R₁ and R₂ are in series at a voltage V, R₂ gets the part V₂ = V R₂ / (R₁ + R₂). The larger resistor gets the larger voltage. This holds only if no further current leaves between them.', 'If a current I splits into R₁ and R₂ in parallel, then I₁ = I R₂ / (R₁ + R₂). The other resistor stands on top, because the smaller resistor gets the larger current.'] },
    { h: 'Node analysis', p: ['Choose one node as ground with 0 V. The unknowns are the voltages of the other nodes. At each of them, write KCL: the sum of (V - Vₖ)/Rₖ over all resistors, which are the currents that leave, equals the current that sources feed in.', 'Example: a node V is connected to 18 V through 3 Ω and to ground through 6 Ω, and a source feeds in 2 A. (V - 18)/3 + V/6 = 2. Multiply by 6: 2V - 36 + V = 12, so V = 16 V.', 'If an ideal voltage source lies between two unknown nodes, its current is not known. Then put both nodes into one supernode, write KCL for both together, and add the equation of the source.'], pic: r`             V = 16
   18 V --[3]--+--[6]-- ground
               |
              2 A in

   leaving:  (16 - 18)/3 + 16/6 = 2` },
    { h: 'A supernode', p: ['A source of 4 V lies between V₁ and V₂, with V₁ - V₂ = 4. V₁ is connected to ground through 2 Ω and V₂ through 4 Ω, and 5 A flow into V₁.', 'KCL for both nodes together: V₁/2 + V₂/4 = 5. With V₁ = V₂ + 4 this is V₂/2 + 2 + V₂/4 = 5. So V₂ = 4 V and V₁ = 8 V. Check: 4 A + 1 A = 5 A.'] },
    { h: 'Mesh analysis', p: ['A mesh is a loop without another loop inside. Draw one current in each mesh, all turning in the same direction. Write KVL for each. A resistor that belongs to two meshes carries the difference of the two currents.', 'Example: left mesh with 16 V and 2 Ω, right mesh with 4 Ω, and 4 Ω shared. Left: 2i₁ + 4(i₁ - i₂) = 16. Right: 4i₂ + 4(i₂ - i₁) = 0, so i₁ = 2i₂. Then 12i₂ - 4i₂ = 16. So i₂ = 2 A and i₁ = 4 A. The shared resistor carries 2 A.', 'With n nodes there are n - 1 node equations. With b branches there are b - n + 1 mesh equations. Choose the smaller number.'] },
    { h: 'Power as a check', p: ['A resistor takes P = VI = I²R = V²/R. A source gives power if the current leaves at its plus end. Otherwise it takes power, like a battery that is being charged.', 'In every circuit the power given equals the power taken. In the node example, the 2 A source gives 16 × 2 = 32 W and the 18 V source gives 18 × 2/3 = 12 W. The resistors take 2²/3 + 16²/6 = 44 W.'], code: r`V = 16
given = V * 2 + 18 * (18 - V) / 3
taken = (18 - V) ** 2 / 3 + V ** 2 / 6
print(round(given, 6), round(taken, 6))`, lang: 'py', out: '44.0 44.0\n' },
  ],
  words: [['node', 'a point where parts are connected'], ['KCL', 'currents in = currents out'], ['KVL', 'the voltages round a loop add up to 0'], ['ground', 'the node that is called 0 V'], ['supernode', 'two nodes joined by a voltage source, treated together'], ['mesh', 'a loop with no other loop inside']],
  ask: [['12 V lie on 2 Ω and 4 Ω in series. What is the voltage of the 4 Ω resistor?', '12 × 4/6 = 8 V.'], ['A node is connected to 10 V through 1 Ω and to ground through 1 Ω. What is its voltage?', '(V - 10) + V = 0, so 5 V.'], ['The mesh currents 5 A and 3 A turn in the same direction. What flows in the shared resistor?', '2 A.']],
},
nettheorems: {
  parts: [
    { h: 'A box with two wires', p: ['A loudspeaker is connected to an amplifier with many parts inside. We want to try several loudspeakers. Must we solve the whole amplifier again for each one?', 'No. Seen from two wires, every circuit of linear parts behaves in a very simple way: the voltage falls along a straight line when the current grows. Linear means that doubling all sources doubles all voltages and currents. A straight line is fixed by two numbers.'] },
    { h: 'Thevenin and Norton', p: ['Thevenin: the box can be replaced by one voltage source V_th in series with one resistor R_th. V_th is the voltage of the open wires, without a load. If the wires are short-circuited, the current is I_sc = V_th / R_th. So R_th = V_oc / I_sc.', 'Norton: the same box is a current source I_sc with R_th in parallel. Both descriptions give the same values for every load.'], pic: r`   V at the wires
   V_th |*
        |   *
        |      *      slope = -R_th
        |         *
      0 +------------*---> I
                    I_sc` },
    { h: 'Finding R_th', p: ['If all sources are independent, switch them off and compute the resistance seen from outside. A voltage source with 0 V is a wire. A current source with 0 A is a gap.', 'Example: 20 V in series with 4 Ω, then 12 Ω across, then 2 Ω in the wire to the output. Without a load no current flows in the 2 Ω, so V_th = 20 × 12/16 = 15 V. Switched off: 4 and 12 in parallel give 3, and R_th = 3 + 2 = 5 Ω. A load of 10 Ω gets 15/15 = 1 A.', 'Dependent sources must not be switched off, because they react to the circuit. Feed in 1 A from outside and compute the voltage V. Then R_th = V/1. Example: 4 Ω across the wires and a dependent source that feeds 0.15V into the upper wire. 1 + 0.15V = V/4 gives V = 10, so R_th = 10 Ω.'] },
    { h: 'Superposition', p: ['In a linear circuit every voltage is the sum of the effects of the independent sources, each one alone with the others switched off.', 'Example: a node with 12 Ω to ground gets 12 V through 4 Ω and 3 A directly. 12 V alone: 12 × 12/16 = 9 V. 3 A alone: 3 × (4 ∥ 12) = 3 × 3 = 9 V. Together 18 V. The sign ∥ means "in parallel with".', 'Powers cannot be added like this, because they contain a square. Each source alone gives 9²/12 = 6.75 W in the 12 Ω, but the true value is 18²/12 = 27 W.'] },
    { h: 'The largest power', p: ['Which load R takes the most power from a given box? The current is V_th / (R_th + R), so P = V_th² R / (R_th + R)². The derivative is 0 for R = R_th, and then P = V_th² / (4R_th).', 'For our box this is 225/20 = 11.25 W. The program tries some loads.', 'In this case the same power is lost inside the box, so only 50% is used. For a power line this would be far too bad. And note that the rule is for a free choice of R. If R is fixed, a smaller R_th is always better.'], code: r`for R in [1, 3, 5, 7, 20]:
    i = 15 / (5 + R)
    print(R, round(i * i * R, 2))`, lang: 'py', out: '1 6.25\n3 10.55\n5 11.25\n7 10.94\n20 7.2\n' },
    { h: 'Star and delta', p: ['Sometimes three resistors form a triangle, a delta, and are neither in series nor in parallel. Then replace them by a star with a new node in the middle. The star resistor at a corner is the product of the two delta resistors at this corner, divided by the sum of all three.', 'With 10 Ω, 15 Ω and 25 Ω the sum is 50, and the corner between 10 and 25 gets 250/50 = 5 Ω. Three equal resistors simply become one third.', 'Look first for a balanced bridge. If R₁/R₂ = R₃/R₄, both middle points have the same voltage. No current flows between them, and the resistor there can be removed.'] },
  ],
  words: [['V_th', 'the voltage without a load'], ['R_th', 'V_oc / I_sc, the resistance seen from outside'], ['Norton', 'a current source with R_th in parallel'], ['superposition', 'add the effects of the single sources'], ['dependent source', 'its value depends on another voltage or current'], ['matched load', 'R = R_th, for the largest power'], ['balanced bridge', 'no current flows in the middle branch']],
  ask: [['V_oc = 12 V and I_sc = 4 A. What is R_th?', '3 Ω.'], ['V_th = 10 V and R_th = 5 Ω. What is the largest load power?', '100/20 = 5 W.'], ['What becomes of a current source that is switched off?', 'A gap, because no current may flow.']],
},
transients: {
  parts: [
    { h: 'Parts that store energy', p: ['A resistor has no memory. Its current follows the voltage at once. A capacitor stores energy in an electric field, ½CV², and a coil stores it in a magnetic field, ½LI². Energy cannot change by a jump, because that would need infinite power.', 'Therefore the voltage of a capacitor and the current of a coil are continuous. Just after a switch is moved, at the time 0⁺, they still have the values they had before.'] },
    { h: 'The two laws', p: ['Capacitor: i = C dv/dt. Coil: v = L di/dt.', 'After a long time with constant sources nothing changes any more, so the derivatives are 0. Then a capacitor carries no current and acts like a gap. A coil has no voltage and acts like a wire.', 'In the first moment it is the other way round. An empty capacitor has 0 V, like a wire. A coil without current keeps 0 A, like a gap.'], pic: r`                  at 0+ (empty)     after long time
   capacitor      wire              gap
   coil           gap               wire` },
    { h: 'The equation and its solution', p: ['Let a capacitor be charged by V through R. KVL: R C dv/dt + v = V. Write τ = RC and v(∞) = V: τ dv/dt = v(∞) - v. So the speed of the change is proportional to the distance from the end value.', 'Let y be this distance. Then dy/dt = -y/τ, and y = y(0) e^(-t/τ). So for every voltage and every current in such a circuit: x(t) = x(∞) + [x(0⁺) - x(∞)] e^(-t/τ).', 'You never need to solve the equation again. Three numbers are enough: the start value, the end value and τ.'] },
    { h: 'The time constant', p: ['τ = RC for a capacitor and τ = L/R for a coil. R is the resistance that the capacitor or coil sees, with all independent sources switched off. This is the Thevenin resistance.', 'After 1τ the distance from the end has fallen to e⁻¹ = 37%, so 63% of the change is done. After 5τ less than 1% is left.', 'Example: 2 kΩ and 50 µF give τ = 0.1 s. Charged from 0 to 12 V, the voltage after 0.1 s is 12 × 0.632 = 7.59 V.'], code: r`from math import exp
def x(t, start, end, tau):
    return end + (start - end) * exp(-t / tau)
for t in [0, 0.1, 0.2, 0.5]:
    print(t, round(x(t, 0, 12, 0.1), 2))`, lang: 'py', out: '0 0.0\n0.1 7.59\n0.2 10.38\n0.5 11.92\n' },
    { h: 'Example with a divider', p: ['A source of 24 V is connected through 6 Ω to a capacitor of 0.5 F, and 3 Ω lie parallel to the capacitor. At t = 0 the capacitor is empty.', 'End: the capacitor is a gap, so v(∞) = 24 × 3/9 = 8 V. The resistance: with the source as a wire, the capacitor sees 6 ∥ 3 = 2 Ω. So τ = 2 × 0.5 = 1 s. Therefore v(t) = 8(1 - e^(-t)) V.', 'The source current may jump. At 0⁺ the capacitor is like a wire, and 24/6 = 4 A flow. At the end it is 24/9 = 2.67 A.'] },
    { h: 'Coils', p: ['A source of 12 V is switched on a coil of 6 H through 3 Ω. Start 0 A, end 12/3 = 4 A, τ = 6/3 = 2 s. So i(t) = 4(1 - e^(-t/2)) A. At the end the coil stores ½ × 6 × 16 = 48 J.', 'If a switch now opens, the current must still continue for a moment. If it finds no path, the voltage becomes very high, and a spark appears at the switch. Car ignition uses this effect.'] },
    { h: 'Energy and special cases', p: ['If an empty capacitor is charged from a fixed voltage V, the source gives the charge CV and so the energy CV². The capacitor stores only ½CV². The other half is lost in the resistor, and this does not depend on R.', 'If a switch moves several times, begin a new curve each time. Its start value is the value of the old curve at this moment.'] },
  ],
  words: [['0⁺', 'the moment just after switching'], ['τ', 'the time constant, RC or L/R'], ['transient', 'the change between two steady states'], ['steady state', 'nothing changes any more'], ['x(∞)', 'the value after a long time'], ['½CV², ½LI²', 'the stored energy']],
  ask: [['R = 4 Ω and L = 2 H. What is τ?', '2/4 = 0.5 s.'], ['A capacitor has 5 V before a switch moves. What is its voltage at 0⁺?', 'Still 5 V.'], ['x starts at 10, ends at 2, and τ = 3 s. What is x after 3 s?', '2 + 8 × 0.368 = 4.94.']],
},
rlc: {
  parts: [
    { h: 'Two stores of energy', p: ['Connect a charged capacitor to a coil. The current grows, and the energy moves from the capacitor to the coil. When the capacitor is empty, the current is largest and charges the capacitor in the opposite direction. Without a resistor this goes on for ever.', 'A resistor takes energy away. So the swinging becomes smaller and smaller. If the resistor is strong enough, there is no swinging at all. The question is where the border lies.'] },
    { h: 'The equation', p: ['For R, L and C in series without a source, KVL gives L i″ + R i′ + i/C = 0. Try i = e^(st). Each derivative gives a factor s, and we get s² + (R/L)s + 1/(LC) = 0.', 'Write it as s² + 2αs + ω₀² = 0 with α = R/(2L) and ω₀ = 1/√(LC). ω₀ is the angular frequency without a resistor, and α says how fast the swinging dies out. The roots are s = -α ± √(α² - ω₀²).', 'For a parallel circuit the equation has the same form, but α = 1/(2RC). There a large resistor damps less, because it takes less current.'] },
    { h: 'Three cases', p: ['α > ω₀: two real negative roots, a sum of two falling exponentials. Overdamped, slow and without swinging.', 'α = ω₀: one double root, (A + Bt)e^(-αt). Critically damped, the quickest way to rest without swinging.', 'α < ω₀: complex roots -α ± jω_d with ω_d = √(ω₀² - α²). The solution is e^(-αt)(A cos ω_d t + B sin ω_d t). Underdamped, it swings with falling height.', 'In a series circuit the critical resistance follows from R/(2L) = 1/√(LC): R = 2√(L/C).'], pic: r`   roots in the complex plane

     over            critical         under
                                       x  j w_d
   --x----x--+     ----(xx)--+     ---:-----+
                                       x -j w_d
   two real        double           pair` },
    { h: 'Example', p: ['R = 4 Ω, L = 1 H and C = 0.05 F in series. α = 4/2 = 2 and ω₀² = 1/0.05 = 20, so ω₀ = 4.47. α < ω₀: underdamped, with ω_d = √(20 - 4) = 4 rad/s. The critical resistance would be 2√20 = 8.94 Ω.', 'The capacitor starts with 10 V, and no current flows. Then v(0) = 10 and v′(0) = 0. From v = e^(-2t)(A cos 4t + B sin 4t) we get A = 10 and -2A + 4B = 0, so B = 5.', 'The program compares this formula with many small steps in time.'], code: r`from math import exp, cos, sin
t = 0.3
print(round(exp(-2*t) * (10*cos(4*t) + 5*sin(4*t)), 2))
v, i, dt = 10.0, 0.0, 1e-5
for n in range(30000):
    i += (v - 4 * i) / 1 * dt      # L di/dt = v - R i
    v -= i / 0.05 * dt             # C dv/dt = -i
print(round(v, 2))`, lang: 'py', out: '4.55\n4.55\n' },
    { h: 'The Laplace method', p: ['The Laplace transform turns a function of time into a function of s. Its most useful property: a derivative becomes a product, x′ ↔ sX(s) - x(0⁻). So differential equations become ordinary equations.', 'In a circuit, R stays R, L becomes sL and C becomes 1/(sC). Then all rules for resistors can be used. A start current in a coil becomes an extra source L i(0⁻), and a start voltage of a capacitor an extra source v(0⁻)/s.', 'To go back, use a small table: 1 ↔ 1/s, e^(-at) ↔ 1/(s + a), t ↔ 1/s², sin ωt ↔ ω/(s² + ω²), cos ωt ↔ s/(s² + ω²).'] },
    { h: 'Going back to time', p: ['Divide the function into simple fractions. 12/(s(s + 3)) = A/s + B/(s + 3). Multiply by s and put s = 0: A = 12/3 = 4. Multiply by s + 3 and put s = -3: B = 12/(-3) = -4. So x(t) = 4 - 4e^(-3t).', 'If only the start or the end is asked, use limits. x(0⁺) is the limit of sX(s) for s → ∞, if X is a fraction with a smaller degree above than below. x(∞) is the limit for s → 0. The second rule holds only if all poles of sX(s) lie in the left half of the plane, so that x(t) really comes to rest. Here they give 0 and 4.'] },
  ],
  words: [['α', 'the damping, how fast the swinging dies out'], ['ω₀', '1/√(LC), the frequency without a resistor'], ['ω_d', 'the real frequency of an underdamped circuit'], ['critical damping', 'α = ω₀'], ['Laplace transform', 'turns derivatives into products with s'], ['pole', 'a value of s where the denominator is 0']],
  ask: [['Series circuit with R = 10 Ω, L = 1 H and C = 1/9 F. Which kind of damping is it?', 'α = 5 and ω₀ = 3, so overdamped.'], ['What is the Laplace transform of e^(-5t)?', '1/(s + 5).'], ['X(s) = 6/(s(s + 2)). What is x(∞)?', 'The limit of 6/(s + 2) for s → 0 is 3.']],
},
phasors: {
  parts: [
    { h: 'Why waves need their own method', p: ['The voltage of the mains is a sine wave. In a linear circuit all voltages and currents are then sine waves with the same frequency, after the start has died away. They differ only in size and in phase, which is the shift in time.', 'So we need only two numbers for each wave. One complex number contains both. The wave V cos(ωt + φ) is written as the complex number with the length V and the angle φ. It is called a phasor.'] },
    { h: 'Impedance', p: ['Write the wave as the real part of V e^(jωt), with j² = -1. A derivative then gives the factor jω. So v = L di/dt becomes V = jωL I, and i = C dv/dt becomes I = jωC V.', 'So each part has a complex "resistance" Z = V/I, called impedance: R for a resistor, jωL for a coil and 1/(jωC) = -j/(ωC) for a capacitor. All rules for resistors can be used with Z.', 'Write Z = R + jX. X is called reactance. |Z| = √(R² + X²) is the ratio of the sizes, and the angle of Z is the phase between voltage and current. In a coil the current is behind the voltage, and in a capacitor it is ahead.'], pic: r`   j axis
     |        * Z = 6 + j8
     |       /|
     |  10  / |  X = 8  (coil)
     |     /  |
     |    /53 |
     +---+----+------ real axis
         R = 6` },
    { h: 'Power', p: ['The effective value, or RMS value, of a sine wave is its peak divided by √2. With it, a resistor takes V²/R on average, as with constant voltage.', 'The product v × i has a constant part and a part that swings with 2ω and has the average 0. The constant part is the real power P = VI cos θ in watts. θ is the phase between V and I, and cos θ is the power factor.', 'The energy that swings to and fro between the source and the coils is described by the reactive power Q = VI sin θ, in VAR. Both are in the complex power S = V I* = P + jQ. I* is I with the opposite angle. |S| = VI is the apparent power, in VA.'] },
    { h: 'Example', p: ['Z = 6 + j8 Ω is connected to 50 V (RMS). |Z| = 10 Ω, so I = 5 A. The power factor is 6/10 = 0.6. P = 50 × 5 × 0.6 = 150 W, and also 5² × 6 = 150 W. Q = 250 × 0.8 = 200 VAR.', 'The wires must carry 5 A, although 3 A would be enough for 150 W. A capacitor in parallel can supply the 200 VAR locally. Then the source gives only 3 A, and less is lost in the wires.'], code: r`V, Z = 50, 6 + 8j
I = V / Z
S = V * I.conjugate()
print(round(abs(I), 3), round(S.real, 1), round(S.imag, 1))`, lang: 'py', out: '5.0 150.0 200.0\n' },
    { h: 'Resonance', p: ['In a series circuit Z = R + j(ωL - 1/(ωC)). At ω₀ = 1/√(LC) the two reactances cancel, and Z = R is as small as possible. The current is largest. In a parallel circuit the currents of coil and capacitor cancel, and the impedance is largest.', 'The quality Q = ω₀L/R says how sharp the resonance is. (This is another Q than the reactive power.) The bandwidth is ω₀/Q = R/L.', 'Example: R = 10 Ω, L = 50 mH and C = 20 µF. LC = 10⁻⁶, so ω₀ = 1000 rad/s. Q = 50/10 = 5, and the bandwidth is 200 rad/s. With 10 V the current is 1 A, and the coil has 50 V, which is Q times the source voltage.'] },
    { h: 'The load for the largest power', p: ['A source has the impedance Z_th = R_th + jX_th. If the load may be any impedance, choose its reactance as -X_th, so that both cancel, and then R = R_th as before. So Z_L = Z_th*, and P = V_th²/(4R_th) with the RMS value.', 'If the load can only be a resistor, X_th cannot be cancelled. Then the best choice is R = |Z_th|.', 'Example: V_th = 20 V and Z_th = 4 + j3 Ω. With 4 - j3 we get 400/16 = 25 W. With a pure resistor of 5 Ω it is 22.2 W.'] },
  ],
  words: [['phasor', 'a complex number with the size and phase of a wave'], ['impedance Z', 'V/I for waves'], ['reactance X', 'the imaginary part of Z'], ['RMS value', 'the peak of a sine wave divided by √2'], ['power factor', 'cos θ = P/|S|'], ['reactive power Q', 'energy that swings to and fro, in VAR'], ['resonance', 'the reactances of L and C cancel']],
  ask: [['Z = 5 + j12 Ω. What is |Z|?', '13 Ω.'], ['V = 100 V, I = 2 A (RMS) and cos θ = 0.8. What is P?', '160 W.'], ['L = 1 H and C = 0.01 F. What is ω₀?', '1/√0.01 = 10 rad/s.']],
},
twoport: {
  parts: [
    { h: 'A box with an input and an output', p: ['An amplifier, a filter and a long cable have something in common. There is a pair of wires for the input and a pair for the output. Often we do not want to know every part inside. We only want to predict what happens outside.', 'A pair of wires is called a port. At port 1 we have V₁ and I₁, and at port 2 V₂ and I₂. Both currents are counted as flowing into the box. For a linear box without independent sources, two of these four values determine the other two. So four numbers describe the whole box.'] },
    { h: 'The Z form', p: ['Express the voltages by the currents: V₁ = Z₁₁I₁ + Z₁₂I₂ and V₂ = Z₂₁I₁ + Z₂₂I₂.', 'To find Z₁₁ and Z₂₁, make I₂ = 0, so leave port 2 open. Then Z₁₁ = V₁/I₁ and Z₂₁ = V₂/I₁. For the other two leave port 1 open.', 'The T circuit is the standard example. With 4 Ω and 2 Ω in the arms and 6 Ω in the middle, Z₁₁ = 4 + 6 = 10 and Z₂₂ = 2 + 6 = 8. Only the middle part is common to both sides, so Z₁₂ = Z₂₁ = 6.'], pic: r`   I1 -->                     <-- I2
   o----[ 4 ]----+----[ 2 ]----o
   V1            |             V2
               [ 6 ]
                 |
   o-------------+-------------o` },
    { h: 'The Y form and the h form', p: ['Y expresses the currents by the voltages: I₁ = Y₁₁V₁ + Y₁₂V₂ and so on. To find the values, make a voltage 0, so short that port. As matrices, Y = Z⁻¹. This means the inverse of the whole matrix, and not 1/Z₁₁. In the example det Z = 80 - 36 = 44 and Y₁₁ = 8/44.', 'The h form mixes both: V₁ = h₁₁I₁ + h₁₂V₂ and I₂ = h₂₁I₁ + h₂₂V₂. It fits transistors, because h₂₁ is the current gain with a shorted output.'] },
    { h: 'The ABCD form', p: ['Here port 1 is expressed by port 2: V₁ = AV₂ - BI₂ and I₁ = CV₂ - DI₂. The minus signs are there because -I₂ is the current that leaves the box and enters the next one.', 'So if two boxes are connected one behind the other, the output of the first is the input of the second, and the matrices are multiplied in this order.', 'A resistor R in the upper wire has the rows (1, R) and (0, 1). A resistor R across the wires has (1, 0) and (1/R, 1). The program multiplies three such matrices and gets the T circuit.'], code: r`def times(M, N):
    return [[sum(M[i][k] * N[k][j] for k in (0, 1))
             for j in (0, 1)] for i in (0, 1)]
T = times(times([[1, 4], [0, 1]], [[1, 0], [1/6, 1]]),
          [[1, 2], [0, 1]])
print([[round(a, 3) for a in row] for row in T])
print(round(T[0][0] * T[1][1] - T[0][1] * T[1][0], 6))`, lang: 'py', out: '[[1.667, 7.333], [0.167, 1.333]]\n1.0\n' },
    { h: 'Connecting boxes', p: ['Ports in series carry the same current, and the voltages add. So the Z matrices are added. Ports in parallel have the same voltage, and the currents add. So the Y matrices are added. One behind the other: multiply the ABCD matrices.', 'Choose the form that fits the connection.'] },
    { h: 'Reciprocal and symmetric', p: ['A box of resistors, coils and capacitors, without dependent sources, is reciprocal: Z₁₂ = Z₂₁. In the other forms this is Y₁₂ = Y₂₁, h₁₂ = -h₂₁ and AD - BC = 1. The program shows this 1.', 'A box is symmetric if the two ports can be exchanged: in addition Z₁₁ = Z₂₂, or A = D. An amplifier is not reciprocal, because it works only in one direction.'] },
    { h: 'With a load', p: ['If Z_L is connected to port 2, V₂ = -Z_L I₂. Put this into the second Z equation: I₂ = -Z₂₁I₁ / (Z₂₂ + Z_L). Then the first gives Z_in = Z₁₁ - Z₁₂Z₂₁ / (Z₂₂ + Z_L).', 'With a load of 4 Ω: 10 - 36/12 = 7 Ω. Check by combining resistors: 2 + 4 = 6, in parallel with 6 gives 3, and 4 + 3 = 7.', 'Not every form exists for every box. A single resistor in the upper wire has no Z form, because I₁ and I₂ cannot be chosen freely.'] },
  ],
  words: [['port', 'a pair of wires, input or output'], ['Z form', 'voltages from currents, found with open ports'], ['Y form', 'currents from voltages, found with shorted ports'], ['h form', 'mixed, used for transistors'], ['ABCD form', 'port 1 from port 2, used for chains'], ['reciprocal', 'Z₁₂ = Z₂₁']],
  ask: [['A T circuit has 1 Ω and 2 Ω in the arms and 3 Ω in the middle. What are Z₁₁ and Z₁₂?', '4 Ω and 3 Ω.'], ['Two boxes are connected in parallel at both ports. Which matrices are added?', 'The Y matrices.'], ['A box of resistors has A = 2, D = 3 and C = 1 S. What is B?', '6 - B = 1, so B = 5 Ω.']],
},
};
