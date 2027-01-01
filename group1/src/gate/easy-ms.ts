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
ctpt: {
  parts: [
    { h: 'Small copies of large values', p: ['Nobody can lead 1000 A or 100 kV into an instrument. Instrument transformers make small copies. The current transformer, CT, is connected in series with the line and gives up to 5 A or 1 A. The voltage transformer, PT or VT, is connected across the line and gives about 110 V. They also separate the person at the meter from the high voltage.', 'True value = reading × ratio. For power both ratios count. Example: CT 300/5, PT 33,000/110, and the wattmeter shows 400 W. P = 60 × 300 × 400 = 7.2 MW.'] },
    { h: 'Two opposite ways of working', p: ['A PT works like a normal transformer with almost no load. The voltage is given, and the current is small. A short circuit at its output would burn it.', 'In a CT the line decides the current, whatever the instrument does. Its output is nearly shorted by the ammeter. The flux of the small current cancels almost the whole flux of the line current, so the core carries only a little flux.'], pic: r`   CT: in the line             PT: across the line

   ---(one turn)--- line       line ---+
        ||                             )||(
      (((((( many turns                )||( --o
       |    |                          )||(   V
       +-(A)+  nearly short    gnd ----+    --o
                                       nearly open` },
    { h: 'Never open a CT', p: ['If the output of a CT is opened while the line carries current, the cancelling current is missing. The whole line current now magnetises the core. The flux becomes very large and changes quickly, and at the open ends appears a voltage that can kill. The core also becomes hot.', 'So short the output before the ammeter is removed, and never put a fuse there.'] },
    { h: 'Errors', p: ['A small part of the line current is needed to magnetise the core. So the output is a little too small, and it has a small phase error. The actual ratio R is about n + I_w/I₂, where n is the turns ratio and I_w the loss part of this current. Ratio error = (K_n - R)/R, with the ratio K_n from the plate.', 'Example: K_n = n = 100, I_w = 2 A, I₂ = 5 A. R = 100.4, and the error is -0.4%. In CTs with many turns, slightly fewer turns on the output side make up for it.', 'The phase error is about I_m/(nI₂) in radians. It matters for power at a low power factor.'] },
    { h: 'Burden', p: ['The burden is the load that the instruments and their wires put on the output, in VA. A CT for 1 A and 5 VA may drive at most 5/1² = 5 Ω. With a larger load the core needs more flux, and the errors grow. The class says how good it is: class 0.5 means 0.5% at the rated current.'] },
    { h: 'The probe of an oscilloscope', p: ['A 10:1 probe contains 9 MΩ. With the 1 MΩ of the oscilloscope it forms a divider. But the input also has a capacitance, for example 27 pF, and at high frequencies this decides. So a small capacitor C₁ is put across the 9 MΩ. The division is the same for all frequencies if R₁C₁ = R₂C₂, so C₁ = 27/9 = 3 pF.', 'The program calculates the ratio at 100 kHz for three values of C₁.'], code: r`from math import pi
def ratio(C1, f=1e5, R1=9e6, R2=1e6, C2=27e-12):
    w = 2 * pi * f
    Z1 = 1 / (1/R1 + 1j*w*C1); Z2 = 1 / (1/R2 + 1j*w*C2)
    return round(abs(Z2 / (Z1 + Z2)), 3)
for c in [1, 3, 6]:
    print(c, "pF:", ratio(c * 1e-12))`, lang: 'py', out: '1 pF: 0.036\n3 pF: 0.1\n6 pF: 0.182\n' },
    { h: 'Measuring without opening the line', p: ['A clamp closes round the wire. With a simple coil it is a CT and works only for AC. With a Hall sensor it also measures DC. A Rogowski coil has no iron and never saturates. Its output follows di/dt, so an integrator is needed.'] },
  ],
  words: [['CT', 'current transformer, in series with the line'], ['PT, VT', 'voltage transformer, across the line'], ['burden', 'the load on the output, in VA'], ['ratio error', 'difference between the ratio on the plate and the actual one'], ['phase error', 'small angle between line current and copy'], ['Rogowski coil', 'a coil without iron for large currents']],
  ask: [['CT 200/5, and the ammeter shows 2 A. What is the line current?', '80 A.'], ['What must be done before the ammeter of a CT is removed?', 'The output must be shorted.'], ['Which clamp measures DC?', 'One with a Hall sensor.']],
},
digitalmeters: {
  parts: [
    { h: 'From voltage to digits', p: ['A digital voltmeter has three parts. A divider or an amplifier brings the voltage into the right range. A converter turns it into a number. A display shows the number. The input has usually 10 MΩ, so the circuit is hardly disturbed.'] },
    { h: 'What is half a digit?', p: ['A display with 3 digits goes from 000 to 999. If one more place in front can show only 0 or 1, we speak of 3½ digits. It goes from 0000 to 1999, which are 2000 steps. In general N½ digits have 2 × 10ᴺ steps.', 'The smallest step is the resolution: range/steps. A 3½ digit meter on the 20 V range shows up to 19.99 V in steps of 10 mV.'], pic: r`   3 digits :    9 9 9     1000 steps
   3 1/2    :  1 9 9 9     2000 steps
   4 digits :  9 9 9 9    10000 steps
   4 1/2    : 1 9 9 9 9   20000 steps` },
    { h: 'Reading the accuracy', p: ['Data sheets say, for example, ±(0.5% of reading + 1 digit). The first part comes from the reference and the divider and grows with the value. The second part comes from offset and rounding and is the same at every value.', 'Example: 8.00 V on the 20 V range. 0.5% is 0.04 V, and 1 digit is 0.01 V. Together ±0.05 V. At 0.10 V the digit alone is already 10% of the reading. So choose the smallest range that fits.'] },
    { h: 'Which converter?', p: ['Most multimeters use the dual slope converter. It integrates the input over a fixed time T₁. If T₁ is a whole number of mains periods, such as 20 ms or 100 ms for 50 Hz, the hum adds up to 0. It is slow but exact. For fast measurements a SAR converter is used.'] },
    { h: 'AC: average or true RMS?', p: ['A cheap meter rectifies the voltage, takes the average and multiplies by 1.11. This is correct only for a sine. A true RMS meter squares, averages and takes the root. It is correct for all shapes.', 'The program compares both for a sine with the peak 325 V, and for a dimmer that cuts away the first half of each half wave.'], code: r`from math import sin, pi, sqrt
def meters(cut, n=20000):        # cut in degrees
    v = [325 * sin(pi * (k + .5) / n)
         if (k + .5) / n * 180 > cut else 0 for k in range(n)]
    return (round(1.1107 * sum(v) / n),
            round(sqrt(sum(x * x for x in v) / n)))
print("sine  ", meters(0))
print("dimmer", meters(90))`, lang: 'py', out: 'sine   (230, 230)\ndimmer (115, 162)\n' },
    { h: 'Crest factor', p: ['Crest factor = peak/RMS. For a sine it is 1.41. Short pulses have a large one. Example: peak 10 V, on for 10% of the time. RMS = 10√0.1 = 3.16 V, so the crest factor is 3.16. A true RMS meter is correct only up to a limit, often 3 to 5, because it must not clip the peaks.'] },
    { h: 'Ohms and amperes', p: ['For resistance the meter sends a known current and measures the voltage. For small resistances four wires are used, so that the leads do not count. For current it measures the voltage on a small shunt.', 'Noise can come in two ways. Normal mode: in series with the signal. Common mode: on both wires together. Good meters reduce both by many dB.'] },
  ],
  words: [['resolution', 'the smallest step of the display'], ['half digit', 'a first place that shows only 0 or 1'], ['count, digit', 'one step of the last place'], ['true RMS', 'correct for every shape'], ['crest factor', 'peak divided by RMS'], ['normal mode', 'noise in series with the signal'], ['common mode', 'noise on both wires together']],
  ask: [['How many steps has a 5½ digit meter?', '200,000.'], ['A 3½ digit meter is on the 200 V range. What is its step?', '0.1 V.'], ['A cheap meter measures a square wave of ±5 V. What does it show?', '5 × 1.11 = 5.55 V, and 5 V is correct.']],
},
freqmeters: {
  parts: [
    { h: 'Counting is the most exact method', p: ['Time can be measured better than any other quantity. A cheap quartz clock is wrong by only a few millionths. So frequency, time and phase are all measured by counting pulses. This lesson shows how, and then a circuit that makes one oscillator follow another.'] },
    { h: 'The frequency counter', p: ['A gate is open for an exactly known time T_gate. During this time the waves are counted: f = N/T_gate. Example: 1234 waves in 0.5 s are 2468 Hz.', 'The gate does not open in step with the wave. So the count can be wrong by 1. This means an error of ±1/T_gate, here ±2 Hz, for every frequency. In addition there is the error of the clock.'] },
    { h: 'Low frequencies: measure the period', p: ['At 20 Hz and a gate of 1 s the error ±1 is 5%. So turn the roles round: the unknown wave opens the gate for one period, and the pulses of a fast clock are counted. With 1 MHz there are 50,000 pulses, and ±1 is only 0.002%.', 'The relative errors are 1/(fT_gate) for counting and f/f_clock for the period. They are equal at f = √(f_clock/T_gate). Below this frequency measure the period, above it count.'], code: r`clock, gate = 1e6, 1.0
for f in [20, 1000, 50000]:
    count, period = 100 / (f * gate), 100 * f / clock
    print(f, f"count {count:g}%  period {period:g}%")`, lang: 'py', out: '20 count 5%  period 0.002%\n1000 count 0.1%  period 0.1%\n50000 count 0.002%  period 5%\n' },
    { h: 'Phase', p: ['Measure the time Δt between two zero crossings of the two waves. The phase is 360° × Δt/T. Example: 50 Hz and 3 ms give 360 × 3/20 = 54°.'] },
    { h: 'The VCO', p: ['A voltage-controlled oscillator gives a frequency that follows a voltage: f = f₀ + K_vV. A simple one charges and discharges a capacitor with a constant current I between two levels that are ΔV apart. Each way takes CΔV/I, so f = I/(2CΔV). Example: 0.1 mA, 2 nF and 1 V give 25 kHz.'] },
    { h: 'The phase-locked loop', p: ['A PLL is a control loop. A phase detector compares an input wave with the wave of a VCO. Its output passes a low-pass filter and controls the VCO. If the VCO is too slow, the phase difference grows, the voltage rises, and the VCO becomes faster.', 'In the end the phase difference is constant. Then both frequencies are exactly equal. The small constant phase difference remains, because it holds the control voltage.', 'The program uses f₀ = 100 kHz, K_v = 20 kHz/V and an input of 130 kHz. The control voltage must become 1.5 V.'], pic: r`   input -->[ phase    ]-->[ low- ]--+--> voltage
            [ detector ]   [ pass ]  |
                 ^                   v
                 +-----[ : N ]<---[ VCO ]--> out`, code: r`from math import pi
e, dt = 0.0, 1e-5              # phase difference, time in ms
for _ in range(20000):         # detector gives 1 V per radian
    f = 100 + 20 * e           # kHz
    e += 2 * pi * (130 - f) * dt
print(round(f, 3), "kHz", round(e, 3), "V")`, lang: 'py', out: '130.0 kHz 1.5 V\n' },
    { h: 'Uses of the PLL', p: ['Put a divider by N between VCO and detector. Then f_out/N = f_ref, so f_out = Nf_ref. From one quartz a radio makes many exact frequencies. Example: 25 kHz and N = 4000 give 100 MHz.', 'If the input is an FM signal, the control voltage is the message. An inverter finds the angle of the grid with a PLL.', 'Lock range: how far a locked PLL can follow. Capture range: where it can lock for the first time. It is never larger than the lock range.'] },
  ],
  words: [['gate time', 'how long the counter counts'], ['±1 count', 'the error because gate and wave are not in step'], ['VCO', 'an oscillator controlled by a voltage'], ['PLL', 'a loop that makes a VCO follow an input'], ['lock range', 'how far a locked PLL can follow'], ['capture range', 'where a PLL can begin to lock'], ['synthesiser', 'makes many frequencies from one quartz']],
  ask: [['A gate of 0.1 s counts 750 waves. What are f and the ±1 error?', '7500 Hz ± 10 Hz.'], ['Should 5 Hz be counted or its period measured?', 'Its period.'], ['f_ref = 10 kHz and N = 150. What is f_out?', '1.5 MHz.']],
},
oscilloscope: {
  parts: [
    { h: 'A picture of a voltage', p: ['A voltmeter gives one number. An oscilloscope draws the voltage over the time, so that the shape can be seen. Upwards is the voltage, and to the right is the time. The screen is divided into squares, called divisions.'] },
    { h: 'Reading the screen', p: ['Voltage = height in divisions × volts per division. Period = width in divisions × time per division. Example: a sine is 5 divisions high from top to bottom at 0.5 V/div, and one period is 4 divisions at 20 µs/div. That is 2.5 V from peak to peak, a peak of 1.25 V, a period of 80 µs and 12.5 kHz.', 'The trigger starts each picture at the same point of the wave, for example where it rises through 0 V. Without it the picture would run over the screen.'] },
    { h: 'Two signals against each other', p: ['In X-Y mode one signal moves the point to the side and the other one up. Two sines of the same frequency draw a line, an ellipse or a circle. For the phase: sin φ = (height where the figure crosses the middle)/(largest height).', 'If the frequencies differ, closed figures appear, the Lissajous figures. f_y/f_x = (points that touch the top line)/(points that touch the side line).'], pic: r`     0°          45°          90°

          /       ___          ___
        /       /    /       /     \
      /        /    /       |       |
    /         /___/          \ ___ /` },
    { h: 'How fast is the oscilloscope?', p: ['Its amplifier behaves like an RC low-pass. A sudden step appears as 1 - e^(-t/τ). It reaches 10% at 0.105τ and 90% at 2.303τ. So the rise time is 2.2τ. The bandwidth is 1/(2πτ). The product is 2.2/2π = 0.35.', 'So t_r = 0.35/BW. 100 MHz means 3.5 ns. The rise times of signal and oscilloscope add as squares: shown² = signal² + own². Example: shown 5 ns, own 3 ns, so the signal has 4 ns.'] },
    { h: 'Digital oscilloscopes', p: ['They take samples and store them. Sampling theorem: at least two samples per period of the highest frequency, and in practice 5 to 10 times the bandwidth. If the rate is too low, a wrong slow wave appears. This is aliasing. The program samples a wave of 1.001 MHz with 1 MHz. The samples look like 1 kHz.', 'Memory = sampling rate × time on the screen.'], code: r`from math import sin, pi
fast = [sin(2 * pi * 1.001e6 * k / 1e6) for k in range(0, 1000, 125)]
slow = [sin(2 * pi * 1e3 * k / 1e6) for k in range(0, 1000, 125)]
print([round(v, 2) + 0 for v in fast])
print(max(abs(a - b) for a, b in zip(fast, slow)) < 1e-6)`, lang: 'py', out: '[0.0, 0.71, 1.0, 0.71, 0.0, -0.71, -1.0, -0.71]\nTrue\n' },
    { h: 'The old tube', p: ['In a cathode ray tube electrons are accelerated by V_a and then fly between two plates with the voltage V_d. The plates have the length l and the distance d, and the screen is the distance L away. The deflection is D = LlV_d/(2dV_a). A larger V_a makes the electrons faster, so they are bent less.', 'Example: L = 20 cm, l = 3 cm, d = 0.5 cm, V_d = 50 V and V_a = 1500 V give D = 2 cm.'] },
    { h: 'The spectrum analyser', p: ['It shows the size of each frequency in a signal. One kind moves a narrow filter slowly over the range. The narrower the filter, the finer the picture and the longer it takes. The other kind calculates the FFT of many samples. Its frequency step is sampling rate/number of points. Example: 10 kS/s and 2000 points give 5 Hz.'] },
  ],
  words: [['division', 'one square of the screen'], ['trigger', 'starts the picture always at the same point'], ['Lissajous figure', 'the picture of two sines in X-Y mode'], ['rise time', 'from 10% to 90% of a step'], ['bandwidth', 'the frequency with -3 dB'], ['aliasing', 'a wrong slow wave because of too few samples'], ['spectrum analyser', 'shows size against frequency']],
  ask: [['A period is 5 divisions at 2 ms/div. What is the frequency?', '100 Hz.'], ['An oscilloscope has 35 MHz. What is its rise time?', '10 ns.'], ['Two equal sines give a circle. What is their phase difference?', '90°.']],
},
};
