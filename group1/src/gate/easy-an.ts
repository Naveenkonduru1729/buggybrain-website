import type { Easy } from './easy';
const r = String.raw;
export const EASY_AN: Record<string, Easy> = {
diodecircuits: {
  parts: [
    { h: 'A part that decides', p: ['The mains gives a voltage that changes its sign 100 times per second. A phone needs a constant voltage. Resistors, coils and capacitors cannot turn one into the other, because they treat both directions alike. A diode does not: it conducts only in one direction.'] },
    { h: 'Simple models', p: ['The exact diode equation is exponential and hard to use by hand. Two simple models are enough here. The ideal diode is a wire in the forward direction and a gap in reverse. The second model has a constant 0.7 V when it conducts.', 'The method for every circuit: guess for each diode whether it is on or off. Replace it by its model and calculate. Then check. A diode that is on must carry a current in the forward direction. A diode that is off must have less than 0.7 V (or 0 V for the ideal one). If a check fails, guess again.'] },
    { h: 'Rectifiers', p: ['Half-wave: one diode passes only the positive halves of a sine wave with the peak V_m. The average is V_m/π, and the RMS value is V_m/2.', 'Full-wave: four diodes in a bridge turn the negative halves round. The average is 2V_m/π, and the RMS value is V_m/√2. In a bridge two diodes are always in series with the load, so with real diodes 1.4 V are lost.', 'PIV is the largest reverse voltage that a diode must withstand. It is V_m in a half-wave circuit and in a bridge. In a circuit with a centre-tapped transformer and two diodes it is 2V_m. These values are for a resistive load.'], pic: r`   input      half-wave      full-wave
    /\          /\             /\  /\
   /  \        /  \           /  \/  \
   -----\--/   -----+----+    ---------
         \/` },
    { h: 'Smoothing', p: ['A capacitor parallel to the load is charged at each peak. Between two peaks the diode is off, and the capacitor alone feeds the load with the current I. It loses the charge I × T, where T is the time between two peaks. So the voltage falls by ΔV = I T/C. This variation is called ripple.', 'For a half-wave rectifier T = 1/f, and for a full-wave rectifier T = 1/(2f). Example: 50 Hz, full-wave, 0.2 A and 2000 µF give ΔV = 0.2/(100 × 0.002) = 1 V.', 'The formula assumes that the ripple is small compared with the voltage.'] },
    { h: 'Zener regulator', p: ['A Zener diode in breakdown has an almost constant voltage V_Z. Put it parallel to the load, with a resistor R in front. R carries (V_in - V_Z)/R. The load takes its part, and the rest flows through the Zener diode.', 'Example: V_in = 18 V, R = 200 Ω, V_Z = 8 V and a load of 400 Ω. R carries 10/200 = 50 mA. The load takes 8/400 = 20 mA. So 30 mA flow in the Zener diode, and it takes 240 mW.', 'If V_in changes, only the Zener current changes. It must never become 0. The worst case is the smallest V_in with the largest load current.'] },
    { h: 'Clippers', p: ['A clipper cuts a signal above or below a level. Example: the input comes through a resistor, and an ideal diode leads from the output to a battery of 3 V. As soon as the output would exceed 3 V, the diode conducts and holds it at 3 V. Below that the diode is off, and the output follows the input.', 'With a second diode the other way, to -4 V, the output stays between -4 and 3 V. With real diodes add 0.7 V to each level.'], code: r`def out(v, high=3, low=-4):     # ideal diodes
    if v > high: return high    # upper diode is on
    if v < low:  return low     # lower diode is on
    return v                    # both are off
print([out(v) for v in [0, 2, 5, 1, -3, -6]])`, lang: 'py', out: '[0, 2, 3, 1, -3, -4]\n' },
    { h: 'Clampers', p: ['A clamper moves a signal up or down without changing its shape. A capacitor in series is charged once through a diode up to a peak, and then keeps this voltage like a battery.', 'If a wave between -5 V and 5 V is clamped so that its lowest point is 0, the output goes from 0 to 10 V. The distance between top and bottom stays the same. This is the difference to a rectifier.', 'If several diodes have their cathodes connected, only the one with the highest anode conducts. It reverses all the others.'] },
  ],
  words: [['rectifier', 'makes one direction out of two'], ['PIV', 'the largest reverse voltage of a diode'], ['ripple', 'the rest of the variation after smoothing'], ['regulator', 'keeps a voltage constant'], ['clipper', 'cuts a signal at a level'], ['clamper', 'moves a signal by a constant voltage']],
  ask: [['A bridge rectifier has V_m = 31.4 V (ideal diodes). What is the average output?', '2 × 31.4/π = 20 V.'], ['R carries 40 mA and the load takes 25 mA. What flows in the Zener diode?', '15 mA.'], ['A wave from -3 V to 7 V is clamped so that its highest point is 0. What is the lowest point?', '-10 V.']],
},
biasing: {
  parts: [
    { h: 'Why a transistor needs a working point', p: ['A transistor conducts only in one direction. If a small alternating signal is applied to a transistor that is off, nothing happens most of the time. So we first let a constant current flow, and the signal makes this current a little larger and smaller.', 'The constant current and voltage without a signal are called the Q point, from "quiescent", which means quiet. Choosing and holding it is called biasing.'] },
    { h: 'Where should it be?', p: ['For a bipolar transistor V_CE can move between about 0.2 V (saturation) and V_CC (cut-off). If the Q point is near one end, the wave is cut off on this side. So it should be near the middle. A MOSFET must always stay in saturation, V_DS ≥ V_ov.', 'For the calculation, leave the signal out. All capacitors are gaps for constant voltages. Coupling capacitors at the input and the output pass the signal but keep the constant voltages of the stages apart.'], pic: r`   V_CC ---------------------- cut-off
              _       _
            /   \   /   \      swing
   Q  -----------\-/-----\-/--
                                room below
   0.2 V --------------------- saturation` },
    { h: 'A poor solution', p: ['The simplest circuit has one resistor R_B from the supply to the base. I_B = (V_CC - 0.7)/R_B is fixed, and I_C = βI_B. But β can be 100 in one transistor and 200 in the next of the same type, and it grows with the temperature. Then I_C doubles, and the Q point moves into saturation.'] },
    { h: 'Voltage divider with an emitter resistor', p: ['Two resistors R₁ and R₂ hold the base at a voltage, and R_E lies between emitter and ground. Replace the divider by V_th = V_CC R₂/(R₁ + R₂) and R_th = R₁ ∥ R₂.', 'KVL: V_th = I_B R_th + 0.7 + I_E R_E, with I_E = (β + 1)I_B. So I_B = (V_th - 0.7)/(R_th + (β + 1)R_E). Seen from the base, R_E looks (β + 1) times as large.', 'If (β + 1)R_E is much larger than R_th, we get I_C ≈ (V_th - 0.7)/R_E. Here β has vanished.'] },
    { h: 'Example', p: ['V_CC = 12 V, R₁ = 30 kΩ, R₂ = 10 kΩ, R_E = 1 kΩ, R_C = 2 kΩ. V_th = 3 V and R_th = 7.5 kΩ. For β = 100, I_B = 2.3/(7.5 + 101) = 0.0212 mA and I_C = 2.12 mA. V_CE = 12 - 2 × 2.12 - 2.14 = 5.6 V, near the middle.', 'The program compares β = 100 and 200. I_C changes by only 4%, and with the single resistor R_B it would double.'], code: r`for beta in [100, 200]:
    IB = (3 - 0.7) / (7.5 + (beta + 1) * 1)   # mA
    IC, IE = beta * IB, (beta + 1) * IB
    print(beta, round(IC, 2), round(12 - 2 * IC - IE, 2))`, lang: 'py', out: '100 2.12 5.62\n200 2.21 5.37\n' },
    { h: 'Why R_E helps', p: ['Assume that the transistor becomes warm and I_C wants to rise. Then the voltage on R_E rises too, and the emitter goes up. The base voltage is held by the divider, so V_BE becomes smaller, and the transistor conducts less. The change works against its own cause. This is called negative feedback.', 'The stability factor S = (β + 1)/(1 + βR_E/(R_E + R_th)) says how strongly I_C reacts to a change of the leakage current. 1 would be ideal, and without R_E it is β + 1.'] },
    { h: 'Biasing a MOSFET', p: ['No current flows into the gate, so a divider gives exactly V_G. With a source resistor V_GS = V_G - I_D R_S. Assume saturation: I_D = (k/2)(V_GS - V_T)². This is a quadratic equation.', 'Example: V_G = 4 V, R_S = 1 kΩ, V_T = 1 V, k = 0.5 mA/V². I = 0.25(3 - I)² gives I² - 10I + 9 = 0, so I = 1 or 9 mA. With 9 mA V_GS would be negative, so the solution is 1 mA. Then V_GS = 3 V. At the end check V_DS ≥ 2 V.'] },
  ],
  words: [['Q point', 'current and voltage without a signal'], ['coupling capacitor', 'passes the signal and blocks constant voltage'], ['voltage divider bias', 'two resistors hold the base voltage'], ['negative feedback', 'a change works against its own cause'], ['stability factor S', 'how strongly I_C reacts to the leakage current'], ['leakage current', 'the small current of a reverse junction']],
  ask: [['V_B = 2.7 V, V_BE = 0.7 V and R_E = 1 kΩ. What is I_E?', '2 mA.'], ['β = 99 and R_E = 2 kΩ. How large does R_E look from the base?', '200 kΩ.'], ['V_CC = 10 V, R_C = 2 kΩ, I_C = 4 mA and the emitter at ground. What is V_CE?', '2 V.']],
},
smallsignal: {
  parts: [
    { h: 'A curve becomes a line', p: ['The collector current depends exponentially on V_BE. Such an equation cannot be used comfortably by hand. But a microphone gives only a few millivolts. In such a short range every smooth curve is almost a straight line, its tangent at the Q point.', 'So we calculate in two steps. First find the Q point with the constant voltages only. Then replace the transistor by its tangent, and calculate only with the small changes.'] },
    { h: 'The parameters', p: ['The slope of the curve is the transconductance g_m = change of the output current / change of the input voltage. For a BJT the derivative of I_S e^(V_BE/V_T) is I_C/V_T. With I_C = 0.5 mA and V_T = 25 mV, g_m = 20 mS.', 'The input resistance is r_π = β/g_m, with β = 100 this is 5 kΩ. The output resistance is r_o = V_A/I_C.', 'For a MOSFET the derivative of (k/2)V_ov² is g_m = kV_ov = 2I_D/V_ov. Its gate is open, r_o = 1/(λI_D). For the same current a BJT usually has a larger g_m.', 'The program shows when the line is good enough: at 1 mV the error is 2%, and at 50 mV the line is useless.'], code: r`from math import exp
for v in [1, 5, 50]:                # mV at the base
    true = exp(v / 25) - 1          # change of I_C / I_C
    print(v, round(true, 3), v / 25)`, lang: 'py', out: '1 0.041 0.04\n5 0.221 0.2\n50 6.389 2.0\n' },
    { h: 'The small-signal picture', p: ['A constant supply does not change, so for the signal it is ground. Large capacitors are wires. The transistor is a resistor r_π at the input and a current source g_m v at the output, with r_o parallel to it.'], pic: r`   base o---+            +-----+---o collector
            |            |     |
    v    [ r_pi ]   (g_m v)  [ r_o ]
            |            |     |
   emitter -+------------+-----+---` },
    { h: 'Common emitter: large gain', p: ['The input is at the base and the output at the collector. The current g_m v flows through everything that is connected to the output. So v_out = -g_m v × (R_C ∥ r_o ∥ R_L). The minus says: if the input rises, more current flows, and the collector voltage falls.', 'With g_m = 20 mS, R_C = 10 kΩ, a load of 10 kΩ and a very large r_o, the gain is -20 × 5 = -100. If the signal source has 5 kΩ itself, it forms a divider with r_π = 5 kΩ, and only -50 is left. With a MOSFET the formula is the same, but there is no such loss at the gate.'] },
    { h: 'With an emitter resistor', p: ['If R_E is not bridged by a capacitor, a part of the input voltage lies on R_E. The gain becomes -g_m R/(1 + g_m R_E). For a large g_m R_E this is about -R/R_E, a ratio of two resistors. It no longer depends on the transistor.', 'With R_E = 450 Ω: 1 + 20 × 0.45 = 10, so the gain falls from -100 to -10. In return the input resistance rises to r_π + (β + 1)R_E = 5 + 45.5, about 50 kΩ.'] },
    { h: 'The two other connections', p: ['Follower: the output is at the emitter or source. It follows the input with a gain just below 1. But the input resistance is high and the output resistance is low, about 1/g_m. So it stands between a weak source and a heavy load.', 'Common base or common gate: the input is at the emitter or source. The gain is +g_m R, and the input resistance is only about 1/g_m. It is good at high frequencies.'], pic: r`   stage              gain      input R   output R
   common emitter     -g_m R    medium    high
   follower           about 1   high      low
   common base        +g_m R    low       high` },
    { h: 'Several stages', p: ['Gains are multiplied, but each stage is loaded by the input resistance of the next one. Two stages have the open gains 30 and 8. The first has an output resistance of 2 kΩ, and the second an input resistance of 6 kΩ. Together they give 30 × 6/8 × 8 = 180, and not 240.', 'The largest possible gain of one transistor is g_m r_o. For a BJT this is V_A/V_T, which does not depend on the current. Two transistors on top of each other, a cascode, reach much more.'] },
  ],
  words: [['small signal', 'so small that the curve looks straight'], ['g_m', 'the slope of output current against input voltage'], ['r_π', 'the input resistance of a BJT, β/g_m'], ['r_o', 'the output resistance of the transistor'], ['common emitter', 'input at the base, output at the collector'], ['follower', 'gain about 1, high input and low output resistance'], ['cascode', 'two transistors on top of each other']],
  ask: [['I_C = 1 mA and V_T = 25 mV. What is g_m?', '40 mS.'], ['g_m = 5 mS, and the output sees 4 kΩ in all. What is the gain of a common source stage?', '-20.'], ['R_C = 6 kΩ and R_E = 500 Ω without a capacitor. About how large is the gain, if g_m is very large?', '-6000/500 = -12.']],
},
ampfreq: {
  parts: [
    { h: 'A gain that depends on the frequency', p: ['So far we treated coupling capacitors as wires and the capacitances inside the transistor as gaps. Both are true only in a middle range of frequencies. There the gain is flat.', 'The impedance of a capacitor has the size 1/(2πfC). At low frequencies it is large, so the coupling capacitors hold the signal back. At high frequencies it is small, so the tiny inner capacitances lead the signal away. The gain falls on both sides.'], pic: r`   gain
    |        ______________
    |      /                \
    |    /                    \
    |  /                        \
    +-----+----------------+-------- f (log)
         f_L              f_H` },
    { h: 'The corner frequency', p: ['A capacitor C that sees the resistance R gives a corner at f = 1/(2πRC). "Sees" means: switch the signal source off, take C out, and measure the resistance between its two ends.', 'At the corner the gain is 1/√2 = 0.707 of the flat value. In decibels this is 20 log₁₀ 0.707 = -3 dB. The lower corner is called f_L, the upper one f_H.', 'Example: a coupling capacitor of 0.5 µF sees 4 kΩ. RC = 2 ms, and f_L = 1/(2π × 0.002) = 80 Hz.'] },
    { h: 'The Miller effect', p: ['In a common source stage the capacitance C_gd lies between the gate and the drain. The gain between these two points is -K. If the gate rises by v, the drain falls by Kv. So the voltage across C_gd changes by v + Kv, and the input must deliver the charge C_gd(1 + K)v.', 'Seen from the input, a small capacitor therefore acts like a large one: C_in = C_gd(1 + K). With C_gd = 0.3 pF and K = 49 it is 15 pF. This is the Miller effect, and it usually decides the upper limit.'] },
    { h: 'The upper limit of a stage', p: ['Example: a source with R_sig = 8 kΩ drives a stage with C_gs = 3 pF, C_gd = 0.25 pF and g_m R_L = 27. The input capacitance is 3 + 0.25 × 28 = 10 pF. So f_H = 1/(2π × 8000 × 10 pF) = 1.99 MHz.', 'This counts only the corner at the input. The output has its own corner, usually a higher one. The program shows the price of gain: the larger K is, the lower f_H becomes.'], code: r`from math import pi
R, Cgs, Cgd = 8e3, 3e-12, 0.25e-12
for K in [3, 27, 107]:
    C = Cgs + Cgd * (1 + K)
    print(K, round(C * 1e12, 1), "pF",
          round(1e-6 / (2 * pi * R * C), 2), "MHz")`, lang: 'py', out: '3 4.0 pF 4.97 MHz\n27 10.0 pF 1.99 MHz\n107 30.0 pF 0.66 MHz\n' },
    { h: 'Stages that avoid the effect', p: ['In a common gate stage the gate is at ground, so no capacitor lies between input and output. In a cascode the first transistor has a gain of only about -1 from gate to drain, so C_gd is only doubled. The second transistor then provides the gain. Both circuits are fast.', 'In a follower the output moves with the input. The capacitance between them has almost no change of voltage, and so it looks smaller, not larger.'] },
    { h: 'Several corners', p: ['If there are several upper corners f₁, f₂, …, a good estimate is 1/f_H ≈ 1/f₁ + 1/f₂ + …. This is the method of time constants. Corners at 4 MHz and 12 MHz give 1/4 + 1/12 = 1/3, so f_H ≈ 3 MHz.', 'For n equal stages there is an exact formula, f_H √(2^(1/n) - 1). Two stages with 1 MHz each reach 0.64 MHz together. For low frequencies, the largest lower corner mainly decides f_L.'] },
    { h: 'Limits of the transistor', p: ['f_T is the frequency at which the current gain of the transistor itself has fallen to 1. f_T = g_m/(2π(C_π + C_μ)) for a BJT. C_μ is its capacitance between collector and base.', 'For an amplifier with one pole, gain × bandwidth stays constant above the corner. A gain of 40 with 3 MHz falls to 1 at about 120 MHz.'] },
  ],
  words: [['f_L, f_H', 'the lower and the upper corner frequency'], ['-3 dB', 'the gain is 0.707 of its flat value'], ['Miller effect', 'a capacitance from output to input looks (1 + K) times larger'], ['C_gd, C_μ', 'the capacitance between output and input of a transistor'], ['cascode', 'two transistors in series, with almost no Miller effect'], ['f_T', 'the frequency where the current gain is 1'], ['bandwidth', 'the width of the flat range, about f_H']],
  ask: [['C_gd = 0.2 pF and the gain is -24. How large does it look from the input?', '0.2 × 25 = 5 pF.'], ['Which capacitors set the lower limit?', 'The large coupling and bypass capacitors.'], ['Upper corners lie at 2 MHz and 2 MHz. What does the sum of time constants give?', '1 MHz. The exact value for two equal stages is 1.29 MHz, so the estimate is on the careful side.']],
},
diffamp: {
  parts: [
    { h: 'What a chip is good at', p: ['On a chip, large resistors and capacitors take much space. Transistors are small, and two neighbours are almost exactly alike. So chip designers use pairs of equal transistors. Two circuits are built on this idea: the current mirror and the differential amplifier.'] },
    { h: 'The current mirror', p: ['Join gate and drain of a MOSFET M1 and send a current I_ref into it. Then V_DS = V_GS, which is larger than V_GS - V_T, so M1 is in saturation. Its gate takes exactly the voltage that belongs to I_ref.', 'Connect this gate to a second transistor M2. It has the same V_GS, so the same overdrive voltage. In saturation the current is (μC_ox/2)(W/L)V_ov², so only the sizes differ: I_out = I_ref × (W/L)₂/(W/L)₁.', 'Example: 50 µA with (W/L)₁ = 4 and (W/L)₂ = 14 gives 175 µA. M2 must stay in saturation, or else the copy is wrong.'], pic: r`    I_ref |                 | I_out
          v                 v
          +---+             |
          |   |             |
         M1---+------------M2
          |     same V_GS   |
         gnd               gnd` },
    { h: 'The mirror with bipolar transistors', p: ['Here both bases need current, and it is taken from I_ref. Each base takes I_C/β. So I_ref = I_C + 2I_C/β, and I_out = I_ref/(1 + 2/β). With β = 100 the copy is about 2% too small.', 'The output resistance of a simple mirror is r_o. A cascode mirror has about g_m r_o², so its current depends much less on the voltage.'] },
    { h: 'Two inputs: difference and common part', p: ['Any two voltages v₁ and v₂ can be written with their difference v_d = v₁ - v₂ and their mean value v_cm = (v₁ + v₂)/2. Then v₁ = v_cm + v_d/2 and v₂ = v_cm - v_d/2.', 'Noise from the mains reaches two parallel wires almost equally, so it is in v_cm. The useful signal is in v_d. We want a large gain A_d for v_d and a very small gain A_cm for v_cm. The ratio CMRR = |A_d/A_cm| measures the quality. In decibels it is 20 log₁₀ of the ratio.'] },
    { h: 'The differential pair', p: ['Two equal transistors have their sources joined, and a current source I_tail feeds this point. At rest each side carries I_tail/2. If v₁ rises a little, the left side takes more current, and the right side gets less, because the sum is fixed.', 'For a pure difference, one source wants to go up and the other down by the same amount. So the common point stays at rest and acts like ground. Each side is a common source stage with v_d/2. Between both drains the size of the gain is g_m R_D. At one single drain it is half of this.'], pic: r`         R_D          R_D
          |            |
         o1            o2
          |            |
   v1 ---M1            M2--- v2
          |            |
          +-----+------+
                |
             I_tail (constant)` },
    { h: 'Why the common part is suppressed', p: ['If both inputs rise together, no side is preferred. An ideal current source keeps the sum constant, so nothing changes. A real source has a resistance R_tail, and a small extra current flows through it. At one drain this gives A_cm ≈ -R_D/(2R_tail).', 'With A_d = g_m R_D/2 at one drain, the CMRR is about g_m R_tail. So a good current source makes a good amplifier.'] },
    { h: 'A full example', p: ['A BJT pair has I_tail = 0.8 mA, R_C = 5 kΩ and V_T = 25 mV. Each side has 0.4 mA, not 0.8 mA. So g_m = 0.4/25 = 16 mS, and the gain between both collectors is 16 × 5 = 80 in size.', 'The CMRR is 2000, so A_cm = 80/2000 = 0.04 in size. The inputs are v₁ = 2.003 V and v₂ = 1.997 V. Then v_d = 6 mV gives 480 mV, and v_cm = 2 V gives 80 mV. The common part is more than 300 times larger at the input, but 6 times smaller at the output.'] },
  ],
  words: [['current mirror', 'copies a reference current'], ['tail current', 'the constant sum of both branch currents'], ['v_d', 'the difference of the two inputs'], ['v_cm', 'the mean value of the two inputs'], ['CMRR', '|A_d/A_cm|, how well the common part is suppressed'], ['half circuit', 'one side of the pair with the common point at ground'], ['cascode mirror', 'a mirror with a much larger output resistance']],
  ask: [['I_ref = 20 µA, (W/L)₁ = 2, (W/L)₂ = 9. What is I_out?', '90 µA.'], ['A MOS pair has I_tail = 1 mA. Which current do you use for g_m?', '0.5 mA, the current of one side.'], ['A_d = 50 and A_cm = 0.05. What is the CMRR in dB?', 'The ratio is 1000, so 60 dB.']],
},
opamps: {
  parts: [
    { h: 'Exact results from an inexact part', p: ['An operational amplifier, or op-amp, has two inputs and one output. v_out = A₀(v₊ - v₋), and A₀ is about 100,000. The exact value differs from part to part and is not reliable.', 'With a few resistors around it, the circuit becomes an exact amplifier, adder or integrator. The reason is feedback: a part of the output goes back to the input v₋.'] },
    { h: 'The two rules', p: ['Rule 1: no current flows into the inputs, because their resistance is very high.', 'Rule 2: with negative feedback, both inputs have the same voltage. The reason: an output of 5 V needs a difference of only 5/100,000 V = 0.05 mV. If v₋ were lower than this, the output would rise and pull v₋ up through the feedback. So it settles where the difference is almost 0.', 'Rule 2 fails if there is no feedback, if the feedback goes to v₊, or if the output has reached the limit of its supply.'] },
    { h: 'Inverting amplifier', p: ['v₊ is at ground. By rule 2, v₋ is at 0 V too, although no wire leads to ground. This is called virtual ground. Through R₁ flows v_in/R₁. By rule 1 all of it must go on through R_f. So v_out = 0 - R_f v_in/R₁, and the gain is -R_f/R₁.', 'If several inputs lead to v₋ through their own resistors, their currents add: v_out = -R_f(v₁/R₁ + v₂/R₂). Example: R_f = 30 kΩ, 2 V through 15 kΩ and -1 V through 10 kΩ give -30(2/15 - 1/10) = -1 V.'], pic: r`                   +---[ R_f ]---+
                   |             |
   v_in --[ R_1 ]--+---- -       |
                  0 V    op-amp--+--- v_out
           gnd --------- +` },
    { h: 'Non-inverting amplifier', p: ['Now the signal goes to v₊, and R₁ leads from v₋ to ground. v₋ must equal v_in, and it is the output of the voltage divider R_f, R₁. So v_in = v_out R₁/(R₁ + R_f), and the gain is 1 + R_f/R₁. The source is not loaded, because no current flows into v₊.', 'With R_f = 0 the gain is 1. This follower gives out the same voltage but can feed a heavy load.'] },
    { h: 'A general method', p: ['First find v₊. Copy it to v₋. Then write KCL at v₋. Example: 3 V comes to v₋ through 10 kΩ, the feedback resistor is 20 kΩ, and v₊ is at 2 V. The current is (3 - 2)/10 = 0.1 mA. It flows on through 20 kΩ and causes 2 V. So v_out = 2 - 2 = 0 V.', 'Superposition gives the same: -2 × 3 + (1 + 2) × 2 = 0.'] },
    { h: 'A capacitor in the feedback', p: ['Replace R_f by a capacitor. The current v_in/R now charges it, and so v_out = -(1/RC)∫v_in dt. The circuit is an integrator. If the capacitor is at the input and the resistor in the feedback, we get a differentiator: v_out = -RC dv/dt.', 'Example: R = 50 kΩ, C = 2 µF, so RC = 0.1 s. An input of 0.3 V for 2 s gives -10 × 0.3 × 2 = -6 V, if the output starts at 0.'] },
    { h: 'Limits of a real op-amp', p: ['The gain falls with the frequency. Gain × bandwidth, called GBW, is constant, where the gain is 1 + R_f/R₁ also for the inverting circuit. With GBW = 1 MHz and a gain of -9, the bandwidth is 1000/10 = 100 kHz.', 'The slew rate SR is the largest speed of the output. A sine wave with the peak V_m has the largest slope 2πfV_m, so 2πfV_m ≤ SR. The offset voltage is a small error at the input, and it appears at the output multiplied by 1 + R_f/R₁.'] },
  ],
  words: [['v₊, v₋', 'the non-inverting and the inverting input'], ['virtual ground', 'a point held at 0 V by feedback, without a wire to ground'], ['follower', 'an amplifier with the gain 1'], ['integrator', 'the output is the integral of the input'], ['GBW', 'gain times bandwidth, a constant'], ['slew rate', 'the largest speed of the output voltage'], ['offset voltage', 'a small voltage error at the input']],
  ask: [['R_f = 40 kΩ and R₁ = 8 kΩ. What are the gains of the inverting and of the non-inverting circuit?', '-5 and 6.'], ['Why is rule 2 wrong without feedback?', 'Nothing pulls v₋ towards v₊, so the output goes to one of its limits.'], ['SR = 1 V/µs and V_m = 5 V. Up to which frequency is a sine wave correct?', '10⁶/(2π × 5) = about 32 kHz.']],
},
activefilters: {
  parts: [
    { h: 'Choosing frequencies', p: ['A filter lets some frequencies pass and weakens the others. A low-pass keeps the low ones, and a high-pass keeps the high ones. A band-pass keeps a middle range. A notch removes one narrow range, such as the 50 Hz of the mains.', 'Passive filters with sharp limits need coils, which are large and heavy at low frequencies. An active filter uses an op-amp with resistors and capacitors only.'] },
    { h: 'A quick test', p: ['A capacitor is a gap for a constant voltage and a wire for very high frequencies. So draw the circuit twice, once with gaps and once with wires. If a signal comes out only with the gaps, it is a low-pass. If only with the wires, it is a high-pass.', 'With the formula H(s) the test is H(0) and H(∞). Here s = jω, and ω = 2πf is measured in rad/s.'] },
    { h: 'First-order low-pass', p: ['Take the inverting amplifier and put C parallel to R_f. The gain is -Z_f/R₁, where Z_f is the impedance of both parts together: R_f/(1 + sR_f C). So H = -(R_f/R₁)/(1 + sR_f C).', 'At low frequencies the gain is -R_f/R₁. The corner is ω_c = 1/(R_f C). Above it the gain falls by the factor 10 for each factor 10 in frequency, which is 20 dB per decade.', 'Example: R₁ = 5 kΩ, R_f = 20 kΩ, C = 10 nF. The gain is -4, ω_c = 5000 rad/s, and f_c = 5000/2π = 796 Hz.'], pic: r`                   +---| C |-----+
                   |             |
                   +---[ R_f ]---+
   v_in --[ R_1 ]--+---- -       |
                         op-amp--+--- v_out
           gnd --------- +` },
    { h: 'First-order high-pass', p: ['Now put C in series with R₁ and leave only R_f in the feedback. At low frequencies C blocks, and the gain is 0. At very high frequencies C is a wire, and the gain is -R_f/R₁. The corner is ω_c = 1/(R₁C).', 'So the resistor that forms the corner is always the one that works together with the capacitor.'] },
    { h: 'Second order: ω₀ and Q', p: ['With two capacitors the lower line of H becomes a quadratic: s² + (ω₀/Q)s + ω₀². Here ω₀ is the natural frequency. Q, the quality factor, says how sharp the filter is.', 'The upper line decides the type. A constant gives a low-pass, a term with s a band-pass, a term with s² a high-pass, and s² + ω₀² a notch. Order n falls with 20n dB per decade.', 'For a low-pass with the gain 1 at 0, put s = jω₀. The terms s² and ω₀² cancel, and the size of H is Q. With Q = 0.707 the curve is as flat as possible. This is the Butterworth filter. With a larger Q there is a peak.'] },
    { h: 'The Sallen-Key circuit', p: ['This circuit uses an op-amp with the gain K, two resistors and two capacitors. If both R and both C are equal, ω₀ = 1/(RC) and Q = 1/(3 - K). For Butterworth K = 3 - 1/0.707 = 1.586.', 'If K reaches 3, Q becomes infinite. Then the filter has turned into an oscillator.'], code: r`for K in [1, 1.586, 2.5]:
    Q = 1 / (3 - K)
    gains = []
    for x in [0.1, 1, 10]:          # x = w / w0
        s = 1j * x
        gains.append(round(abs(1 / (s*s + s/Q + 1)), 3))
    print(K, round(Q, 3), gains)`, lang: 'py', out: '1 0.5 [0.99, 0.5, 0.01]\n1.586 0.707 [1.0, 0.707, 0.01]\n2.5 2.0 [1.009, 2.0, 0.01]\n' },
    { h: 'Example: read a formula', p: ['H(s) = 200s/(s² + 50s + 40000). There is an s on top, so it is a band-pass. ω₀ = √40000 = 200 rad/s. ω₀/Q = 50, so Q = 4. The bandwidth is ω₀/Q = 50 rad/s.', 'At ω₀ the terms s² and 40000 cancel. The gain is 200/50 = 4, and this is the largest value.'] },
  ],
  words: [['low-pass, high-pass', 'keeps the low or the high frequencies'], ['band-pass', 'keeps a middle range'], ['notch', 'removes one narrow range'], ['order', 'the number of poles'], ['Q', 'quality factor, how sharp the filter is'], ['Butterworth', 'the flattest filter, Q = 0.707 for order 2'], ['decade', 'a factor of 10 in frequency']],
  ask: [['C = 5 nF lies parallel to R_f = 10 kΩ. What is the corner in rad/s?', '1/(10⁴ × 5 × 10⁻⁹) = 20,000.'], ['H(s) = 9/(s² + 2s + 9). Which filter is it?', 'A low-pass: H(0) = 1 and H(∞) = 0.'], ['A band-pass has ω₀ = 600 rad/s and Q = 12. What is the bandwidth?', '50 rad/s.']],
},
feedbackamps: {
  parts: [
    { h: 'Why give gain away?', p: ['The gain of an amplifier changes with the temperature, with age and from one part to the next. Resistors are much more exact. Negative feedback uses this: it gives away a part of the gain and makes the rest depend on resistors only.'] },
    { h: 'The basic formula', p: ['An amplifier has the gain A. A part β of the output y goes back and is subtracted from the input x. So the amplifier sees only x - βy, and y = A(x - βy). Solve for y: y(1 + Aβ) = Ax. The gain with feedback is A_f = A/(1 + Aβ).', 'Aβ is the gain once round the loop, the loop gain. We write D = 1 + Aβ. If Aβ is large, A_f is almost 1/β, and A has vanished. This β is not the current gain of a transistor.'], pic: r`   x --->(+)---->[  A  ]----+----> y
          ^-                |
          |                 |
          +-----[  β  ]<----+` },
    { h: 'What is gained', p: ['The derivative of A/(1 + Aβ) gives dA_f/A_f = (dA/A)/D. So small relative changes of A are divided by D. Example: A = 2000 and β = 0.0195 give D = 40 and A_f = 50. If A falls by 8%, A_f falls by only about 0.2%.', 'Distortion made in the amplifier is also divided by D. For an amplifier with one pole the bandwidth is multiplied by D. So gain × bandwidth stays the same.'], code: r`def Af(A, b=0.0195): return A / (1 + A * b)
for A in [2000, 1840, 1000]:
    print(A, round(Af(A), 2))`, lang: 'py', out: '2000 50.0\n1840 49.89\n1000 48.78\n' },
    { h: 'Input and output resistance', p: ['There are two ways to mix at the input. In series, voltages are subtracted, and the amplifier sees only 1/D of the input voltage. So the source delivers D times less current, and the input resistance is multiplied by D. In parallel (shunt), currents are subtracted, and the input resistance is divided by D.', 'At the output, feedback holds what it measures. If it measures the voltage (shunt), the output becomes a better voltage source, and the resistance is divided by D. If it measures the current (series), it is multiplied by D.', 'To remember: series means × D, shunt means ÷ D.'] },
    { h: 'The danger: a delay', p: ['Each pole turns the phase back, by 90° at most. If all poles together reach -180°, the signal that is subtracted has the opposite sign, so it is really added. If the loop gain at this frequency is 1 or more, the signal keeps itself alive, and the amplifier oscillates.', 'One pole turns by less than 90°, so it is always stable. Two poles reach 180° only at infinite frequency. Three poles can oscillate. Three equal poles need 60° each, so ω = √3 times the pole. Each then weakens the signal by the factor 2, so the limit is a loop gain of 2³ = 8 at low frequencies.'] },
    { h: 'Phase margin and gain margin', p: ['The phase margin says how far the circuit is from this danger. Find the frequency where |Aβ| = 1. There, phase margin = 180° + phase of Aβ. With a phase of -130° it is 50°. About 60° is comfortable. With a small margin the output swings for a long time after each jump.', 'The gain margin is measured at the other point, where the phase is -180°. It says how many dB |Aβ| lies below 1 there.', 'More feedback means a larger Aβ. Then |Aβ| = 1 is reached at a higher frequency, where the phase is worse. The follower with β = 1 is the worst case.'] },
    { h: 'Compensation', p: ['To make an amplifier safe, one pole is moved to a very low frequency on purpose. It is called the dominant pole. The loop gain then falls to 1 before the second pole turns the phase much.', 'Example: A = 10⁴, β = 1, second pole at 2 MHz. With one pole the gain falls in proportion to 1/f. To reach 1 at 2 MHz, the dominant pole must lie at 2 MHz/10⁴ = 200 Hz. The phase margin is then about 45°. A small capacitor is enough for such a low pole, because the Miller effect makes it look larger.'] },
  ],
  words: [['β (feedback)', 'the part of the output that goes back'], ['loop gain Aβ', 'the gain once round the loop'], ['D', '1 + Aβ'], ['series, shunt', 'mixing or measuring in series or in parallel'], ['phase margin', 'the distance from -180° where |Aβ| = 1'], ['gain margin', 'how far |Aβ| is below 1 where the phase is -180°'], ['dominant pole', 'one very low pole that makes the circuit stable']],
  ask: [['A = 900 and β = 0.01. What is A_f?', '900/10 = 90.'], ['The output resistance is 200 Ω, D = 20, and the voltage is measured. What is the new value?', '200/20 = 10 Ω.'], ['At |Aβ| = 1 the phase is -150°. What is the phase margin?', '30°, which is rather small.']],
},
oscillators: {
  parts: [
    { h: 'A signal from nothing', p: ['A clock in a computer and the carrier wave of a radio station are signals that nobody feeds in. An oscillator makes them from a constant supply voltage. It is an amplifier whose output goes back to its own input in such a way that the signal keeps itself alive.'] },
    { h: 'The condition of Barkhausen', p: ['Follow a sine wave once round the loop. It passes the amplifier A and the network β. To keep going, it must return with the same size and the same phase. So Aβ = 1, which means |Aβ| = 1 and a phase of 0° or 360°.', 'This gives a fixed method. The phase condition gives the frequency. The condition for the size gives the gain that is needed.', 'To start from noise, |Aβ| must be a little above 1. Then something must limit the growth, such as diodes.'] },
    { h: 'The Wien bridge', p: ['The network has R and C in series, followed by R and C parallel to ground. Its transfer function is sRC/(s²R²C² + 3sRC + 1). For s = j/(RC) the first and the last term of the lower line cancel. The result is 1/3 with no phase shift.', 'So f = 1/(2πRC), and the amplifier needs the gain +3. A non-inverting op-amp has 1 + R_f/R₁, so R_f = 2R₁. Example: R = 8 kΩ and C = 5 nF give RC = 40 µs and f = 3.98 kHz.'], code: r`R, C = 8e3, 5e-9
for factor in [0.5, 1, 2]:
    s = 1j * factor / (R * C)
    b = s*R*C / ((s*R*C)**2 + 3*s*R*C + 1)
    print(factor, round(abs(b), 3), round(b.imag, 3))`, lang: 'py', out: '0.5 0.298 0.133\n1 0.333 0.0\n2 0.298 -0.133\n' },
    { h: 'Other sine oscillators', p: ['Three equal RC parts turn the phase by 180° at f = 1/(2πRC√6). There they weaken the signal 29 times. An inverting amplifier with the gain -29 turns the phase by the other 180°.', 'For high frequencies a coil and a capacitor are used: f = 1/(2π√(LC)). The Colpitts oscillator has two capacitors. For the coil they lie in series, so C = C₁C₂/(C₁ + C₂). The Hartley oscillator has two coils, L = L₁ + L₂ if they do not affect each other. A quartz crystal gives the most exact frequency.'] },
    { h: 'The Schmitt trigger', p: ['A comparator compares an input with a limit. If the input is noisy near the limit, the output jumps many times. Positive feedback cures this. A divider R₁ (to ground) and R₂ (to the output) gives the + input a part of the output: ±V_sat R₁/(R₁ + R₂). V_sat is the largest output voltage.', 'So there are two limits. While the output is high, the input must exceed the upper limit to switch. Then the limit itself jumps down, and small noise cannot switch it back. The distance between the limits is the hysteresis.', 'Example: V_sat = 12 V, R₁ = 2 kΩ, R₂ = 6 kΩ. The limits are ±3 V, and the hysteresis is 6 V.'], pic: r`   output (inverting Schmitt trigger)
   +12 ------------+------+
                   |      |
                   ^      v
                   |      |
                   +------+------------ -12
                  -3     +3      input -->` },
    { h: 'Square waves', p: ['Let a capacitor charge towards V_end through R. The time from V₁ to V₂ is t = RC ln((V_end - V₁)/(V_end - V₂)). If a Schmitt trigger turns the direction round at each limit, a square wave appears. With b = R₁/(R₁ + R₂) its period is T = 2RC ln((1 + b)/(1 - b)).', 'Check: the capacitor goes from -bV_sat to +bV_sat with V_end = V_sat. This is half a period, RC ln((1 + b)/(1 - b)).'] },
    { h: 'The 555 timer', p: ['This chip has the limits V_CC/3 and 2V_CC/3. C charges through R_A + R_B and discharges through R_B alone. Between the limits the remaining distance is halved each time, so each time is RC ln 2 = 0.693RC.', 'So t_high = 0.693(R_A + R_B)C and t_low = 0.693R_B C. The duty cycle, the share of time at high, is (R_A + R_B)/(R_A + 2R_B). Example: R_A = 3 kΩ and R_B = 6 kΩ give 9/15 = 60%. It is always above 50%.'] },
  ],
  words: [['oscillator', 'makes a repeating signal without an input signal'], ['Barkhausen condition', 'Aβ = 1 once round the loop'], ['Wien bridge', 'an RC network that gives 1/3 at ω = 1/(RC)'], ['Colpitts, Hartley', 'LC oscillators with two capacitors or two coils'], ['Schmitt trigger', 'a comparator with two limits'], ['hysteresis', 'the distance between the two limits'], ['duty cycle', 'the share of time at high']],
  ask: [['A Wien bridge oscillator has R₁ = 7 kΩ to ground. What is R_f?', '14 kΩ, so that the gain is 3.'], ['Colpitts: C₁ = 6 nF and C₂ = 3 nF. Which C belongs in the formula?', '18/9 = 2 nF.'], ['A 555 has R_A = R_B. What is the duty cycle?', '2/3, about 67%.']],
},
};
