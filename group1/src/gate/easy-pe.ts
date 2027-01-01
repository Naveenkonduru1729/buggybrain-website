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
thyrect: {
  parts: [
    { h: 'A rectifier that can be turned down', p: ['A diode rectifier always gives the same voltage. If thyristors take the place of the diodes, the circuit can wait with each gate pulse. The output is then made from a later part of each half wave, and its average is smaller. This controls large DC motors, battery chargers and DC lines without moving parts.', 'The firing angle α is the delay after the moment when a diode would begin to conduct. In a single-phase circuit this moment is the zero of the voltage.'] },
    { h: 'With a resistor', p: ['A resistor has current and voltage in step. So the thyristor goes off at 180°, when the voltage reaches 0. For a full bridge the average is (1/π)∫V_m sin θ dθ from α to π = (V_m/π)(1 + cos α). For half-wave it is half of this.'] },
    { h: 'With a large coil', p: ['A large coil keeps the current flowing. So the pair of thyristors still conducts after 180°, although the source voltage is now negative. Only the next pulse at α + 180° moves the current to the other pair.', 'So the average goes from α to α + π: (1/π)∫V_m sin θ dθ = (2V_m/π) cos α. First check in each problem if the current is continuous, and then choose the formula.', 'The program compares both for 230 V and α = 45°.'], code: r`from math import sin, pi, sqrt, radians
def average(a, end, n=100000, Vm=230 * sqrt(2)):
    h = (end - a) / n
    return sum(Vm * sin(a + (k + 0.5) * h) for k in range(n)) * h / pi
a = radians(45)
print("coil:", round(average(a, a + pi), 1))
print("resistor:", round(average(a, pi), 1))`, lang: 'py', out: 'coil: 146.4\nresistor: 176.7\n', pic: r`    output with a coil, a = 45°

      |\       |\       |\
      | \      | \      | \
      |  \     |  \     |  \
   ---|---\----|---\----|---\---
      |    \   |    \   |    \
            \  |     \  |   below 0: energy
             \_|      \_|   goes back for a moment` },
    { h: 'A motor as load', p: ['The DC side has V_dc = E + IR. Example: E = 110 V, R = 1 Ω, I = 15 A, so V_dc = 125 V. On 230 V, 2V_m/π = 207 V. cos α = 125/207 = 0.604 and α = 53°.'] },
    { h: 'Turning the power round', p: ['If α > 90°, cos α is negative, and so is V_dc. The current cannot change its direction, because thyristors conduct only one way. So the power V_dc × I is negative: it flows from the DC side to the grid. This works only if a source on the DC side drives the current, such as a motor that is braking. The circuit is then an inverter.'] },
    { h: 'Half controlled', p: ['With two thyristors and two diodes, the semiconverter, or with a freewheeling diode across the load, the output cannot become negative. The current runs round through the diodes. The average is again (V_m/π)(1 + cos α), also with a coil. The power factor is better, but no energy can go back.', 'Two full bridges back to back form a dual converter. It gives both signs of voltage and current, with α₁ + α₂ = 180°.'] },
    { h: 'Overlap', p: ['The source has a small inductance L_s. So the current cannot jump from one pair to the other. For the overlap angle μ both pairs conduct, and the output is 0 in this time. The average falls by 2ωL_sI/π. Example: ωL_s = 0.5 Ω and 20 A cost 6.4 V.', 'The angle follows from cos α - cos(α + μ) = 2ωL_sI/V_m.'] },
  ],
  words: [['firing angle α', 'the delay of the gate pulse'], ['continuous current', 'the load current never becomes 0'], ['full converter', 'four thyristors, output of both signs'], ['semiconverter', 'two thyristors and two diodes'], ['inverter operation', 'α > 90°, power goes back to the AC side'], ['overlap angle μ', 'both pairs conduct at the same time']],
  ask: [['A full bridge gives 200 V at α = 0. What does it give at α = 60° with a large coil?', '100 V.'], ['And with a resistor only?', '200 × (1 + 0.5)/2 = 150 V.'], ['Can a semiconverter send energy back to the grid?', 'No, its output is never negative.']],
},
thyrectthree: {
  parts: [
    { h: 'Large power, small ripple', p: ['For large powers three phases are used. Six thyristors form a bridge. Every 60° the next one gets its pulse. Always two conduct, one in the upper and one in the lower group, and each conducts for 120°. So each carries the load current for a third of the time.'] },
    { h: 'The average', p: ['The output follows a line voltage in pieces of 60°. With α = 0 each piece lies symmetrically round the peak. α shifts the piece to later angles: (3/π)∫V_mL cos θ dθ from α - 30° to α + 30° = (3V_mL/π) cos α. This is 1.35 V_LL cos α, if the current is continuous.', 'α is counted from the crossing of two phase voltages. This is 30° after the zero of the phase voltage.', 'Example: 415 V gives 560 V at α = 0, and 396 V at α = 45°.'], code: r`from math import cos, pi, sqrt, radians
def six_pulse(alpha, VLL=415, n=10000):
    a = radians(alpha) - pi / 6; h = (pi / 3) / n
    s = sum(cos(a + (k + 0.5) * h) for k in range(n)) * h
    return round(3 / pi * sqrt(2) * VLL * s)
print([six_pulse(x) for x in (0, 45, 90, 150)])`, lang: 'py', out: '[560, 396, 0, -485]\n' },
    { h: 'Overlap', p: ['As in one phase, the inductance of the source delays the change of the current. Here the average falls by 3ωL_sI/π. Example: 0.3 Ω and 100 A cost 28.6 V. So V_dc = 1.35V_LL cos α - 3ωL_sI/π. This formula is used for DC lines.'] },
    { h: 'The limit of the inverter', p: ['For α > 90° the power flows back to the grid. But α cannot reach 180°. After a thyristor goes off, it needs reverse voltage for its turn-off time. What is left is γ = 180° - α - μ.', 'Example: α = 150° with the overlap μ = 15.5° leaves γ = 14.5°. At 50 Hz 1° is 55.6 µs, so this is 0.8 ms. If γ is too small, the thyristor conducts again at the wrong time, and the DC side is shorted.'] },
    { h: 'Thyristors on a battery', p: ['In AC circuits the grid takes the current away. This is line commutation. On a DC supply nothing stops the current. So a charged capacitor is connected across the thyristor with the opposite sign. It takes over the current at once. This is forced commutation.', 'With a constant load current I the capacitor voltage changes evenly, dv/dt = I/C. It reaches 0 after t_c = CV/I. For this time the thyristor is in reverse. t_c must be larger than t_q.', 'Example: 30 µF, 300 V and 60 A give 150 µs.'], pic: r`   thyristor voltage
        |                 ___
        |              /
      0 +-----------/--------- t
        |        /|
        |     /   |
    -V  |  /      |
        |<-- t_c ->|
          reverse: it can recover` },
    { h: 'Pulse of current', p: ['Another way uses a capacitor and a coil. They send a current pulse through the thyristor against the load current. Its peak is V√(C/L), and it must be larger than the load current. The rest of the pulse flows through a diode.'] },
    { h: 'Twelve pulses', p: ['Two six-pulse bridges are combined. One is fed by a Y-Y transformer and the other by a Y-Δ transformer, which shifts its voltages by 30°. The ripple has twelve bumps per period. In the mains current the 5th and 7th harmonics of both bridges cancel. Large DC lines use this.'] },
  ],
  words: [['six-pulse converter', 'six thyristors, a pulse every 60°'], ['line commutation', 'the grid takes the current to the next thyristor'], ['forced commutation', 'a charged capacitor switches the thyristor off'], ['t_c', 'the reverse time that the circuit gives'], ['safety angle γ', '180° - α - μ'], ['twelve-pulse converter', 'two bridges shifted by 30°']],
  ask: [['V_dc = 300 V at α = 0. What is it at α = 60° with continuous current?', '150 V.'], ['A converter carries 150 A. What is the average current of each thyristor?', '50 A.'], ['C = 10 µF, V = 200 V and I = 40 A. How long is t_c?', '50 µs.']],
},
linequality: {
  parts: [
    { h: 'The voltage is a sine, the current is not', p: ['A heater takes a sine current from the grid. A rectifier with a large coil takes blocks: +I for one half wave and -I for the other. A phone charger takes short high pulses. Millions of them disturb the grid. This lesson measures how bad a current is.'] },
    { h: 'Harmonics', p: ['Fourier showed that every periodic current is a sum of sines. The first has the frequency of the grid, 50 Hz. This is the fundamental, with the RMS value I₁. The others have 2, 3, 4 … times this frequency and are called harmonics.', 'The squares of the RMS values add: I² = I₁² + I₂² + I₃² + …. The total harmonic distortion THD = √(I² - I₁²)/I₁ compares all harmonics with the fundamental.'] },
    { h: 'Only the fundamental carries power', p: ['The power is the average of v × i. If v is a pure sine, the product with a sine of another frequency has the average 0. So P = VI₁ cos φ₁, where φ₁ is the angle between v and the fundamental.', 'But the wires become warm from the whole current I. The apparent power is S = VI. So the power factor is P/S = (I₁/I) cos φ₁. The first part is called the distortion factor, and the second one the displacement factor.'] },
    { h: 'Square and block waves', p: ['Single-phase bridge with constant load current I: a square wave. I₁ = 0.9I, harmonics only with odd numbers, and the n-th one is I₁/n. THD = 48%.', 'Three-phase bridge: blocks of 120°. I₁ = 0.78I, and the whole RMS value is 0.816I. All multiples of 3 are missing, so 5, 7, 11, 13 … remain. THD = 31%.', 'The program calculates both directly from the waveforms.'], code: r`from math import sin, pi, sqrt
def check(width, n=36000):          # block width in degrees
    i = [1 if abs(x / 100 - 90) < width / 2 else 0
         for x in range(18000)]
    rms = sqrt(sum(i) / 18000)
    b1 = 2 / 18000 * sum(v * sin(pi * x / 18000)
                         for x, v in enumerate(i))
    I1 = b1 / sqrt(2)
    return round(I1, 2), round(I1/rms, 3), round(sqrt(rms**2/I1**2 - 1), 2)
print(check(180), check(120))`, lang: 'py', out: '(0.9, 0.9, 0.48) (0.78, 0.955, 0.31)\n' },
    { h: 'Thyristor converters', p: ['With the firing angle α the whole current block is shifted by α. So φ₁ = α. The power factor is 0.9 cos α for the single-phase full converter and 0.955 cos α for the six-pulse converter. Example: α = 45° gives 0.64 and 0.68. So a low output voltage means a bad power factor.'] },
    { h: 'The hot neutral wire', p: ['In three phases the fundamentals are shifted by 120° and cancel in the neutral. A third harmonic has three times the angle, 360°. So it is in step in all phases, and the three add up. Example: each phase has 10 A fundamental and 4 A third harmonic. The neutral carries 12 A, although the load is balanced.', 'In a delta winding the third harmonics go round inside and do not reach the lines.'], pic: r`   phase   fundamental    third harmonic

     a          0°              0°
     b       -120°           -360° = 0°
     c       -240°           -720° = 0°

   sum          0            3 x I3` },
    { h: 'Remedies', p: ['Filters of a coil and a capacitor are tuned to single harmonics, usually the 5th and 7th, and lead them away. More pulses, such as twelve, avoid them from the beginning. Modern converters switch fast and take a sine current that is in step with the voltage. Then the power factor is nearly 1.'] },
  ],
  words: [['fundamental', 'the sine with the frequency of the grid'], ['harmonic', 'a sine with a multiple of this frequency'], ['THD', 'all harmonics compared with the fundamental'], ['distortion factor', 'I₁/I'], ['displacement factor', 'cos φ₁ of the fundamental'], ['triplen harmonics', 'multiples of 3, they add up in the neutral']],
  ask: [['I₁ = 6 A and I = 7.5 A. What is the distortion factor?', '0.8.'], ['A square wave has I₁ = 45 A. What is its 5th harmonic?', '9 A.'], ['Which harmonics are missing in a six-pulse bridge?', 'All even ones and all multiples of 3.']],
},
inverter: {
  parts: [
    { h: 'AC from a battery', p: ['Solar cells and batteries give DC. Motors and the grid need AC. An inverter makes AC by connecting the load in turn with both signs to the DC source. The switches are IGBTs or MOSFETs, because they can be turned off at any time.'] },
    { h: 'Half bridge and full bridge', p: ['Two switches in series form a leg, and the load is connected to its middle. In a half bridge the other end of the load lies at the middle of the source, so the output is +V/2 or -V/2. A full bridge has two legs, and the output is +V or -V.', 'Both switches of one leg must never be closed together, because this would short the source. So there is a short pause between them, the dead time.', 'With a coil in the load the current cannot stop at once. Diodes across the switches let it flow on, back to the source.'], pic: r`   +V o----+-----------+
           |           |
          S1          S3      S1, S4 on: +V
           |           |      S3, S2 on: -V
           +---[load]--+
           |           |
          S2          S4      S1, S2 together:
           |           |      short circuit!
    0 o----+-----------+` },
    { h: 'What is in a square wave?', p: ['The square wave ±V has the RMS value V. Its fundamental has the peak 4V/π and the RMS value 0.9V. The n-th harmonic is 1/n of it, for odd n. Example: 300 V DC give 270 V fundamental, and the third harmonic has 90 V.', 'A coil in the load helps. With R = 6 Ω and ωL = 8 Ω the fundamental current is 270/10 = 27 A. For the third harmonic ωL is 24 Ω, so its current is only 90/24.7 = 3.6 A. The current is more like a sine than the voltage.'] },
    { h: 'Shorter pulses', p: ['If the output is 0 for a part of each half wave, the voltage can be controlled. Let the pulse be 2d wide and lie in the middle. Its RMS value is V√(2d/π), and the n-th harmonic has the peak (4V/(nπ)) sin nd in size.', 'With 2d = 120°, d = 60° and sin 3d = 0. So the third harmonic vanishes. In general choose sin nd = 0 to remove harmonic n.'], code: r`from math import sin, pi, radians
def peak(n, width, V=300):
    d = radians(width / 2)
    return round(abs(4 * V / (n * pi) * sin(n * d)), 1)
for width in [180, 120, 72]:
    print(width, [peak(n, width) for n in (1, 3, 5, 7)])`, lang: 'py', out: '180 [382.0, 127.3, 76.4, 54.6]\n120 [330.8, 0.0, 66.2, 47.3]\n72 [224.5, 121.1, 0.0, 51.9]\n' },
    { h: 'Three phases', p: ['Three legs work with a shift of 120°. In the 180° mode each switch is on for half a period, and always three are on. The line voltage is a block of 120°, with the RMS value 0.816V and the fundamental 0.78V. Multiples of 3 are missing. The phase voltage of a star load has the steps V/3 and 2V/3 and the RMS value 0.471V.', 'Example: 500 V and a star of 20 Ω. The phase voltage is 236 V, and the power 3 × 236²/20 = 8.3 kW.'] },
    { h: 'The 120° mode', p: ['Each switch is on for only 120°, and always two are on. One phase is then open. The phase voltage has blocks of V/2, RMS 0.408V. The voltage is lower, but between the two switches of a leg there is always a pause of 60°. So a short circuit is impossible.'] },
    { h: 'Voltage source or current source', p: ['The usual inverter has a large capacitor at its input. Its voltage is fixed, and the load decides the current. This is a voltage source inverter.', 'The other kind has a large coil at the input. Its current is fixed, and the load decides the voltage. It survives a short circuit at the output, but the circuit must never be opened.'] },
  ],
  words: [['leg', 'two switches in series with the output in the middle'], ['dead time', 'a pause in which both switches are open'], ['fundamental', 'the useful sine in the output'], ['180° mode', 'three switches on at any time'], ['120° mode', 'two switches on at any time'], ['VSI, CSI', 'voltage source and current source inverter'], ['feedback diode', 'lets the current of a coil flow back']],
  ask: [['A full bridge has 100 V DC. What is the RMS value of the fundamental?', '90 V.'], ['Why is a dead time needed?', 'So that both switches of a leg are never on together.'], ['Which pulse width removes the fifth harmonic?', '5d = 180°, so 2d = 72°.']],
},
spwm: {
  parts: [
    { h: 'A sine made of pulses', p: ['A square wave contains large low harmonics, such as the 3rd and 5th. They are hard to filter. A better way is to switch many times in each period and to vary the width of the pulses. Where the sine should be high, the pulses are wide. A coil, such as the winding of a motor, takes the average, and the current is almost a sine.'] },
    { h: 'How the pulses are found', p: ['Compare two signals: a sine, which is the wish, and a fast triangle. While the sine is above the triangle, the upper switch is on. Otherwise the lower one is on.', 'm_a = (peak of the sine)/(peak of the triangle) is the modulation index. m_f = (frequency of the triangle)/(frequency of the sine). Example: 10 kHz and 50 Hz give m_f = 200.'], pic: r`   wish low      wish middle     wish high

    _    _        __   __        ____ ____
   | |  | |      |  | |  |      |    |    |
   | |__| |__    |  |_|  |_     |    |    |_

   average low   half            average high` },
    { h: 'Why it works', p: ['During one period of the fast triangle the sine s hardly changes. The sine lies above the triangle for the share ½(1 + s) of the time, if the triangle goes from -1 to 1. Against the middle of the source the output is +V/2 or -V/2. So its average is (V/2) × s. This is exactly the wish, enlarged by V/2.', 'So the fundamental has the peak m_aV/2 in a half bridge and m_aV in a full bridge, as long as m_a ≤ 1.'] },
    { h: 'Where are the harmonics?', p: ['They have not vanished. They have moved to frequencies near m_f, 2m_f and so on. There even a small coil stops them. The program makes the pulses for m_a = 0.8 and m_f = 21 and calculates some harmonics, as a share of V/2.'], code: r`from cmath import exp
from math import sin, pi
N, ma, mf = 84000, 0.8, 21
def tri(x): x %= 1; return 4*x - 1 if x < 0.5 else 3 - 4*x
out = [1 if ma * sin(2*pi*(k+.5)/N) > tri(mf*(k+.5)/N) else -1
       for k in range(N)]
for n in [1, 3, 5, 19, 21, 23]:
    c = sum(v * exp(-2j*pi*n*(k+.5)/N) for k, v in enumerate(out))
    print(n, round(abs(c) * 2 / N, 2))`, lang: 'py', out: '1 0.8\n3 0.0\n5 0.0\n19 0.22\n21 0.82\n23 0.22\n' },
    { h: 'Three phases', p: ['Three sines, shifted by 120°, are compared with one common triangle. The phase voltage has the peak m_aV/2, so the line voltage has the RMS value √3 m_aV/(2√2) = 0.612m_aV. Example: V = 560 V and m_a = 0.9 give 309 V.', 'If m_f is a multiple of 3, the harmonic at m_f is equal in all phases and vanishes from the line voltage. If more voltage is needed, a third harmonic can be added to the three sines. It lowers their peaks and also cancels between the lines. This gives 15% more.', 'With m_a > 1 the voltage still grows a little, but low harmonics come back.'] },
    { h: 'Power in both directions', p: ['The same circuit can also work between the grid and a DC source in the other direction. The converter makes a voltage V_c with the angle δ to the grid voltage V_s, and a coil X lies between them. As on a line, P = V_sV_c sin δ/X per phase. If δ changes its sign, the power flows the other way. So an electric car or a lift can send its braking energy back.', 'Example: 230 V on both sides, X = 2 Ω and δ = 10° give 4.6 kW per phase. The DC voltage must be higher than the peak of the line voltage.'] },
    { h: 'The price', p: ['Every switching costs energy, so the switching loss grows with the frequency of the triangle. Low frequencies can be heard as a whistle. So often some kHz up to about 20 kHz are chosen.'] },
  ],
  words: [['SPWM', 'pulse width modulation with a sine as the wish'], ['modulation index m_a', 'peak of the sine divided by peak of the triangle'], ['m_f', 'triangle frequency divided by sine frequency'], ['overmodulation', 'm_a > 1'], ['active front end', 'a converter with power in both directions'], ['switching frequency', 'the frequency of the triangle']],
  ask: [['A half bridge has V = 300 V and m_a = 0.5. What is the peak of the fundamental?', '75 V.'], ['The triangle has 5 kHz, the sine 50 Hz. Near which frequency are the first harmonics of a half bridge?', 'Near 5 kHz, m_f = 100.'], ['How does the converter turn the direction of the power?', 'By changing the sign of δ.']],
},
};
