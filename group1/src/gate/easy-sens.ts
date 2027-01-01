import type { Easy } from './easy';
const r = String.raw;
export const EASY_SENS: Record<string, Easy> = {
passivesensors: {
  parts: [
    { h: 'Turning a length into an electrical value', p: ['A computer understands only voltages. A sensor must therefore turn a movement, a force or a temperature into an electrical change. The simplest sensors change one of three values: a resistance, a capacitance or an inductance. They make no voltage by themselves, so they are called passive and need a supply.'] },
    { h: 'The strain gauge', p: ['Strain is the relative change of length, ε = Δl/l. In steel it is usually below 0.1%. A thin wire or foil is glued to the metal and is stretched with it.', 'R = ρl/A. When it is stretched, l grows by ε. The wire also becomes thinner: A shrinks by 2νε, where ν is Poisson’s ratio, about 0.3. So ΔR/R = ε(1 + 2ν) + Δρ/ρ. The gauge factor is GF = (ΔR/R)/ε. It is about 2 for metals and about 100 for silicon, where mainly ρ changes.'] },
    { h: 'From force to volts', p: ['Example: an aluminium bar with E = 70 GPa and the area 2 cm² is pulled with 7 kN. The stress is 7000/0.0002 = 35 MPa, and the strain 35/70,000 = 0.0005. With GF = 2, ΔR/R = 0.001. A gauge of 350 Ω changes by 0.35 Ω.', 'In a bridge with one active arm on 5 V the output is 5 × 0.001/4 = 1.25 mV.', 'The temperature also changes R. A second gauge on the same metal, but without load, stands in the neighbouring arm. Both change equally, so the effect cancels. On a bending beam two gauges are stretched and two are pressed. Then all four arms work, and the output is four times as large.'], pic: r`   force down
        |
        v   gauges 1, 2 on top: stretched
   ===========####======|
                        |  wall
   ===========####======|
            gauges 3, 4 below: pressed` },
    { h: 'The potentiometer', p: ['A contact slides on a resistor and divides the voltage in the ratio x of the way. This is simple, but a load R_L takes current and bends the line. The program shows the error in per cent of the full value for a load of 10 times the potentiometer. It is largest near x = 2/3.'], code: r`def out(x, k=0.1):          # k = R_P / R_L
    return x / (1 + k * x * (1 - x))
for x in [0.25, 0.5, 0.667, 0.75, 1]:
    print(x, round(100 * (x - out(x)), 2), "%")`, lang: 'py', out: '0.25 0.46 %\n0.5 1.22 %\n0.667 1.45 %\n0.75 1.38 %\n1 0.0 %\n' },
    { h: 'Capacitive sensors', p: ['C = εA/d. If the area changes, C changes evenly with it. If the distance changes, C goes with 1/d, which is not linear.', 'The solution is a middle plate between two fixed ones. If it moves by x, C₁ = εA/(d - x) and C₂ = εA/(d + x). Then (C₁ - C₂)/(C₁ + C₂) = x/d, exactly linear. Example: d = 1 mm and x = 0.2 mm give 0.2. The values are only some pF, so short cables and shields are important.'] },
    { h: 'The LVDT', p: ['The linear variable differential transformer has one primary coil and two secondary coils. A movable iron core leads the flux. The two secondary coils are connected against each other. With the core in the middle both voltages are equal, and the output is 0. If the core moves, one voltage grows and the other falls. The output grows linearly.', 'On the other side the phase is turned by 180°. So a phase-sensitive detector shows the direction. It needs AC and has no friction. Example: 25 mV/mm and 0.1 V mean 4 mm.'] },
    { h: 'Others of the family', p: ['A resolver measures an angle with coils whose coupling depends on the rotation. An eddy current sensor measures the distance to any metal without contact. In a humidity sensor the layer between two plates takes up water, and C grows.'] },
  ],
  words: [['strain ε', 'Δl/l'], ['gauge factor', '(ΔR/R)/ε'], ['dummy gauge', 'a gauge without load that cancels the temperature'], ['loading error', 'the error because the load takes current'], ['differential capacitor', 'a middle plate between two fixed ones'], ['LVDT', 'a transformer with a movable core']],
  ask: [['GF = 2 and the strain is 0.0003. What is ΔR/R?', '0.0006.'], ['An LVDT shows 0 V. Where is the core?', 'In the middle.'], ['Two of four bridge arms work, in opposite directions, on 10 V with ΔR/R = 0.002. What is the output?', '10 × 0.002/2 = 10 mV.']],
},
activesensors: {
  parts: [
    { h: 'Sensors that make a voltage', p: ['Some materials deliver a voltage by themselves when something acts on them. Three effects are used very often: the piezoelectric effect for forces, the Hall effect for magnetic fields, and induction for speed.'] },
    { h: 'Piezoelectric: force makes charge', p: ['In some crystals, such as quartz, a force moves the positive and negative charges against each other. Charge appears on the surfaces: Q = dF, with d in pC/N. The crystal is also a capacitor, so V = Q/C.', 'Example: a ceramic with d = 250 pC/N and a force of 20 N gives 5000 pC = 5 nC.', 'The effect also works backwards: a voltage changes the length. Ultrasonic transmitters use this.'] },
    { h: 'Why it forgets a steady force', p: ['The charge flows away through the resistance of the crystal and the amplifier, like in every RC circuit, with e^(-t/RC). So a steady weight is shown only for a short time. The sensor is a high-pass with the limit 1/(2πRC). It is excellent for shocks, vibrations and pressure in engines.'], pic: r`   force   ______________
          |              |
   -------+              +--------

   output |\
          |  ' - . _
   -------+          ' --+   _ . - ----
                         | /` },
    { h: 'The charge amplifier', p: ['With a normal amplifier V = Q/(C_crystal + C_cable). A longer cable then changes the reading. Example: 5 nC on 400 pF + 100 pF give 10 V, but with a cable of 600 pF only 5 V.', 'The charge amplifier is an op-amp with the capacitor C_f in the feedback. Its minus input stays at 0 V. So no voltage lies on crystal and cable, and they keep no charge. All of Q goes to C_f: V_o = -Q/C_f. The cable does not matter. With C_f = 2 nF the output is 2.5 V in size.', 'A large resistor R_f parallel to C_f is needed. With 500 MΩ, τ = 1 s. The program shows what is left of a steady force.'], code: r`from math import exp
Q, Cf, Rf = 5e-9, 2e-9, 500e6
for t in [0, 0.1, 1, 5]:
    print(t, "s", round(Q / Cf * exp(-t / (Rf * Cf)), 3), "V")`, lang: 'py', out: '0 s 2.5 V\n0.1 s 2.262 V\n1 s 0.92 V\n5 s 0.017 V\n' },
    { h: 'The Hall effect', p: ['A current I flows through a thin plate, and a magnetic field B passes across it. The moving charges are pushed to one side, until the electric field there balances the magnetic force. So a voltage appears across the plate: V_H = IB/(nqt). n is the number of carriers per volume, and t is the thickness along B.', 'Few carriers and a thin plate give a large voltage, so semiconductors are used. Example: I = 5 mA, B = 0.1 T, n = 5 × 10²¹ per m³, t = 0.2 mm give 3.1 mV. It also works for constant fields.'] },
    { h: 'Induction: speed', p: ['A coil in a magnetic field gives V = Blv or N dΦ/dt. So it shows a speed, and at rest it gives nothing. A tachogenerator is a small generator whose voltage is proportional to the number of turns per minute.'] },
    { h: 'Amplifying small differences', p: ['Hall sensors and bridges give a few millivolts on top of a large common voltage. The instrumentation amplifier takes only the difference. It has three op-amps and a very high resistance at both inputs. Its gain is (1 + 2R₁/R_G)(R₃/R₂). Example: R₁ = 25 kΩ, R_G = 500 Ω and R₃ = R₂ give 101. One resistor, R_G, sets the gain.'] },
  ],
  words: [['d', 'charge per newton of a piezo crystal'], ['charge amplifier', 'an op-amp with a capacitor, V = -Q/C_f'], ['Hall voltage', 'appears across a current in a magnetic field'], ['carrier', 'a moving charge in a material'], ['tachogenerator', 'a small generator that shows the speed'], ['instrumentation amplifier', 'amplifies only the difference of two voltages']],
  ask: [['d = 2 pC/N and F = 100 N. What is the charge?', '200 pC.'], ['Can a piezo sensor weigh a parked car for an hour?', 'No, the charge flows away.'], ['The plate of a Hall sensor is made half as thick. What happens to V_H?', 'It doubles.']],
},
motionsense: {
  parts: [
    { h: 'Three quantities of a motion', p: ['Displacement x, velocity v = dx/dt and acceleration a = dv/dt describe the same motion. If one is measured, the others follow by differentiating or integrating. For a vibration x = X sin ωt the peaks are ωX and ω²X.', 'So at high frequencies the acceleration is large and easy to measure. At low frequencies the displacement is better.'] },
    { h: 'A mass on a spring', p: ['How can a phone in a closed case feel a motion? It contains a small mass on a spring. If the case is accelerated, the spring must pull the mass along, and for this it must be stretched: kx = ma. So x = a/ω_n², with the natural frequency ω_n = √(k/m).', 'Example: 5 g and 500 N/m give ω_n = 316 rad/s. At 20 m/s² the mass moves by 0.2 mm.', 'At rest the earth pulls on the mass. So the sensor also shows which way is down.'], pic: r`   +-------------------------+
   |                         |
   |--/\/\/\--[ mass ]       |   case
   |  spring    --> x        |
   +-------------------------+
      <==== vibration ====>` },
    { h: 'Slow or fast vibration', p: ['Much slower than ω_n: the mass follows the case, and x shows the acceleration. This is an accelerometer. Much faster than ω_n: the mass cannot follow and stands still in space. Then x is the displacement of the case. This is used in instruments for earthquakes, with a heavy mass on a soft spring.', 'The program uses the damping 0.7. The first number is x compared with a/ω_n², the second one x compared with the displacement. 1 means correct.'], code: r`from math import sqrt
def sensor(r, z=0.7):           # r = w / w_n
    k = 1 / sqrt((1 - r*r)**2 + (2*z*r)**2)
    return round(k, 3), round(r * r * k, 3)
for r in [0.1, 0.3, 1, 3, 10]:
    print(r, *sensor(r))`, lang: 'py', out: '0.1 1.0 0.01\n0.3 0.998 0.09\n1 0.714 0.714\n3 0.111 0.996\n10 0.01 1.0\n' },
    { h: 'The price of speed', p: ['A stiff spring gives a high ω_n, so the sensor works up to high frequencies. But x = a/ω_n² then becomes very small. Twice the ω_n means a quarter of the signal. So fast sensors need piezo crystals or fine capacitors to notice the tiny movement.'] },
    { h: 'Force and torque', p: ['A load cell is a piece of metal with strain gauges. Its data sheet gives mV per volt of supply at full load. Example: 2 mV/V on 10 V is 20 mV at full load.', 'A twisted shaft has the shear stress 16T/(πd³) at its surface. The largest stretch lies at 45° to the axis. So the gauges are glued at ±45°. Example: 200 N m and d = 30 mm give 37.7 MPa. The signal leaves the turning shaft through slip rings or by radio.'] },
    { h: 'Turning speed', p: ['A wheel with z teeth passes a magnetic or optical sensor. It gives f = Nz/60 pulses per second for N turns per minute. Example: 40 teeth and 1000 Hz mean 1500 turns per minute.', 'A stroboscope flashes. If the wheel turns exactly once between two flashes, it seems to stand still. But this also happens with 2, 3 or more turns between flashes. So the highest flash rate that shows a single still picture is the true speed.'] },
    { h: 'Turning in space', p: ['A gyroscope measures how fast something turns. In phones a tiny mass vibrates. If the phone turns, the Coriolis force 2mvΩ pushes the mass to the side, and capacitors measure this. Accelerometer and gyroscope together tell drones and cars their position for a short time.'] },
  ],
  words: [['accelerometer', 'a mass on a spring that shows acceleration'], ['natural frequency ω_n', '√(k/m)'], ['seismic mass', 'the mass inside the sensor'], ['load cell', 'metal with strain gauges that shows a force'], ['stroboscope', 'a flashing lamp to find a speed'], ['gyroscope', 'shows the speed of turning']],
  ask: [['X = 0.2 mm at ω = 100 rad/s. What is the peak acceleration?', '10⁴ × 0.0002 = 2 m/s².'], ['Should an accelerometer be used above or below its natural frequency?', 'Well below it.'], ['A wheel with 30 teeth gives 600 Hz. How fast does it turn?', '20 turns per second, 1200 per minute.']],
},
pressuremeas: {
  parts: [
    { h: 'What is pressure compared with?', p: ['Pressure is force per area, in pascal: 1 Pa = 1 N/m². The air around us presses with about 101 kPa. Most gauges show only the difference from the air. This is gauge pressure. Absolute pressure = gauge pressure + air pressure. Formulas for gases need the absolute value.', 'So a flat tyre shows 0, but the absolute pressure in it is 101 kPa.'] },
    { h: 'A column of liquid', p: ['A column with the area A and the height h has the weight ρghA. It rests on the area A. So the pressure at its bottom is larger by ρgh. The shape of the tube does not matter.', 'In a U-tube both levels differ by h, and Δp = ρgh. Example: water, 15 cm: 1000 × 9.81 × 0.15 = 1472 Pa. Mercury is 13.6 times heavier, and 76 cm of it balance the air.', 'For very small pressures the tube is inclined. The length along the tube is h/sin θ. With 20° a height of 5 mm becomes 14.6 mm.'], pic: r`    p1          p2
     |           |
    | |         | |
    | |         |~|  ---      p1 - p2 = rho g h
    |~|         |~|   |  h
    |~|-  -  -  |~|  ---
    |~|_________|~|
    |~~~~~~~~~~~~~|` },
    { h: 'Walking through two liquids', p: ['Begin at one end. Going down adds ρgh, and going up subtracts it. Equal heights in the same connected liquid have the same pressure.', 'Example: water in a pipe stands 0.5 m above the mercury surface in a U-tube. The mercury on the open side is 0.2 m higher. Start at the open side: down 0.2 m of mercury, then up 0.5 m of water.'], code: r`g, p = 9.81, 0                  # start: open to the air
p += 13600 * g * 0.2            # down through mercury
p -= 1000 * g * 0.5             # up through water
print(round(p), "Pa gauge,", round(p + 101325), "Pa absolute")`, lang: 'py', out: '21778 Pa gauge, 123103 Pa absolute\n' },
    { h: 'Elastic elements', p: ['Most gauges in industry bend metal. A Bourdon tube is a flat curved tube that straightens under pressure and moves a pointer. Bellows are like a small accordion. A diaphragm is a thin disc.', 'With strain gauges or as a plate of a capacitor, a diaphragm gives an electrical signal. In small sensors it is made of silicon, with resistors inside that change with the stress.'] },
    { h: 'The standard', p: ['Gauges are tested with a dead weight tester: known weights rest on a piston of known area. p = mg/A. Example: 5 kg on 1 cm² give 49.05/0.0001 = 490.5 kPa. It uses only mass and length, so it is very exact.'] },
    { h: 'Almost nothing: vacuum', p: ['A very small pressure cannot bend anything. The McLeod gauge presses a large volume V of the gas into a thin tube and then measures it with a mercury column: p = Ah²/V. It is a standard but does not work for vapours that become liquid.', 'The Pirani gauge uses heat: a hot wire cools less if there are fewer molecules. For still lower pressures the ionisation gauge shoots electrons at the gas and counts the ions.'] },
    { h: 'Very high pressure and mounting', p: ['Above about 700 MPa a wire of manganin is used. Its resistance grows slightly and linearly with the pressure.', 'If the sensor stands lower than the pipe, the liquid in the connecting tube adds ρgh, and this must be subtracted. Steam needs a bent tube with water, a siphon, in front of the gauge, so that the heat does not reach it.'] },
  ],
  words: [['gauge pressure', 'above the pressure of the air'], ['absolute pressure', 'above empty space'], ['manometer', 'measures with a column of liquid'], ['Bourdon tube', 'a curved tube that straightens under pressure'], ['dead weight tester', 'weights on a piston, a standard'], ['McLeod, Pirani', 'gauges for vacuum'], ['diaphragm', 'a thin disc that bends']],
  ask: [['A gauge shows 300 kPa. What is the absolute pressure?', 'About 401 kPa.'], ['Which pressure has 1 m of water?', '9.81 kPa.'], ['Which gauge is used for a very high vacuum?', 'The ionisation gauge.']],
},
flowmeas: {
  parts: [
    { h: 'How much passes per second?', p: ['The volume flow is Q = Av: the area of the pipe times the mean speed. The mass flow is ρQ. Water does not become thinner in a narrow place, so the same volume must pass everywhere: A₁v₁ = A₂v₂. In a narrow place it must flow faster.'] },
    { h: 'A narrow place makes a pressure difference', p: ['To become faster, the water must be pushed. So the pressure before the narrow place is higher than inside. Bernoulli says: p + ½ρv² is constant, without friction and height. With v₁ = v₂β², where β = d/D is the ratio of the diameters: Δp = ½ρv₂²(1 - β⁴).', 'Solve for the flow: Q = C_dA₂√(2Δp/(ρ(1 - β⁴))). C_d corrects for friction and for the shape of the jet.'], pic: r`   ________________          _________
                   \________/
   --> slow   p1     fast p2     -->
                    ________
   ________________/        \_________
           |            |
           +---- Δp ----+      p1 > p2` },
    { h: 'The root law', p: ['Q goes with √Δp. Twice the flow needs four times the pressure difference. At 10% of the flow only 1% of Δp is left. So these meters are poor for small flows.', 'Example: water, D = 10 cm, d = 5 cm, C_d = 0.6 and Δp = 20 kPa. The program finds 7.7 litres per second.'], code: r`from math import pi, sqrt
def flow(dp, D=0.10, d=0.05, Cd=0.6, rho=1000):
    beta = d / D
    v = sqrt(2 * dp / (rho * (1 - beta**4)))
    return round(1000 * Cd * pi * d * d / 4 * v, 2)
print([flow(dp) for dp in (20000, 5000, 200)])`, lang: 'py', out: '[7.7, 3.85, 0.77]\n' },
    { h: 'Three forms of the narrow place', p: ['An orifice is a plate with a hole. It is cheap, with C_d about 0.6, but much pressure is lost. A Venturi tube becomes narrow and wide smoothly. It loses little, with C_d about 0.98, but it is long and expensive. A nozzle lies between them.', 'A Pitot tube measures the speed at one point only: v = √(2Δp/ρ).'] },
    { h: 'The rotameter', p: ['A float stands in an upright tube that becomes wider towards the top. The flow lifts it until the gap round it is just large enough. Here the pressure difference stays constant, and the area changes. So the scale is almost even.'] },
    { h: 'Without anything in the pipe', p: ['Electromagnetic: a magnetic field passes across the pipe, and the water is a moving conductor. V = BDv. Example: 0.015 T, 15 cm and 2 m/s give 4.5 mV. It also works for dirty water, but not for oil, which does not conduct.', 'Ultrasonic, transit time: sound travels faster with the flow than against it. The speed follows from both times, and the speed of sound cancels. It needs a clean liquid. Doppler: bubbles or particles reflect the sound with the shift Δf = 2fv cos θ/c. Example: 2 MHz, 1.5 m/s, 60° and c = 1500 m/s give 2 kHz.'] },
    { h: 'Counting and weighing', p: ['Turbine meter: a small wheel turns with the flow, and each pulse stands for a fixed volume. Vortex meter: behind a body vortices leave in turn, with f = 0.2v/d. Coriolis meter: a vibrating tube is twisted by the mass that flows through it. It measures the mass flow directly.', 'The Reynolds number Re = ρvD/μ says if the flow is smooth (below about 2000) or turbulent (above about 4000). Water with 1 m/s in a pipe of 5 cm has 50,000.'] },
  ],
  words: [['Bernoulli', 'p + ½ρv² is constant without friction'], ['β', 'narrow diameter divided by pipe diameter'], ['orifice', 'a plate with a hole'], ['Venturi tube', 'a smooth narrow place with little loss'], ['rotameter', 'a float in a widening upright tube'], ['C_d', 'discharge coefficient'], ['Reynolds number', 'tells if a flow is smooth or turbulent']],
  ask: [['An orifice shows 1 kPa at 5 litres/s. What does it show at 15 litres/s?', '9 kPa.'], ['Why does an electromagnetic meter not work with oil?', 'Oil does not conduct electricity.'], ['Which meter measures mass directly?', 'The Coriolis meter.']],
},
tempmeas: {
  parts: [
    { h: 'Which sensor for which heat?', p: ['A fever, an oven and melted steel need different sensors. Four families are important. A metal wire, whose resistance grows slowly and evenly. A thermistor, whose resistance falls quickly. A thermocouple, which makes a small voltage. And the pyrometer, which measures heat radiation from far away.'] },
    { h: 'The RTD', p: ['In a metal the atoms vibrate more when it is hot and hinder the electrons. R = R₀(1 + αT), with T in °C. For platinum α = 0.00385. A Pt100 has 100 Ω at 0 °C. Example: at 80 °C it has 130.8 Ω.', 'One degree is only 0.385 Ω. So the connecting wires matter: 0.4 Ω of wire is an error of 1 °C. With four wires, two bring the current and two measure the voltage. The voltage wires carry no current, so their resistance does not count.', 'The measuring current heats the sensor itself, so it must be small.'] },
    { h: 'The thermistor', p: ['An NTC thermistor is a semiconductor. Heat makes more free electrons, so R falls: R = R₀ exp[β(1/T - 1/T₀)], with T in kelvin. Near room temperature it changes by about 4% per degree, ten times more than platinum. But it is not linear, and its range is small. The program lists values for 10 kΩ at 25 °C and β = 3950 K.'], code: r`from math import exp
def ntc(c, R0=10.0, b=3950):
    return round(R0 * exp(b * (1/(c + 273) - 1/298)), 2)
def pt100(c): return round(100 * (1 + 0.00385 * c), 1)
for c in [0, 25, 50, 100]:
    print(c, ntc(c), "kOhm", pt100(c), "Ohm")`, lang: 'py', out: '0 33.66 kOhm 100.0 Ohm\n25 10.0 kOhm 109.6 Ohm\n50 3.58 kOhm 119.2 Ohm\n100 0.7 kOhm 138.5 Ohm\n' },
    { h: 'The thermocouple', p: ['Two wires of different metals are joined at one end. If this end is hotter than the other, a voltage appears: E ≈ S(T_hot - T_cold). It is small: type K gives about 41 µV per degree. But it needs no supply and works up to about 1250 °C, and type S even to 1600 °C.'], pic: r`             metal A
   hot o==================o cold --- copper --+
       o------------------o cold --- copper --(V)
             metal B

   the voltage depends only on hot and cold` },
    { h: 'The cold end must be known', p: ['The voltage shows only a difference. The cold end is at room temperature, so this must be measured too. Example: type K, 7.38 mV, cold end 20 °C. 7380/41 = 180, so the hot end has 200 °C.', 'With exact tables the voltages are added, not the temperatures: E(T, 0) = E(T, T_c) + E(T_c, 0). Then T is read from the table.', 'A third metal, such as copper to the meter, does no harm if both its ends have the same temperature. Many pairs in series add their voltages and form a thermopile.'] },
    { h: 'Measuring from far away', p: ['Every body radiates heat with εσT⁴, T in kelvin. ε, the emissivity, is 1 for a perfect black body and less for others. A pyrometer measures this radiation. If it is set for ε = 1, a real body seems too cold. T_true = T_shown/ε^(1/4). Example: ε = 0.8 and 1200 K shown give 1269 K.'] },
    { h: 'Small electronic sensors and the time', p: ['The voltage of a silicon diode falls by about 2 mV per degree. Chips such as the LM35 use this and give 10 mV per °C.', 'A sensor in a protecting tube needs time. It behaves like a first-order system: after one time constant it has reached 63% of a jump. A bimetal strip, two metals glued together, bends when it is heated. It switches irons and heaters.'] },
  ],
  words: [['RTD, Pt100', 'a platinum resistor, 100 Ω at 0 °C'], ['NTC thermistor', 'its resistance falls quickly with the temperature'], ['thermocouple', 'two metals that give a voltage'], ['Seebeck coefficient S', 'voltage per degree'], ['cold junction', 'the end with the known temperature'], ['emissivity ε', 'radiation compared with a black body'], ['self-heating', 'the measuring current warms the sensor']],
  ask: [['A Pt100 shows 119.25 Ω. What is the temperature?', '19.25/0.385 = 50 °C.'], ['A thermocouple with 50 µV/°C shows 4 mV, and the cold end has 25 °C. What is the hot end?', '80 + 25 = 105 °C.'], ['Which sensor would you choose for 1500 °C?', 'A thermocouple of type S or a pyrometer.']],
},
levelchem: {
  parts: [
    { h: 'Four properties of a liquid', p: ['A dairy or a water works must know four things about the liquid in a tank. How high does it stand? How acid is it? How many ions are in it? How thick is it? Each question is answered by turning the property into a pressure, a time, a voltage or a resistance.'] },
    { h: 'How full is the tank?', p: ['Pressure: a column of height h presses on the bottom with ρgh. If the tank is closed, the gas above the liquid presses too. So measure the difference between bottom and top: h = Δp/(ρg). Example: 150 kPa at the bottom, 110 kPa in the gas, ρ = 1000 kg/m³ and g = 10 m/s² give h = 40,000/10,000 = 4 m.', 'Echo: a sound pulse goes down from the top of a tank of height H and comes back after the time t. It travels the air gap twice, so h = H - ct/2. Here c is the speed of sound, about 340 m/s. Hot vapour changes c, and then radar is the better choice.', 'Capacitance: a rod and the wall form a capacitor. Oil has a larger ε_r than air, so C = C₀[1 + (ε_r - 1)h/H]. Example: C₀ = 80 pF, ε_r = 2.5, H = 3 m, and the meter shows 120 pF. Then 1.5 × h/3 = 0.5, so h = 1 m.'], pic: r`      sensor
   +----[ ]----+  ---          ---
   |    | ^    |   |  gap ct/2  |
   |    v |    |   |            |
   |~~~~~~~~~~~|  ---           |  H
   |  liquid   |   |  h         |
   +-----------+  ---          ---` },
    { h: 'What pH means', p: ['Acids give hydrogen ions H⁺ to the water. Their concentration [H⁺] in mol per litre covers many powers of ten, so a logarithm is used: pH = -log₁₀[H⁺]. In pure water at 25 °C [H⁺] = 10⁻⁷, so the pH is 7. This is called neutral.', 'Less than 7 is acid, more than 7 is basic. One step of pH is a factor of 10. A liquid of pH 4 has 1000 times more H⁺ than one of pH 7.'] },
    { h: 'The glass electrode', p: ['A thin glass wall separates the sample from a liquid of pH 7 inside the electrode. If the amounts of H⁺ on both sides differ, a voltage appears across the glass. The law of Nernst says that it goes with the logarithm of the ratio. So the voltage is linear in pH: E = S(7 - pH), with the slope S = 0.1984 mV × T and T in kelvin.', 'At 25 °C the slope is 59.16 mV for one step of pH. In a hot liquid the same pH gives a larger voltage, so the meter must know the temperature. The program shows this for pH 4.', 'The glass has a resistance of some 100 MΩ. A usual voltmeter of 10 MΩ would show only 10/110 = 9% of the voltage. So the amplifier needs an input resistance of about 10¹² Ω.'], code: r`def volt(ph, celsius):
    slope = 0.1984 * (celsius + 273.15)   # mV per pH
    return round(slope * (7 - ph), 1)
print(volt(4, 25), "mV at 25 C")
print(volt(4, 80), "mV at 80 C")`, lang: 'py', out: '177.5 mV at 25 C\n210.2 mV at 80 C\n' },
    { h: 'Conductivity', p: ['Ions carry current through water. Two plates with the area A and the distance l measure the resistance R = l/(σA). The value K = l/A belongs to the cell and is called the cell constant. So the conductivity is σ = K/R.', 'Example: K = 1 per cm and R = 2000 Ω give σ = 0.0005 S/cm = 0.5 mS/cm.', 'The meter uses AC. With DC, gas and charge would collect at the plates, and the reading would drift. Warm water conducts better, by about 2% per °C.'] },
    { h: 'Viscosity', p: ['If one layer of a liquid moves faster than the next one, the layers rub on each other. The shear stress is τ = μ dv/dy, where dv/dy says how fast the speed changes across the layers. The constant μ is the viscosity, in Pa s. Honey has a large μ, water about 0.001 Pa s.', 'A small ball that falls slowly in the liquid soon has a constant speed: v = 2r²g(ρ_b - ρ)/(9μ), where ρ_b is the density of the ball. Example: a steel ball with r = 1 mm and ρ_b = 7800 kg/m³ falls in oil with ρ = 900 kg/m³ and μ = 1 Pa s. Then v = 2 × 10⁻⁶ × 9.81 × 6900/9 = 0.015 m/s. With twice the radius it is four times as fast.'] },
  ],
  words: [['pH', '-log₁₀ of the concentration of H⁺'], ['glass electrode', 'a thin glass wall that gives a voltage linear in pH'], ['Nernst slope', 'the voltage for one step of pH, 59.16 mV at 25 °C'], ['conductivity σ', 'how well a material carries current, in S/m'], ['cell constant K', 'distance of the plates divided by their area'], ['viscosity μ', 'shear stress divided by the change of speed across the layers']],
  ask: [['A glass electrode at 25 °C gives -118.3 mV. What is the pH?', '118.3/59.16 = 2, so the pH is 7 + 2 = 9.'], ['The echo in a 4 m tank needs 10 ms, and c = 340 m/s. What is the level?', 'The gap is 340 × 0.01/2 = 1.7 m, so the level is 2.3 m.'], ['How much more H⁺ has pH 3 than pH 5?', '100 times more.']],
},
};
