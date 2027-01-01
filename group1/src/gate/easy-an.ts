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
};
