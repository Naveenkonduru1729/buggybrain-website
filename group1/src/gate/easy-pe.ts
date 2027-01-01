import type { Easy } from './easy';
const r = String.raw;
export const EASY_PE: Record<string, Easy> = {
powerswitches: {
  parts: [
    { h: 'Why switches and not resistors?', p: ['To make a lamp darker, one could put a resistor in series. But the resistor would become hot and waste the energy. A switch is better. Open, it has a voltage but no current. Closed, it has a current but almost no voltage. The product, the lost power, is almost 0 in both states.', 'So power electronics switches very fast between on and off and controls only the average. This lesson shows the parts that do it.'] },
    { h: 'The family', p: ['Diode: conducts in one direction, without any control. Thyristor, also called SCR: a diode that waits for a pulse at its gate. It can be switched on but not off by the gate. MOSFET and IGBT: on and off at any time.', 'The MOSFET is the fastest and suits low voltages. The IGBT suits some hundred to some thousand volts. The thyristor carries the largest powers, as in DC lines.'], pic: r`            on by      off by       good at

   diode    itself     itself       -
   SCR      gate       circuit      largest power
   MOSFET   gate       gate         high frequency
   IGBT     gate       gate         high voltage` },
    { h: 'The thyristor', p: ['It has three states. Reverse: it blocks. Forward without a pulse: it blocks too. Forward after a pulse: it conducts and stays on by itself.', 'After the pulse the current must reach the latching current, or the thyristor goes off again. Later it goes off when the current falls below the holding current, which is smaller. Then it needs reverse voltage for a certain time t_q before it can block again. In AC circuits this happens by itself at each zero.', 'With a coil the current rises slowly: i = Vt/L. Example: 200 V, 0.5 H and a latching current of 80 mA. The pulse must last 0.08 × 0.5/200 = 200 µs.'] },
    { h: 'Loss while the switch is on', p: ['A MOSFET acts like a small resistor R_on. Its loss is R_on times the square of the RMS current. An IGBT has an almost constant voltage of about 2 V. Its loss is this voltage times the average current.', 'So for small currents the MOSFET is better, and for large ones the IGBT. The program compares R_on = 0.1 Ω with 2 V, when the switch is on half of the time.'], code: r`D = 0.5
for I in [5, 20, 40]:
    mosfet = I * I * D * 0.1      # RMS squared = I*I*D
    igbt = I * D * 2              # average = I*D
    print(I, "A:", mosfet, "W or", igbt, "W")`, lang: 'py', out: '5 A: 1.25 W or 5.0 W\n20 A: 20.0 W or 20.0 W\n40 A: 80.0 W or 40.0 W\n' },
    { h: 'Loss while switching', p: ['A real switch needs a short time to change. During this time it has voltage and current together. If both change along straight lines one after the other, the area under v × i is a triangle, ½VI × time. This happens at every on and off: P = ½VI(t_on + t_off)f.', 'Example: 600 V, 25 A, together 1 µs, 10 kHz. P = ½ × 15,000 × 10⁻⁶ × 10,000 = 75 W. So the loss grows with the frequency. On the other hand, a high frequency allows small coils and capacitors.'] },
    { h: 'Dangers', p: ['A thyristor can switch on without a pulse if the voltage rises too fast, because its inner capacitance then carries a current. The cure is a snubber, a resistor and a capacitor across it. With the current I the voltage rises with dv/dt = I/C. For 30 A and at most 200 V/µs, C must be at least 0.15 µF.', 'If the current rises too fast at switching on, only a small spot conducts and becomes too hot. The cure is a small coil in series.'] },
    { h: 'Gate and teamwork', p: ['MOSFET and IGBT need a gate voltage of about 10 to 15 V, and current only for a moment, to charge the gate. The thyristor needs a pulse of current.', 'Parallel MOSFETs share the current well: the warmer one gets a higher R_on and takes less. In series, equal resistors across the switches divide the voltage at rest, and RC networks divide it during fast changes.'] },
  ],
  words: [['SCR, thyristor', 'a switch that a gate pulse turns on but not off'], ['latching current', 'needed to stay on after the pulse'], ['holding current', 'below it the thyristor goes off'], ['R_on', 'resistance of a closed MOSFET'], ['switching loss', 'voltage and current overlap during the change'], ['snubber', 'R and C that slow down the rise of the voltage'], ['t_q', 'turn-off time of a thyristor']],
  ask: [['A MOSFET has R_on = 0.02 Ω and an RMS current of 10 A. What is the loss?', '2 W.'], ['The switching frequency is doubled. What happens to the switching loss?', 'It doubles.'], ['How does a thyristor go off in an AC circuit?', 'By itself, when the current falls to 0.']],
},
buckconv: {
  parts: [
    { h: 'A lower voltage without heat', p: ['A processor needs 1 V, but the supply gives 12 V. A resistor would waste more than 90% of the energy. The buck converter switches the input on and off and smooths the result with a coil and a capacitor. Good ones lose only a few per cent.'] },
    { h: 'The two states', p: ['Switch on: the input feeds the coil and the load. The coil has the voltage V_in - V_o, and its current rises evenly. Switch off: the current of a coil cannot stop at once. It continues through the diode. Now the coil has the voltage -V_o, and the current falls evenly.', 'D is the share of the time in which the switch is on, the duty. T = 1/f is the period.'], pic: r`            switch      coil
   V_in o----o/ o---+---(LLLL)---+------o V_o
                    |            |
                  diode        ===== C
                    |            |
   gnd  o-----------+------------+------o` },
    { h: 'The key idea: balance of the coil', p: ['After some time everything repeats. Then the coil current must have the same value at the beginning and at the end of each period. Since v = L di/dt, the sum of voltage × time must be 0: (V_in - V_o)DT = V_o(1 - D)T. Solve: V_o = DV_in.', 'This method works for every converter. In the same way the average current of a capacitor is 0.'] },
    { h: 'Ripple', p: ['During the off time the current falls by Δi = V_o(1 - D)/(Lf). This is the ripple, from the lowest to the highest value. A larger coil or a higher frequency makes it smaller.', 'The capacitor takes this alternating part. The voltage ripple is Δv = Δi/(8fC).', 'Example: 48 V to 12 V, D = 0.25, L = 150 µH, f = 40 kHz. Δi = 12 × 0.75/6 = 1.5 A. With C = 47 µF, Δv = 0.1 V.'] },
    { h: 'The currents', p: ['The average coil current is the load current I_o. With a load of 3 Ω, I_o = 4 A. The switch carries it for the share D, so the input gives 1 A on average. Check: 48 V × 1 A = 12 V × 4 A. The diode carries it for the rest, 3 A on average. The peak of the switch is I_o + Δi/2 = 4.75 A.', 'The program simulates this converter.'], code: r`Vin, D, L, C, R, T = 48, 0.25, 150e-6, 47e-6, 3, 25e-6
i = v = 0.0; n = 500; dt = T / n; I = []; V = []
for period in range(400):
    for k in range(n):
        u = (Vin if k < D * n else 0) - v
        i += u / L * dt; v += (i - v / R) / C * dt
        if period == 399: I.append(i); V.append(v)
print(round(sum(V)/n, 2), round(max(I) - min(I), 2),
      round(max(V) - min(V), 2))`, lang: 'py', out: '12.0 1.5 0.1\n' },
    { h: 'When the current stops', p: ['The current swings between I_o - Δi/2 and I_o + Δi/2. If the load is so small that I_o < Δi/2, the current reaches 0 before the period ends. The diode does not let it become negative. This is discontinuous conduction, DCM. Then V_o is larger than DV_in and depends on the load.', 'The border is I_o = Δi/2, which gives L_min = (1 - D)R/(2f). In the example 0.75 × 3/80,000 = 28 µH.'] },
    { h: 'Motors', p: ['The same circuit controls a DC motor and is then called a chopper. The average motor voltage is DV. The coil of the motor itself smooths the current, so no extra coil is needed in many cases.'] },
  ],
  words: [['duty D', 'share of the time in which the switch is on'], ['volt-second balance', 'voltage × time of a coil adds to 0 in each period'], ['ripple Δi', 'highest minus lowest current'], ['CCM', 'the coil current never stops'], ['DCM', 'the coil current is 0 for a part of the period'], ['L_min', 'the smallest coil for continuous current']],
  ask: [['V_in = 20 V and D = 0.3. What is V_o?', '6 V.'], ['The frequency is doubled. What happens to Δi?', 'It halves.'], ['I_o = 2 A and Δi = 1 A. Does the current ever stop?', 'No, 2 A is larger than 0.5 A.']],
},
boostconv: {
  parts: [
    { h: 'Higher than the input', p: ['One battery cell gives 1.5 V, but a white LED needs about 3 V. How can a voltage become higher without a transformer? A coil can do it. If its current is interrupted, it makes whatever voltage is needed to keep the current flowing. The boost converter uses this.'] },
    { h: 'The boost converter', p: ['Switch on: the coil lies directly across the input. Its current rises, and it stores energy. The capacitor feeds the load alone. Switch off: the coil pushes its current through the diode to the output. Input and coil are now in series, so their voltages add.'], pic: r`             coil      diode
   V_in o---(LLLL)---+---|>|---+------o V_o
                     |         |
                   switch    ===== C
                     |         |
   gnd  o------------+---------+------o` },
    { h: 'The formula', p: ['Balance of the coil: V_inD + (V_in - V_o)(1 - D) = 0. So V_o = V_in/(1 - D). D is the duty, the share of the on-time.', 'Example: from 12 V to 30 V. 1 - D = 12/30 = 0.4, so D = 0.6. With a load of 60 W, I_o = 2 A. The input current is the coil current: 60/12 = 5 A = I_o/(1 - D).', 'So a higher output voltage means a larger input current. Energy is not created.'] },
    { h: 'Buck-boost', p: ['Here the coil first takes energy only from the input, and then gives it only to the output. Balance: V_inD = V_o(1 - D), so the size is V_o = V_inD/(1 - D). The output has the opposite sign.', 'For D below 0.5 the output is smaller than the input, and above 0.5 it is larger. Example: 12 V and D = 0.6 give -18 V.'] },
    { h: 'Ripple and stress', p: ['In both circuits the coil has V_in during the on-time: Δi = V_inD/(Lf). During this time the capacitor alone feeds the load and loses the charge I_oDT: Δv = I_oD/(fC).', 'Example boost: L = 100 µH, f = 50 kHz, C = 100 µF. Δi = 12 × 0.6/5 = 1.44 A, and Δv = 2 × 0.6/5 = 0.24 V. The peak coil current is 5 + 0.72 = 5.72 A.', 'The open switch must withstand V_o in the boost converter, and V_in + |V_o| in the buck-boost.'] },
    { h: 'There is a limit', p: ['The formula promises an infinite voltage for D → 1. In reality the coil has a resistance R_L. With it V_o/V_in = 1/((1 - D)(1 + R_L/((1 - D)²R))). The program uses R_L = 1% of the load R. The ratio reaches only 5, at D = 0.9, and then falls again. At D = 1 the switch is always closed, and nothing reaches the output.'], code: r`def ratio(D, k=0.01):          # k = R_L / R
    d = 1 - D
    return 1 / (d * (1 + k / d**2))
for D in [0.5, 0.8, 0.9, 0.95]:
    print(D, round(1 / (1 - D), 1), round(ratio(D), 2))`, lang: 'py', out: '0.5 2.0 1.92\n0.8 5.0 4.0\n0.9 10.0 5.0\n0.95 20.0 4.0\n' },
    { h: 'Relatives', p: ['Border of continuous current: boost L_min = D(1 - D)²R/(2f), buck-boost L_min = (1 - D)²R/(2f).', 'The Cuk converter also changes the sign but has a smooth current at both ends. The flyback converter is a buck-boost whose coil has two windings: V_o = V_in(N₂/N₁)D/(1 - D). It separates input and output, and most phone chargers use it.'] },
  ],
  words: [['boost converter', 'V_o = V_in/(1 - D), above the input'], ['buck-boost converter', 'V_inD/(1 - D), below or above, with opposite sign'], ['duty D', 'share of the on-time'], ['coil current', 'I_o/(1 - D) in both circuits'], ['flyback', 'a buck-boost with a transformer'], ['switch stress', 'the voltage that the open switch must withstand']],
  ask: [['A boost converter has V_in = 9 V and D = 0.25. What is V_o?', '12 V.'], ['A boost converter with D = 0.5 feeds 3 A. What is the coil current?', '6 A.'], ['At which D is the buck-boost output as large as the input?', 'At 0.5.']],
},
dioderect: {
  parts: [
    { h: 'From AC to DC, without control', p: ['The grid delivers AC, but electronics, batteries and many motors need DC. Diodes do this without any control. This lesson calculates the average voltage, the remaining ripple, and what the diodes must withstand. V_m is the peak of the source, and ideal diodes are used.'] },
    { h: 'One phase', p: ['Half-wave: one diode uses only the positive halves. Average V_m/π, RMS value V_m/2.', 'Bridge: four diodes turn the negative halves round. Two of them conduct at a time. Average 2V_m/π, which is 0.9 times the RMS value V_s of the source. RMS value V_m/√2. Example: 120 V give 108 V.', 'With a centre-tapped transformer two diodes are enough. But each must then withstand 2V_m in reverse, and in the bridge only V_m.'] },
    { h: 'Three phases', p: ['Six diodes form a three-phase bridge. In the upper group the diode with the highest phase voltage conducts, in the lower group that with the lowest. So the output is always the largest line voltage at this moment.', 'In each period there are six bumps, each 60° wide, and only their tops are used. Average = 3V_mL/π, with the peak V_mL of the line voltage. That is 1.35 times its RMS value. Example: 415 V give 560 V. The program checks average, lowest and highest value for V_mL = 1.'], code: r`from math import cos, pi
n = 36000; out = []
for k in range(n):
    w = 2 * pi * k / n
    v = [cos(w - j * 2 * pi / 3) / 3**0.5 for j in range(3)]
    out.append(max(v) - min(v))        # largest line voltage
print(round(sum(out) / n, 4), round(3 / pi, 4))
print(round(min(out), 3), round(max(out), 3))`, lang: 'py', out: '0.9549 0.9549\n0.866 1.0\n', pic: r`   _ . _   _ . _   _ . _   _ . _    1.000
         \_/     \_/     \_/        0.866

   six bumps per period, never near 0` },
    { h: 'Ripple factor', p: ['The output consists of a constant part V_dc and an alternating rest. Powers add: V_rms² = V_dc² + V_ac². The ripple factor is V_ac/V_dc = √((V_rms/V_dc)² - 1). It is 1.21 for half-wave, 0.48 for the single-phase bridge and only about 0.04 for the three-phase bridge.', 'The frequency of the ripple is 1, 2 or 6 times the mains frequency.'] },
    { h: 'Currents', p: ['If a large coil keeps the load current constant at I, each diode of a single-phase bridge carries I for half of the time, and each diode of a three-phase bridge for a third. For 45 A the average diode current is 15 A there.', 'The mains current is then not a sine. It has blocks. For three phases it flows for two thirds of the time, so its RMS value is I√(2/3).'] },
    { h: 'With a capacitor', p: ['Most small supplies have a large capacitor at the output. It is charged to nearly V_m at each peak. Between two peaks it feeds the load and loses ΔV = I/(2fC) in a bridge. Example: 1 A, 50 Hz and 1000 µF give 10 V.', 'The diodes conduct only for a short moment near the peak. So the mains current comes in short, high pulses, and this disturbs the grid.'] },
    { h: 'Charging a battery', p: ['Current flows only while the source is higher than the battery voltage E. It begins at the angle θ₁ with sin θ₁ = E/V_m and ends at 180° - θ₁. Example: 24 V RMS, so V_m = 33.9 V, and a battery with 24 V. sin θ₁ = 0.707, θ₁ = 45°. In a half-wave circuit the current flows for 90° of each period.', 'A battery is charged by the average current. A resistor is heated by the RMS value.'] },
  ],
  words: [['average V_dc', 'the constant part of the output'], ['bridge', '4 diodes for one phase, 6 for three phases'], ['pulse number', 'bumps per mains period: 1, 2, 3 or 6'], ['ripple factor', 'alternating part divided by constant part'], ['peak inverse voltage', 'the largest reverse voltage of a diode'], ['freewheeling diode', 'lets a coil current continue, so the output is not negative']],
  ask: [['A single-phase bridge has V_m = 157 V. What is the average output?', '2 × 157/π = 100 V.'], ['What is the ripple frequency of a three-phase bridge on 50 Hz?', '300 Hz.'], ['A three-phase bridge feeds a constant 90 A. What is the average current of a diode?', '30 A.']],
},
};
