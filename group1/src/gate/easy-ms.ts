import type { Easy } from './easy';
const r = String.raw;
export const EASY_MS: Record<string, Easy> = {
measerrors: {
  parts: [
    { h: 'No measurement is exact', p: ['Measure the same table ten times, and the results differ a little. So a result without its uncertainty is not complete. This lesson shows how to state it, and what happens to it in a calculation.', 'Error = measured value - true value. The relative error is the error divided by the true value.'] },
    { h: 'Three different words', p: ['Accuracy: how near the results are to the true value. Precision: how near they are to each other. Resolution: the smallest change that the instrument shows.', 'A scale that always shows 5 kg too much is precise but not accurate. This is a systematic error. It is the same each time, and only a comparison with a better instrument reveals it. Random errors change from reading to reading, and averaging makes them smaller.'], pic: r`   accurate,       precise,        both
   not precise     not accurate

      x               x x
        +  x          xx  +          xx
     x                               +x
         x                           x

   + : true value    x : readings` },
    { h: 'Limiting errors', p: ['A maker guarantees a limit, usually in per cent of the full scale. A voltmeter for 100 V with ±2% can be wrong by 2 V at every point of its scale. If it shows 40 V, this is 5% of the reading. So choose a range in which the pointer is far to the right.', 'In the worst case all errors push in the same direction. For a sum or a difference the absolute errors add. For a product or a quotient the relative errors add, and a power n multiplies the relative error by n. Example: P = V²/R with 1% in V and 3% in R gives 2 × 1 + 3 = 5%.'] },
    { h: 'Standard uncertainty', p: ['The worst case is rare. Independent random errors partly cancel. Then their squares add: u² = Σ(∂f/∂xᵢ)²uᵢ². A small change dxᵢ changes f by (∂f/∂xᵢ)dxᵢ, and the mixed products of independent errors have the average 0.', 'For the example above: √((2 × 1)² + 3²) = 3.6%, and not 5%. Read the question: "limiting error" means add, "standard deviation" means the root of the squares.'] },
    { h: 'The mean of many readings', p: ['The standard deviation σ describes the spread of single readings. The mean of n independent readings has the spread σ/√n. Four times as many readings halve it. Example: σ = 0.4 mV and 16 readings give 0.1 mV.', 'The program checks this with dice. It goes through all possible results of one and of four dice and calculates the standard deviation of the mean.'], code: r`from itertools import product
def spread(n):
    means = [sum(t) / n for t in product(range(1, 7), repeat=n)]
    m = sum(means) / len(means)
    return (sum((x - m)**2 for x in means) / len(means)) ** 0.5
print(round(spread(1), 3), round(spread(4), 3))`, lang: 'py', out: '1.708 0.854\n' },
    { h: 'Finding σ', p: ['From n readings: σ² ≈ Σ(x - x̄)²/(n - 1). We divide by n - 1 and not by n, because the mean x̄ was calculated from the same readings and lies a little too near to them. Example: 4, 6, 8 have the mean 6, and the sum of squares is 8. So σ² = 4 and σ = 2.', 'If the errors are normal, 68% of all readings lie within ±σ and 95% within ±2σ. If a value is rounded and every error between -a and a is equally likely, its uncertainty is a/√3.'] },
    { h: 'Where the units come from', p: ['There are seven base units: metre, kilogram, second, ampere, kelvin, mole and candela. Since 2019 they are defined by fixed constants of nature. National laboratories realise them, for example the second with caesium atoms. Each good instrument is compared with a better one, and so on up to the national standard. This chain is called traceability.'] },
  ],
  words: [['accuracy', 'nearness to the true value'], ['precision', 'nearness of the readings to each other'], ['resolution', 'the smallest visible change'], ['limiting error', 'the largest error that is guaranteed'], ['standard uncertainty', 'a standard deviation that describes the doubt'], ['full scale', 'the largest value of the range'], ['traceability', 'a chain of comparisons up to the standard']],
  ask: [['A 50 V meter has ±2% of full scale. What is the possible error at 10 V?', '1 V, which is 10% of the reading.'], ['x = ab, with limiting errors of 2% and 3%. What is the limiting error of x?', '5%.'], ['σ = 3. How many readings make the spread of the mean 1?', '9.']],
},
pointermeters: {
  parts: [
    { h: 'How a pointer knows its place', p: ['In a pointer instrument three torques act. The current turns the pointer. A spring pulls it back, more strongly the further it turns. It stops where both are equal. Without the third one, the damping, it would swing for a long time.'] },
    { h: 'Three types', p: ['Moving coil, PMMC: a coil turns in the field of a magnet. The torque is proportional to i, and the pointer shows the average. The scale is even. A pure alternating current gives 0.', 'Moving iron: a coil pulls a piece of iron. The torque is ½i² dL/dθ. Because of the square it works with AC and shows the RMS value, but the scale is not even.', 'Electrodynamometer: a coil turns in the field of another coil. The torque is proportional to i₁i₂. With the same current in both it shows the exact RMS value. It can also measure power.', 'Example: i = 5 + 10 sin ωt. PMMC: 5. Moving iron: √(25 + 50) = 8.66.'] },
    { h: 'A larger range for current', p: ['The coil stands only a small current I_m, and it has the resistance R_m. For a larger current I, a small resistor, the shunt, is connected in parallel. Both have the same voltage: I_mR_m = (I - I_m)R_sh. With m = I/I_m this is R_sh = R_m/(m - 1).', 'Example: 2 mA and 50 Ω for 0.5 A. m = 250, R_sh = 50/249 = 0.201 Ω.'], pic: r`   ammeter                voltmeter

   I --+--( coil )--+--   o--[ R_s ]--( coil )--o
       |            |
       +-[ R_sh ]---+     R_s large, in series
      R_sh small` },
    { h: 'A voltmeter', p: ['For a voltage V a resistor in series limits the current to I_m: R_s = V/I_m - R_m. The same coil for 100 V needs 50,000 - 50 = 49,950 Ω.', 'The sensitivity is 1/I_m in Ω per volt, here 500 Ω/V. The resistance of a range is sensitivity × range, and it does not depend on the reading.'] },
    { h: 'The meter changes the circuit', p: ['A voltmeter takes a little current. If the circuit has the Thevenin resistance R_th, the meter and R_th form a voltage divider: shown value = V × R_v/(R_v + R_th). Example: 12 V behind 10 kΩ with a meter of 50 kΩ shows 10 V. So a voltmeter should have a very large resistance, and an ammeter a very small one.'] },
    { h: 'Rectifier instruments', p: ['A moving coil with a rectifier measures the average of |v|. But people want the RMS value. For a sine the ratio RMS/average is 1.11, so the scale is printed with this factor. For every other shape the scale is wrong. The program compares reading and truth for peaks of 1.'], code: r`from math import sin, pi, sqrt
n = 40000
shapes = {"sine": lambda x: sin(2 * pi * x),
          "square": lambda x: 1 if x < 0.5 else -1,
          "triangle": lambda x: 1 - 4 * abs(x - 0.5)}
for name, f in shapes.items():
    v = [f((k + 0.5) / n) for k in range(n)]
    shown = 1.1107 * sum(map(abs, v)) / n
    true = sqrt(sum(x * x for x in v) / n)
    print(name, round(shown, 3), round(true, 3))`, lang: 'py', out: 'sine 0.707 0.707\nsquare 1.111 1.0\ntriangle 0.555 0.577\n' },
    { h: 'Special types', p: ['Electrostatic instruments use the force between charged plates. They suit high voltages and take almost no current. Thermocouple instruments measure the heat of the current. They show the true RMS value for any shape, up to very high frequencies. Induction instruments work only with AC and were used in energy meters.'] },
  ],
  words: [['PMMC', 'permanent magnet moving coil, shows the average'], ['moving iron', 'shows the RMS value'], ['shunt', 'a small resistor parallel to the coil'], ['sensitivity', 'resistance per volt of range'], ['loading', 'the meter changes the value that it measures'], ['form factor', 'RMS divided by average, 1.11 for a sine']],
  ask: [['A coil has 1 mA and 90 Ω. Which shunt gives a range of 10 mA?', '90/9 = 10 Ω.'], ['i = 4 + 3√2 sin ωt. What does a moving coil show, and what a moving iron?', '4 and √(16 + 9) = 5.'], ['A voltmeter has 10 kΩ/V. What is the resistance of its 50 V range?', '500 kΩ.']],
},
powermeters: {
  parts: [
    { h: 'Volts times amperes is not enough', p: ['In an AC circuit the product of the two RMS values is only the apparent power. The real power is the average of v × i at every moment. For sines it is VI cos φ. An instrument must therefore see voltage and current together.'] },
    { h: 'The wattmeter', p: ['It is an electrodynamometer. The fixed coil carries the current of the load. The moving coil, in series with a large resistor, lies across the voltage. The torque is proportional to v × i, and the slow pointer shows the average.', 'If v and i contain several frequencies, only equal frequencies give an average. Example: v = 100 sin ωt + 40 sin 3ωt and i = 5 sin ωt + 2 sin 5ωt give 100 × 5/2 = 250 W.'], pic: r`          current coil
   o------(MMMM)-------+--------o
                       |
                   (pressure      load
                     coil)
                       |
   o-------------------+--------o

   reading = average of v x i` },
    { h: 'Three phases', p: ['Blondel showed: with n wires n - 1 wattmeters are enough. So three wires need two, also for an unbalanced load, and four wires need three.', 'For a balanced load the two readings are W₁ = V_LI_L cos(30° - φ) and W₂ = V_LI_L cos(30° + φ). The sum is √3V_LI_L cos φ = P. The difference is V_LI_L sin φ, so Q = √3(W₁ - W₂).', 'Example: 400 V, 10 A, φ = 45°. W₁ = 4000 cos 15° = 3864 W and W₂ = 4000 cos 75° = 1035 W. P = 4899 W.'] },
    { h: 'Reading the power factor', p: ['tan φ = √3(W₁ - W₂)/(W₁ + W₂). Equal readings: cos φ = 1. W₂ = 0: φ = 60°, cos φ = 0.5. W₂ negative: cos φ is below 0.5. Then its coil must be reversed to read it, and the value counts as negative.', 'The program shows the readings for some angles, as a share of V_LI_L.'], code: r`from math import cos, radians
for phi in [0, 30, 60, 75]:
    w1 = cos(radians(30 - phi)); w2 = cos(radians(30 + phi))
    print(phi, round(w1, 3), round(w2, 3) + 0,
          round(w1 + w2, 3))`, lang: 'py', out: '0 0.866 0.866 1.732\n30 1.0 0.5 1.5\n60 0.866 0.0 0.866\n75 0.707 -0.259 0.448\n' },
    { h: 'The energy meter', p: ['An electricity meter at home adds up the power over the time. In the old type a disc turns with a speed proportional to the power. The constant k says how many turns belong to 1 kWh.', 'Example: k = 800 turns per kWh, and 12 turns in 45 s. The energy is 12/800 = 0.015 kWh. The power is 0.015 × 3600/45 = 1.2 kW.', 'If a meter makes 102 turns where 100 would be right, its error is +2%.'] },
    { h: 'Errors', p: ['The coils of a wattmeter use a little power themselves. If the pressure coil lies on the side of the load, its own V²/R_p is counted too.', 'The pressure coil also has a small inductance, so its current lags by a small angle β. For lagging loads the meter then shows too much, by the factor 1 + tan φ tan β. This is worst at a low power factor.', 'A disc may creep, which means turn without a load. Two small holes in the disc stop this.'] },
    { h: 'Digital meters', p: ['A modern meter measures v and i several thousand times per second, multiplies the numbers and adds them. From the same numbers it also finds the RMS values, Q and cos φ. It can send the result by radio.'] },
  ],
  words: [['wattmeter', 'shows the average of v × i'], ['current coil', 'in series with the load'], ['pressure coil', 'across the voltage'], ['two-wattmeter method', 'two instruments for three wires'], ['meter constant k', 'turns or pulses per kWh'], ['creep', 'the disc turns without a load']],
  ask: [['Two wattmeters show 6 kW and 6 kW. What are P and cos φ?', '12 kW and 1.'], ['A meter has 1000 pulses per kWh and gives 50 pulses in 6 minutes. What is the load?', '0.05 kWh in 0.1 h, so 0.5 kW.'], ['How many wattmeters are needed for four wires?', '3.']],
},
dcbridges: {
  parts: [
    { h: 'Comparing is better than reading', p: ['An ohmmeter is good to perhaps 1%. But two weights can be compared on a balance much more exactly than a spring scale can measure. A bridge does the same with resistors. It only has to show if a current is zero, and this can be seen very exactly.'] },
    { h: 'The Wheatstone bridge', p: ['Two voltage dividers lie next to each other on the same source. A sensitive meter connects their middle points. If both points have the same voltage, no current flows: the bridge is balanced. Then R₁/R₂ = R₃/R_x, so R_x = R₂R₃/R₁.', 'Example: R₁ = 100 Ω, R₂ = 250 Ω, R₃ = 64 Ω give R_x = 160 Ω.', 'The voltage of the source does not appear, and neither does the scale of the meter.'], pic: r`             + V
           /     \
         R_1     R_3
         /         \
        o----(G)----o
         \         /
         R_2     R_x
           \     /
             0 V` },
    { h: 'Measuring small changes', p: ['Sensors such as strain gauges change their resistance by less than 1%. Take four equal arms R, and let one change to R(1 + δ). One divider gives V/2, the other V(1 + δ)/(2 + δ). The difference is Vδ/(4 + 2δ), about Vδ/4.', 'Example: 5 V and δ = 0.3% give 3.75 mV. Two arms that change in opposite directions give twice as much, and four active arms four times as much: Vδ.', 'The program shows how good the short formula is for 10 V.'], code: r`for d in [0.001, 0.01, 0.1]:
    exact = 10 * (1 + d) / (2 + d) - 5
    print(d, round(exact * 1000, 2), "mV  short:",
          round(10 * d / 4 * 1000, 2), "mV")`, lang: 'py', out: '0.001 2.5 mV  short: 2.5 mV\n0.01 24.88 mV  short: 25.0 mV\n0.1 238.1 mV  short: 250.0 mV\n' },
    { h: 'Very small resistances', p: ['A joint of two copper bars may have 0.0001 Ω. The connecting wires have more than that, so a Wheatstone bridge would measure the wires. The Kelvin double bridge uses four connections: two bring the current and two take the voltage directly at the resistor. A second pair of arms removes the influence of the connecting wire.'] },
    { h: 'Very large resistances', p: ['The insulation of a cable has many megohms. Loss of charge: charge a capacitor to V₀ and let it discharge through R. After the time t, V = V₀e^(-t/RC), so R = t/(C ln(V₀/V)).', 'Example: 1 nF falls from 500 V to 400 V in 60 s. R = 60/(10⁻⁹ × 0.223) = 2.7 × 10¹¹ Ω.', 'Current may also creep over the dirty surface. A guard ring with the same voltage catches it before it reaches the meter. A megger is a handy instrument that applies 500 V or more and shows megohms.'] },
    { h: 'The potentiometer', p: ['A constant current flows through a long even wire, so the voltage grows evenly with the length. An unknown voltage is compared with a piece of the wire. At balance no current is taken from the source. So its true EMF is measured, without any loading.', 'First the scale is set with a standard cell. Example: 1.018 V balances at 40.72 cm, so 0.025 V per cm. An unknown voltage balances at 62 cm: 1.55 V.'] },
    { h: 'Which method?', p: ['Below about 1 Ω: Kelvin double bridge. From 1 Ω to 100 kΩ: Wheatstone bridge. Above: megger or loss of charge. If a bridge is not balanced, calculate both dividers and subtract. The Thevenin resistance seen by the meter is R₁ ∥ R₂ + R₃ ∥ R_x.'] },
  ],
  words: [['balance', 'no current through the meter'], ['Wheatstone bridge', 'for middle resistances'], ['Kelvin double bridge', 'for very small resistances'], ['loss of charge', 'finds a large R from a slow discharge'], ['guard ring', 'leads surface currents past the meter'], ['megger', 'shows insulation resistance directly'], ['potentiometer', 'compares voltages without taking current']],
  ask: [['R₁ = 10 Ω, R₂ = 30 Ω and R₃ = 7 Ω. What is R_x = R₂R₃/R₁?', '21 Ω.'], ['One of four equal arms changes by 0.4% on 10 V. What is the output?', '10 mV.'], ['Why does the source voltage not matter at balance?', 'Both dividers change in the same ratio.']],
},
acbridges: {
  parts: [
    { h: 'A bridge for coils and capacitors', p: ['A Wheatstone bridge with a battery can measure only resistors. Coils and capacitors need alternating voltage. The four arms are now impedances, and the detector can be a headphone or an amplifier with a meter. The source gives a pure tone.'] },
    { h: 'Two conditions at once', p: ['At balance both middle points have the same voltage at every moment, in size and in phase. So Z₁Z₄ = Z₂Z₃ must hold for complex numbers. The sizes multiply, and the angles add: |Z₁||Z₄| = |Z₂||Z₃| and θ₁ + θ₄ = θ₂ + θ₃.', 'So two knobs are needed, and they are turned by turns until the tone vanishes.', 'Test the angles first. If arms 2 and 3 are resistors and arm 4 is a coil with an angle above 0, arm 1 must have a negative angle, so it contains a capacitor. Otherwise balance is impossible.'], pic: r`            source ~
           /        \
         Z_1        Z_3
         /            \
        o---(phone)----o
         \            /
         Z_2        Z_4
           \        /

   balance: Z_1 x Z_4 = Z_2 x Z_3` },
    { h: 'Maxwell: measuring a coil', p: ['Arm 1 is R₁ parallel to C₁, arms 2 and 3 are resistors, and arm 4 is the coil R_x + jωL_x. 1/Z₁ = 1/R₁ + jωC₁. So R_x + jωL_x = R₂R₃(1/R₁ + jωC₁). Compare the parts: R_x = R₂R₃/R₁ and L_x = R₂R₃C₁.', 'ω has vanished, so the exact frequency does not matter.', 'Example: R₂ = 2 kΩ, R₃ = 500 Ω, C₁ = 0.05 µF, R₁ = 40 kΩ give L_x = 50 mH and R_x = 25 Ω. The program checks the balance at two frequencies.'], code: r`R1, C1, R2, R3 = 40e3, 0.05e-6, 2e3, 500
Lx, Rx = R2 * R3 * C1, R2 * R3 / R1
for w in [1000, 5000]:
    Z1 = 1 / (1 / R1 + 1j * w * C1)
    Z4 = Rx + 1j * w * Lx
    print(w, round(abs(Z1 * Z4 - R2 * R3), 3), "Q =", round(w * Lx / Rx, 2))`, lang: 'py', out: '1000 0.0 Q = 2.0\n5000 0.0 Q = 10.0\n' },
    { h: 'Relatives for coils', p: ['Q = ωL/R says how good a coil is. For a large Q, R₁ of the Maxwell bridge would be too large. The Hay bridge puts R₁ and C₁ in series and suits Q above 10. But its result depends on the frequency. The Anderson bridge suits also coils with a low Q.'] },
    { h: 'Schering: measuring a capacitor', p: ['A real capacitor has a small loss, described by tan δ = ωCR for a resistor in series. δ is the angle that is missing to 90°. For insulation at high voltage it must be small.', 'Schering bridge: C_x = C₂R₄/R₃ and tan δ = ωC₄R₄. Example: C₂ = 100 pF, R₄ = 318 Ω, R₃ = 159 Ω, C₄ = 0.1 µF, 50 Hz. C_x = 200 pF and tan δ = 0.01. If tan δ of a cable rises over the years, its insulation is getting old.'] },
    { h: 'Wien: measuring a frequency', p: ['One arm has R and C in series, and another one has R and C in parallel. Balance is possible only at f = 1/(2πRC), if the two other arms have the ratio 2 : 1. So the bridge measures frequencies, and it is also the heart of the Wien bridge oscillator.'] },
    { h: 'The Q-meter', p: ['Put the coil in series with a variable capacitor and a small known voltage V. At resonance the voltage on the capacitor is Q times V. Example: 20 mV in and 1.6 V on the capacitor give Q = 80. Also L = 1/(ω²C).', 'A coil has a small capacitance C_d between its own turns. It is found with two resonances, at f with C₁ and at 2f with C₂: C_d = (C₁ - 4C₂)/3. Example: 430 pF and 100 pF give 10 pF.'] },
  ],
  words: [['impedance Z', 'the complex resistance of an arm'], ['detector', 'shows if both points have the same voltage'], ['Q', 'ωL/R, the quality of a coil'], ['tan δ', 'the loss of a capacitor'], ['Maxwell, Hay, Anderson', 'bridges for coils'], ['Schering', 'a bridge for capacitors and insulation'], ['Wien', 'a bridge for frequency']],
  ask: [['Maxwell bridge: R₂ = R₃ = 1 kΩ and C₁ = 20 nF. What is L_x?', '10⁶ × 20 × 10⁻⁹ = 20 mH.'], ['Three arms are resistors. Can the fourth one be a coil at balance?', 'No, the angles would not fit.'], ['A Q-meter has 10 mV at the input and 0.9 V at the capacitor. What is Q?', '90.']],
},
};
