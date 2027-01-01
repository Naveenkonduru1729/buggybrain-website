import type { Easy } from './easy';
const r = String.raw;
export const EASY_POW: Record<string, Easy> = {
generation: {
  parts: [
    { h: 'Made and used at the same moment', p: ['Electricity in a grid cannot be stored in large amounts without special plants. What is used now must be made now. If you switch on a lamp, some turbine gets a little more water or steam.', 'So the operator needs different stations. Nuclear and large coal stations run all day and change slowly. They cover the base load. Water and gas stations start within minutes and cover the peaks. Sun and wind deliver when nature wants.'] },
    { h: 'Numbers for the load', p: ['Load factor = average load/peak load. A value near 1 is good, because the stations are well used. Capacity factor = energy made/(capacity × time).', 'Different users have their peaks at different times. Diversity factor = (sum of the single peaks)/(peak of all together). It is at least 1. Example: peaks of 20, 30 and 30 MW, together 64 MW at most: 80/64 = 1.25.', 'The program uses a day with 6 hours at 40 MW, 12 hours at 70 MW and 6 hours at 100 MW.'], code: r`day = [(6, 40), (12, 70), (6, 100)]     # hours, MW
energy = sum(h * p for h, p in day)
average, peak = energy / 24, max(p for h, p in day)
print(energy, "MWh", average, "MW", average / peak)
print("capacity factor with 120 MW:", round(average / 120, 3))`, lang: 'py', out: '1680 MWh 70.0 MW 0.7\ncapacity factor with 120 MW: 0.583\n' },
    { h: 'Water and wind', p: ['Water: 1 m³ weighs 9.81 kN. If Q m³ fall through the height H each second, the power is ρgQH, and the turbine uses the part η. Example: 20 m³/s, 60 m and η = 0.9 give 0.9 × 9.81 × 20 × 60 = 10,595 kW.', 'Wind: the mass of air that passes the area A each second is ρAv, and each kg has the energy ½v². So P = ½ρAv³C_p. The wind speed counts with its third power. C_p is the share that is caught. It can never exceed 0.593, because the air must move on behind the rotor. Example: radius 40 m, 10 m/s, ρ = 1.2 and C_p = 0.4 give 1.21 MW.'] },
    { h: 'Why high voltage?', p: ['A line must carry the power P. I = P/(√3 V cos φ), and the three wires lose 3I²R. So the loss is P²R/(V cos φ)². With twice the voltage it is only a quarter. Or the wires can be thinner for the same loss: the copper needed goes with 1/V².', 'AC became standard because transformers can change its voltage easily.'] },
    { h: 'When DC is better', p: ['On an AC line the reactance limits the power, and the capacitance needs a charging current. In long sea cables this current alone fills the cable. DC has none of these effects, needs fewer wires, and can join grids with different frequencies.', 'But the converters at both ends are expensive, take reactive power from the AC side, and make harmonics. So DC pays only for long distances.'], pic: r`   cost
     |                       . AC
     |                  . .___---- DC
     |          ___.--.'
     |   ___---. '
     |---  . '
     | . '
     +----------------+-------------- length
                 about 500 to 800 km
              (sea cable: about 50 km)` },
    { h: 'Kinds of DC lines', p: ['Monopolar: one wire, with the way back through the earth, the sea or a second cable. Bipolar: one wire at +V and one at -V. If one fails, the other half still works. Homopolar: two or more wires with the same sign. Back-to-back: both converters stand in the same building, only to join two grids.'] },
    { h: 'Turbines for water', p: ['The height of the fall decides. Pelton: a jet hits cups, for high falls. Francis: for middle falls. Kaplan: like a propeller of a ship, for low falls with much water.'] },
  ],
  words: [['base load, peak load', 'what is needed all day, and only for short times'], ['load factor', 'average load divided by peak load'], ['diversity factor', 'sum of the single peaks divided by the common peak'], ['capacity factor', 'energy made divided by the largest possible energy'], ['C_p', 'the share of the wind power that is caught'], ['bipolar', 'a DC line with one plus and one minus wire']],
  ask: [['The peak is 50 MW, and the load factor 0.6. What energy is used in a day?', '30 × 24 = 720 MWh.'], ['The wind speed doubles. What happens to the power?', 'It becomes 8 times as large.'], ['The same power goes at 220 kV and not at 110 kV. What happens to the loss?', 'It falls to a quarter.']],
},
lineparams: {
  parts: [
    { h: 'What is hidden in a wire', p: ['An overhead line looks like three simple wires. But it has four electrical properties. The metal has a resistance R. The current makes a magnetic field, so there is an inductance L. Charges on the wires make an electric field, so there is a capacitance C. And at very high voltage the air itself begins to conduct. All values are given per metre or per km.'] },
    { h: 'Inductance', p: ['Outside a wire B = μ₀I/(2πx). The flux between the wire and the next phase is found by integrating from r to D, which gives ln(D/r). There is also a little flux inside the wire. It is included if r is replaced by r′ = e^(-1/4)r = 0.7788r.', 'So for one phase L = 2 × 10⁻⁷ ln(GMD/GMR) H/m. GMD is the geometric mean of the three distances, (d₁₂d₂₃d₃₁)^(1/3). GMR is r′ for a single round wire.', 'Example: three wires in one plane with 5 m between neighbours. GMD = (5 × 5 × 10)^(1/3) = 6.30 m. With r = 1.5 cm, r′ = 1.168 cm, and L = 0.2 ln(630/1.168) = 1.26 mH/km.'] },
    { h: 'Capacitance', p: ['The charge sits only on the surface of the wire. So here the true radius r is used: C = 2πε₀/ln(GMD/r) to neutral. In the example this is 9.2 nF/km.', 'More distance makes L larger and C smaller. Thicker wires do the opposite. The product LC stays near 1/c², so waves on the line run almost with the speed of light. The program checks it.'], code: r`from math import log, pi, sqrt
GMD, rad = (5 * 5 * 10) ** (1/3), 0.015
L = 2e-7 * log(GMD / (0.7788 * rad))
C = 2 * pi * 8.854e-12 / log(GMD / rad)
print(round(L * 1e6, 3), "mH/km", round(C * 1e12, 2), "nF/km")
print(f"{1 / sqrt(L * C):.3g} m/s")`, lang: 'py', out: '1.258 mH/km 9.21 nF/km\n2.94e+08 m/s\n' },
    { h: 'Transposition', p: ['In the example the middle wire has nearer neighbours than the outer ones. So its inductance differs, and the voltages become unequal. Therefore the three phases exchange their places twice, each after a third of the way. This is called transposition. Then all phases have the same mean value, and the formula with GMD is correct.'], pic: r`   place 1:  a a a a \ / c c c c \ / b b b b
   place 2:  b b b b  X  a a a a  X  c c c c
   place 3:  c c c c / \ b b b b / \ a a a a` },
    { h: 'Bundled conductors', p: ['Large lines have 2, 3 or 4 wires for each phase, about 40 cm apart. The phase then acts like one very thick wire. For two wires GMR_b = √(r′d). In the example with d = 40 cm: √(1.168 × 40) = 6.84 cm, and L falls from 1.26 to 0.90 mH/km. So the line can carry more power.'] },
    { h: 'Corona', p: ['Air breaks down at a field of about 30 kV/cm, which is 21.1 kV/cm as RMS value. The field is strongest at the surface of the wire. If it is too high there, the air glows, hisses and takes power. This is corona.', 'It starts at V = 21.1 m δ r ln(d/r) kV per phase, with r and d in cm. δ is the relative density of the air, and m is 1 for a smooth wire. Example: r = 1.5, d = 630, δ = m = 1 give 191 kV per phase, 331 kV between lines. Rain and rough wires lower it. Thicker or bundled wires help.'] },
    { h: 'Skin effect', p: ['Alternating current is pushed to the surface of a thick wire, because the inner parts are surrounded by more flux. So the resistance for AC is larger than for DC. The effect grows with the frequency and with the thickness.'] },
  ],
  words: [['GMD', 'the geometric mean of the distances between phases'], ['GMR, r′', '0.7788r, the radius that counts for L'], ['transposition', 'the phases exchange their places'], ['bundle', 'several wires for one phase'], ['corona', 'the air at the wire begins to conduct'], ['skin effect', 'AC flows near the surface']],
  ask: [['The distances are 3, 3 and 6 m. What is the GMD?', '54^(1/3) = 3.78 m.'], ['Which radius is used for C, r or r′?', 'r, because the charge sits on the surface.'], ['What does a bundle do to L and C?', 'L becomes smaller and C larger.']],
},
lineperf: {
  parts: [
    { h: 'What arrives at the end?', p: ['A line has series impedance Z = R + jX and shunt admittance Y = jB, from its capacitance. We know what the load at the receiving end needs, V_R and I_R. We look for V_S and I_S at the sending end. How exactly we must calculate depends on the length.'] },
    { h: 'Four numbers describe the line', p: ['V_S = AV_R + BI_R and I_S = CV_R + DI_R. The line is a two-port network. It is symmetrical, so A = D, and always AD - BC = 1. This helps to find a missing number and to check a result.', 'Short line, below about 80 km: the capacitance is left out. A = D = 1, B = Z, C = 0.'] },
    { h: 'Medium lines', p: ['Up to about 250 km the capacitance is put into lumps. In the nominal π circuit half of Y stands at each end. Without load the current V_RY/2 flows through Z. So V_S = V_R(1 + YZ/2), and this is A. B = Z, and C = Y(1 + YZ/4).', 'Example: Z = j120 Ω, Y = j0.001 S. YZ = -0.12, because j × j = -1. A = 0.94, B = j120, C = j0.00097. Check: 0.94² - (j120)(j0.00097) = 0.8836 + 0.1164 = 1.'], pic: r`   o----+------[  Z  ]------+----o
        |                   |
      [Y/2]               [Y/2]
        |                   |
   o----+-------------------+----o
   sending               receiving` },
    { h: 'The voltage can rise', p: ['Without load V_R = V_S/|A|. A is below 1, so the far end has a higher voltage than the start: in the example 220/0.94 = 234 kV. This is the Ferranti effect. The charging current of the capacitance flows through the inductance and raises the voltage. Shunt reactors at the end take this current.', 'Regulation = (V_S/|A| - V_R)/V_R: no-load voltage minus full-load voltage, divided by the full-load voltage.'] },
    { h: 'Long lines', p: ['On long lines every metre has its L and C. The result contains waves: A = cosh γl, B = Z_c sinh γl, C = sinh γl/Z_c. γ = √(zy), and Z_c = √(z/y) is the characteristic impedance, with z and y per metre. Without losses Z_c = √(L/C) and A = cos βl.', 'The program compares the π circuit with the exact value for X = 120 Ω and B = 0.001 S.'], code: r`from cmath import cosh, sinh, sqrt
Z, Y = 120j, 0.001j
g, Zc = sqrt(Z * Y), sqrt(Z / Y)
print("pi:   ", round(abs(1 + Z*Y/2), 4), round(abs(Z), 1))
print("exact:", round(abs(cosh(g)), 4), round(abs(Zc*sinh(g)), 1))`, lang: 'py', out: 'pi:    0.94 120.0\nexact: 0.9406 117.6\n' },
    { h: 'The natural load', p: ['If a line without losses ends in Z_c, no wave comes back, and the voltage is equal everywhere. The power is then V²/Z_c, the surge impedance load, SIL. Example: 400 kV and 250 Ω give 640 MW.', 'At this load the inductance takes exactly the reactive power that the capacitance gives. Above it the line needs reactive power, and the voltage falls. Below it the line has too much, and the voltage rises.'] },
    { h: 'Power and waves', p: ['For a short line without losses P = V_SV_R sin δ/X. The largest power comes at δ = 90°.', 'A sudden voltage, for example from lightning, runs along the line as a wave. Where the impedance changes from Z₁ to Z₂, the part (Z₂ - Z₁)/(Z₂ + Z₁) comes back and the part 2Z₂/(Z₁ + Z₂) goes on. From a line with 360 Ω into a cable with 40 Ω only 20% goes on. At an open end the voltage doubles.'] },
  ],
  words: [['A, B, C, D', 'four constants that describe the line'], ['nominal π', 'half of the capacitance at each end'], ['Ferranti effect', 'without load the far end has a higher voltage'], ['regulation', 'the change of the voltage from full load to no load'], ['characteristic impedance Z_c', '√(L/C) for a line without losses'], ['SIL', 'V²/Z_c, the natural load']],
  ask: [['A = D = 1 for a line. What is C, if B is not 0?', 'AD - BC = 1, so C = 0: a short line.'], ['V_S = 190 kV and |A| = 0.95. What is V_R without load?', '200 kV.'], ['A line carries less than its SIL. Is the voltage at its end rather too high or too low?', 'Too high.']],
},
insulators: {
  parts: [
    { h: 'Keeping the voltage away', p: ['The wires of a line are usually bare. Something must hold them on the tower without letting a current pass. Insulators of glass or porcelain do this. For low voltages one piece on a pin is enough. For high voltages many discs hang in a chain. Under the ground a cable needs insulation round the whole conductor.'] },
    { h: 'The discs do not share equally', p: ['Each disc is a small capacitor C. If there were nothing else, n equal capacitors in series would share the voltage equally. But each metal joint also has a small capacitance mC to the tower, and through it a little current leaks away. So the discs near the wire carry more current and more voltage.', 'Let V₁ be the voltage of the disc at the tower. At the first joint: the current in disc 2 is the current of disc 1 plus the leak mV₁. So V₂ = V₁(1 + m). At the second joint the voltage to the tower is V₁ + V₂, so V₃ = V₂ + m(V₁ + V₂) = V₁(1 + 3m + m²).'], pic: r`   tower ======+
      |        [C]  V1    small
      |--(mC)---+
      |        [C]  V2
      |--(mC)---+
      |        [C]  V3    largest
      |         |
              wire` },
    { h: 'String efficiency', p: ['Efficiency = (whole voltage)/(n × voltage of the disc at the wire). Example: 3 discs, m = 0.15. The voltages are in the ratio 1 : 1.15 : 1.4725, the sum is 3.6225. So the efficiency is 3.6225/(3 × 1.4725) = 82%.', 'A 33 kV line has 19.05 kV per phase, and this is what the string holds. The lowest disc gets 19.05 × 1.4725/3.6225 = 7.74 kV, and not 6.35 kV.', 'Longer arms of the tower make m smaller. A metal ring at the wire, the guard ring, also makes the voltages more equal.'] },
    { h: 'The field in a cable', p: ['A cable has a core with the radius r, insulation, and a metal sheath with the radius R. By Gauss the field falls with 1/x: E = V/(x ln(R/r)). It is largest at the core: E_max = V/(r ln(R/r)).', 'Example: r = 1 cm, R = 2.5 cm, 20 kV. E_max = 20/ln 2.5 = 21.8 kV/cm, and at the sheath it is 2.5 times smaller, 8.7 kV/cm.'] },
    { h: 'The best core', p: ['R is given. A very thin core has a strong field, as at a needle. A very thick core leaves little insulation. Between them is a best size. r ln(R/r) has its maximum where the derivative ln(R/r) - 1 is 0, so R/r = e. The program confirms it for R = 2.5 cm: r = 0.92.'], code: r`from math import log, e
def Emax(r, V=20, R=2.5): return V / (r * log(R / r))
best = min((k / 1000 for k in range(100, 2400)), key=Emax)
print(best, round(2.5 / e, 3), round(Emax(best), 2), round(Emax(1), 2))`, lang: 'py', out: '0.92 0.92 21.75 21.83\n' },
    { h: 'Limits of long cables', p: ['The capacitance of a cable is large, 2πε/ln(R/r) per metre. With AC it takes the charging current ωCV all the time. In a long cable this current alone uses up what the core can carry. This is a reason for DC in long sea cables.'] },
    { h: 'Distribution', p: ['A feeder brings the current to an area, and nobody is connected on the way. It is designed for its current. A distributor has houses connected all along, and is designed for its voltage drop.', 'Let the load be spread evenly, i amperes per metre, fed at one end. At the distance x the current is i(l - x). The drop is ∫i(l - x)ρ dx = iρl²/2, with the resistance ρ per metre. Fed at both ends, each half supplies itself, and the largest drop is iρl²/8, a quarter.', 'Example: 300 m, 0.4 A/m and 0.0002 Ω/m: 3.6 V from one end, 0.9 V from two.'] },
  ],
  words: [['string', 'a chain of insulator discs'], ['m', 'capacitance to the tower divided by that of a disc'], ['string efficiency', 'how evenly the discs share the voltage'], ['guard ring', 'a metal ring that makes the voltages more equal'], ['sheath', 'the metal coat of a cable'], ['feeder', 'a line without loads on the way'], ['distributor', 'a line with loads all along']],
  ask: [['Two discs, m = 0.1. What is the string efficiency?', '2.1/(2 × 1.1) = 95.5%.'], ['Where is the field in a cable largest?', 'At the surface of the core.'], ['The drop from one end is 8 V. What is the largest drop if the line is fed at both ends?', '2 V.']],
},
perunit: {
  parts: [
    { h: 'Numbers without volts', p: ['A grid has parts with 11 kV, 132 kV and 400 kV. A drop of 5000 V is a catastrophe in one and nothing in another. It is better to give every value as a share of its normal value. 0.98 per unit means 98% of normal, everywhere.', 'There is a second advantage: the transformers disappear from the calculation.'] },
    { h: 'The base values', p: ['Choose one base power S_b for the whole grid and a base voltage V_b for one part. In the other parts V_b follows from the ratio of the transformers. The other bases follow: I_b = S_b/(√3 V_b) and Z_b = V_b²/S_b. Here S is the power of all three phases and V the line voltage.', 'Example: 132 kV and 100 MVA. I_b = 437 A and Z_b = 174.2 Ω. A line with 40 Ω has 40/174.2 = 0.23 per unit.'] },
    { h: 'Changing the base', p: ['The maker gives the reactance on the rating of his machine. For the grid it must be changed to the common base. The ohms stay the same, and Z_b = V²/S. So Z_new = Z_old × (S_new/S_old) × (V_old/V_new)².', 'Example: 0.15 on 60 MVA becomes 0.15 × 100/60 = 0.25 on 100 MVA, at the same voltage.', 'Why transformers disappear: an impedance seen from the other side changes with a². V_b changes with a, so Z_b changes with a² too. The per-unit value is the same from both sides.'] },
    { h: 'The bus admittance matrix', p: ['A bus is a node of the grid. Write KCL for each bus with admittances y = 1/z: I = YV. Y_ii is the sum of all admittances at bus i. Y_ij is minus the admittance between i and j.', 'Example: impedances j0.1 between 1 and 2, j0.2 between 1 and 3, and j0.25 between 2 and 3. The admittances are -j10, -j5 and -j4.'], pic: r`      1 ----- -j10 ----- 2
        \               /
        -j5          -j4
           \         /
             \     /
                3

            | -15   10    5 |
   Y = j x  |  10  -14    4 |
            |   5    4   -9 |` },
    { h: 'What the matrix tells', p: ['Without connections to ground each row adds to 0, because equal voltages everywhere cause no current. Any rest in a row is the shunt at this bus.', 'A bus in a large grid has only 2 or 3 neighbours. So almost all numbers are 0: the matrix is sparse. Computers use this to save time and memory. Its inverse, the Z-bus, is full. Z_ii is the impedance of the grid seen from bus i, which is needed for faults.'] },
    { h: 'Removing a bus', p: ['If nothing is connected at bus k, its current is 0. Solve its row for V_k and insert it into the others: new Y_ij = Y_ij - Y_ik Y_kj/Y_kk. This is called Kron reduction. It is the general form of the star-delta change.', 'The program removes bus 3 of the example.'], code: r`Y = [[-15j, 10j, 5j], [10j, -14j, 4j], [5j, 4j, -9j]]
k = 2                                   # third bus
new = [[Y[i][j] - Y[i][k] * Y[k][j] / Y[k][k]
        for j in range(2)] for i in range(2)]
for row in new: print([round(v.imag, 3) for v in row])`, lang: 'py', out: '[-12.222, 12.222]\n[12.222, -12.222]\n' },
    { h: 'A first use: faults', p: ['If a place with the full voltage 1 is shorted, the current is 1/X per unit. So the fault power is S_b/X. With X = 0.2 on 100 MVA it is 500 MVA. The switches must be able to break this.'] },
  ],
  words: [['per unit', 'real value divided by base value'], ['base values S_b, V_b', 'chosen normal values'], ['bus', 'a node of the grid'], ['admittance', '1/impedance'], ['Y-bus', 'the matrix in I = YV'], ['sparse', 'almost all numbers are 0'], ['Z-bus', 'the inverse of Y-bus'], ['Kron reduction', 'removes a bus without current']],
  ask: [['What is Z_b for 100 kV and 50 MVA?', '200 Ω.'], ['X = 0.08 on 20 MVA. What is it on 100 MVA at the same voltage?', '0.4.'], ['Two buses are not directly connected. What is Y_ij?', '0.']],
},
loadflow: {
  parts: [
    { h: 'The question', p: ['We know the grid, the load of every town and the output of every station. What is the voltage at each bus, and how much flows on each line? The operator asks this all day: is any line overloaded, and is every voltage good? This calculation is called load flow.'] },
    { h: 'Three kinds of buses', p: ['Each bus has four values: P, Q, the size |V| and the angle δ of the voltage. Two are given, and two are wanted.', 'The slack bus is needed because the losses are not known before the end. So one station must be free to supply the rest.'], pic: r`   bus             known        wanted

   load (PQ)       P, Q         |V|, δ
   generator (PV)  P, |V|       Q, δ
   slack           |V|, δ = 0   P, Q` },
    { h: 'Why it is difficult', p: ['The current into bus i is ΣY_ijV_j. The power is S_i = V_iI_i*, so S_i* = V_i*ΣY_ijV_j. The unknown voltages are multiplied with each other. Such equations are not linear, and there is no direct formula. So we start with a guess, usually 1 per unit and 0° everywhere, and improve it.', 'P and Q count as positive if they flow into the grid. So loads are negative.'] },
    { h: 'Gauss-Seidel', p: ['Solve the equation of bus i for V_i: V_i = (1/Y_ii)[(P_i - jQ_i)/V_i* - Σ Y_ijV_j], with the sum over all j except i. Go from bus to bus, use each new value at once, and repeat.', 'Example: bus 2 is joined to the slack with V₁ = 1 through j0.1, so Y₂₂ = -j10 and Y₂₁ = j10. The load is 0.8 + j0.4. The first step gives V₂ = 0.96 - j0.08. The program continues.'], code: r`Y22, Y21, V1 = -10j, 10j, 1
S2 = -(0.8 + 0.4j)                # a load is negative
V = 1 + 0j
for step in range(1, 7):
    V = (S2.conjugate() / V.conjugate() - Y21 * V1) / Y22
    print(step, round(V.real, 4), round(V.imag, 4))`, lang: 'py', out: '1 0.96 -0.08\n2 0.9517 -0.0793\n3 0.9513 -0.08\n4 0.9512 -0.08\n5 0.9512 -0.08\n6 0.9512 -0.08\n' },
    { h: 'Newton-Raphson', p: ['Newton’s idea for one equation: follow the tangent. For many equations the slope becomes a matrix of derivatives, the Jacobian J. [ΔP, ΔQ] = J[Δδ, Δ|V|] is solved for the corrections. About 3 to 5 steps are enough, for a small and for a very large grid. Each step is more work than in Gauss-Seidel.', 'How large is J? Every bus except the slack has an unknown δ: n - 1. Every load bus has an unknown |V|. With m PV buses these are n - 1 - m. Together 2(n - 1) - m. Example: 14 buses with 4 PV buses and 1 slack: 26 - 4 = 22.'] },
    { h: 'Two short cuts', p: ['On high-voltage lines X is much larger than R. Then P depends mostly on the angles and Q mostly on the sizes of the voltages. The fast decoupled method uses two small separate matrices.', 'The DC load flow goes further: all |V| = 1, no losses, small angles. P_ij = (δ_i - δ_j)/X_ij. This is linear, like a circuit of resistors. Example: 0.8 enters at bus 1 and leaves at bus 3. The direct line has X = 0.2, and the way over bus 2 has 0.1 + 0.1. So each way carries 0.4.'] },
    { h: 'If a generator reaches its limit', p: ['A PV bus holds its voltage by changing Q. But a generator can give only a limited Q. If the calculation asks for more, Q is set to the limit, and the voltage is no longer fixed. The bus becomes a PQ bus, and the calculation goes on.'] },
  ],
  words: [['slack bus', 'fixed voltage, supplies the losses'], ['PQ bus', 'a load, P and Q are known'], ['PV bus', 'a generator, P and |V| are known'], ['flat start', 'the first guess: 1 per unit and 0° everywhere'], ['Jacobian', 'the matrix of derivatives in Newton’s method'], ['DC load flow', 'a linear short cut with only P and δ']],
  ask: [['A bus has only a load. Which two values are wanted?', '|V| and δ.'], ['A grid has 9 buses, 2 of them PV and 1 slack. How large is J?', '16 - 2 = 14 rows.'], ['DC load flow: δ₁ = 0.05, δ₂ = 0 and X = 0.1. What is P₁₂?', '0.5 per unit.']],
},
dispatch: {
  parts: [
    { h: 'Who should make the next megawatt?', p: ['Several stations can supply a city. Each has its own fuel and its own efficiency. The load is given. How should it be divided so that the whole fuel cost is as small as possible? The answer is surprisingly simple, and it does not ask which station is cheaper on average.'] },
    { h: 'Cost and incremental cost', p: ['The fuel cost per hour of a station is often written as C = a + bP + cP², with the power P in MW. The constant a must be paid even at P = 0.', 'For the decision only the change counts: what does the next MW cost? This is the derivative dC/dP = b + 2cP, the incremental cost, in rupees per MWh. It rises with P, because a station becomes less efficient near its limit.'] },
    { h: 'The rule of equal incremental cost', p: ['Assume that the next MW costs 28 at station 1 and 31 at station 2. Then let station 1 make 1 MW more and station 2 make 1 MW less. This saves about 3. It can be repeated until both incremental costs are equal. Then no shift helps any more.', 'So at the optimum dC₁/dP₁ = dC₂/dP₂ = λ, and P₁ + P₂ = load. λ is the cost of one more MWh in the whole system.'], pic: r`   dC/dP
      |        1  /        . 2
      |         /      .
    λ |-------/----.--------- same height
      |     / |.   |
      |   / . |    |
      +-------+----+---------- P
             P1    P2` },
    { h: 'Example', p: ['dC₁/dP₁ = 15 + 0.1P₁ and dC₂/dP₂ = 18 + 0.05P₂. The load is 330 MW. 15 + 0.1P₁ = 18 + 0.05(330 - P₁) gives 0.15P₁ = 19.5. So P₁ = 130 MW, P₂ = 200 MW, and λ = 28.', 'The program tries all divisions in steps of 1 MW. It also shows that equal halves would cost 92 rupees more per hour.'], code: r`def cost(p1, load=330):
    p2 = load - p1
    return 15*p1 + 0.05*p1**2 + 18*p2 + 0.025*p2**2
best = min(range(331), key=cost)
print(best, 330 - best, round(cost(165) - cost(best), 1))`, lang: 'py', out: '130 200 91.9\n' },
    { h: 'Limits', p: ['A station cannot give more than its maximum. If the rule asks for more, set it to its limit and divide the rest among the others with the same rule.', 'If station 1 may give only 100 MW, station 2 must give 230 MW. Then λ = 18 + 11.5 = 29.5. The incremental cost of station 1 is only 25, but it cannot give more.'] },
    { h: 'Losses on the lines', p: ['A distant station must send more than arrives. Let P_L be the losses. If station i makes 1 MW more, only 1 - ∂P_L/∂P_i arrive. So its true price is higher by the penalty factor L_i = 1/(1 - ∂P_L/∂P_i). The rule becomes L_i × dC_i/dP_i = λ for all stations, and the sum of all P_i is the load plus P_L.', 'Example: P_L = 0.0004P₁² and P₁ = 150. ∂P_L/∂P₁ = 0.12, so L₁ = 1/0.88 = 1.136. A station next to the city causes no loss and has L = 1.'] },
    { h: 'Which stations run at all?', p: ['The rule divides the load among stations that are already running. Before this, the operator must decide which ones to start. This is unit commitment. Starting a cold station costs money and time, and some must run for several hours once they are on. So the plan is made for a whole day.'] },
  ],
  words: [['incremental cost', 'dC/dP, the cost of the next MW'], ['λ', 'the common incremental cost at the optimum'], ['penalty factor', 'makes the cost higher for stations that cause losses'], ['unit commitment', 'the decision which stations run'], ['P_L', 'the losses on the lines'], ['economic dispatch', 'dividing the load at the lowest cost']],
  ask: [['C = 200 + 5P + 0.02P². What is the incremental cost at P = 100?', '5 + 0.04 × 100 = 9.'], ['Two stations have the incremental costs 20 and 26. What should be done?', 'More from the first, less from the second.'], ['∂P_L/∂P = 0.2. What is the penalty factor?', '1/0.8 = 1.25.']],
},
vfcontrol: {
  parts: [
    { h: 'Two values that must be held', p: ['In the whole country the frequency should be 50 Hz, and at every socket the voltage should be near 230 V. Two different quantities control them. Real power P acts on the frequency, and reactive power Q acts on the voltage.'] },
    { h: 'Why Q moves the voltage', p: ['If a current flows through a line with R + jX, the voltage falls by about (RP + XQ)/V. On large lines X is much larger than R. So the term with Q decides.', 'A coil takes Q, and a capacitor gives Q. Motors need Q. If it must come from a far station, the voltage falls on the way. So Q should be made near the place where it is used. Shunt capacitors raise the voltage at heavy load. Shunt reactors lower it at light load.'] },
    { h: 'Correcting the power factor', p: ['A load has P and Q₁ = P tan φ₁. We want only Q₂ = P tan φ₂ from the grid. The capacitor delivers the difference: Q_C = P(tan φ₁ - tan φ₂).', 'Example: 400 kW from cos φ = 0.7 to 0.95. The tangents are 1.020 and 0.329. Q_C = 400 × 0.691 = 277 kVAr. Each of three capacitors in star delivers ωCV² with the phase voltage. In delta they get √3 times the voltage, so C/3 is enough.', 'Q goes with V². When the voltage is low and help is needed most, a capacitor gives less.'], pic: r`             P
      o-------------->+
       \  )φ2         |  Q2 from the grid
        \     .       |
         \        .   +
          \           |  Q_C from the
           \          |  capacitor
            \ S1      |
              --------+` },
    { h: 'Capacitors in series', p: ['The largest power of a line is V²/X. A capacitor in series takes away a part of X: V²/(X_L - X_C). With X_C = 25% of X_L the limit rises by the factor 1/0.75 = 1.33.'] },
    { h: 'What happens when the load grows', p: ['At the first moment the turbines do not know it. The extra power comes from the rotating masses, so they become slower, and the frequency falls. The governor of each turbine notices this and opens the valve. The fall per MW is called the droop R. Also, many motors need less power at a lower frequency. This is the damping D.', 'Together Δf = -ΔP/(D + 1/R). With several machines all 1/R are added.', 'Example: 500 MW with a droop of 5%, so 2.5 Hz for 500 MW, 1/R = 200 MW/Hz. D = 10 MW/Hz. The load grows by 100 MW: Δf = -100/210 = -0.48 Hz.'] },
    { h: 'Back to 50 Hz', p: ['The droop stops the fall but leaves an error, like a controller with only a P part. A second, slower control with an integrator brings the frequency back to 50 Hz. The program shows both: without and with the integrator.'], code: r`def run(Ki, load=100, M=100, D=10, Kp=200):   # MW, Hz
    f = s = 0.0; dt = 0.001
    for _ in range(100000):                  # 100 s
        s += -Ki * f * dt                    # integrator
        power = -Kp * f + s                  # governor
        f += (power - load - D * f) / M * dt
    return round(f, 3) + 0
print(run(0), run(20))`, lang: 'py', out: '-0.476 0.0\n' },
    { h: 'Devices that help', p: ['A transformer with a tap changer alters its ratio step by step. It moves Q from one side to the other but does not make any. An SVC is a combination of switched capacitors and controlled reactors. A STATCOM is an electronic converter that gives or takes Q smoothly, and it still works at low voltage.', 'Several regions are connected. Each one watches the power on the lines to its neighbours and the frequency, so that it covers its own changes of load.'] },
  ],
  words: [['droop R', 'how far the frequency falls per MW'], ['damping D', 'the load needs less power at a lower frequency'], ['shunt capacitor', 'delivers Q and raises the voltage'], ['shunt reactor', 'takes Q and lowers the voltage'], ['series compensation', 'a capacitor in series lowers X'], ['tap changer', 'alters the ratio of a transformer in steps'], ['secondary control', 'brings the frequency back to 50 Hz']],
  ask: [['A load has P = 50 kW and Q = 50 kVAr. Which Q_C gives cos φ = 1?', '50 kVAr.'], ['A 300 MW machine has a droop of 4% at 50 Hz. By how much does f fall from no load to full load?', '2 Hz.'], ['The voltage falls to 90%. How much Q does a capacitor still give?', '81%.']],
},
symcomp: {
  parts: [
    { h: 'When the three phases differ', p: ['In a balanced system one phase is enough for the calculation. But a fault, such as one wire on the ground, makes the three phases different. Then this short cut fails. In 1918 Fortescue found a way out: every unbalanced set of three phasors is the sum of three balanced sets. Each of them can again be treated with one phase.'] },
    { h: 'The three sets', p: ['Positive sequence: three equal phasors with the normal order a, b, c. Negative sequence: three equal phasors with the order a, c, b. Zero sequence: three equal phasors without any angle between them.', 'Short form: a = 1∠120° turns a phasor by 120°. a² turns by 240°, a³ = 1, and 1 + a + a² = 0.'], pic: r`   positive (1)   negative (2)   zero (0)

        a              a          a b c
        |              |          ^ ^ ^
       / \            / \         | | |
      c   b          b   c        | | |` },
    { h: 'The formulas', p: ['Write the sum for each phase: V_a = V₀ + V₁ + V₂, V_b = V₀ + a²V₁ + aV₂, V_c = V₀ + aV₁ + a²V₂.', 'To find V₀, add all three. The terms with V₁ and V₂ vanish, because 1 + a + a² = 0. So V₀ = (V_a + V_b + V_c)/3. To find V₁, first multiply V_b by a and V_c by a², then add: V₁ = (V_a + aV_b + a²V_c)/3. In the same way V₂ = (V_a + a²V_b + aV_c)/3.'] },
    { h: 'Example', p: ['Phase c has failed: V_a = 100∠0°, V_b = 100∠-120°, V_c = 0. The program finds the sizes 33.3, 66.7 and 33.3 V. Their phasor sum gives V_a = 100 V again.'], code: r`from cmath import rect, pi
a = rect(1, 2 * pi / 3)
Va, Vb, Vc = 100, 100 * a**2, 0
V0 = (Va + Vb + Vc) / 3
V1 = (Va + a * Vb + a**2 * Vc) / 3
V2 = (Va + a**2 * Vb + a * Vc) / 3
print([round(abs(v), 1) for v in (V0, V1, V2)])
print(round(abs(V0 + V1 + V2), 1))`, lang: 'py', out: '[33.3, 66.7, 33.3]\n100.0\n' },
    { h: 'What the sets mean', p: ['The negative sequence in a motor makes a field that turns backwards. It brakes and heats the rotor.', 'The zero sequence needs a way back. By Kirchhoff the neutral current is I_a + I_b + I_c = 3I₀. Without a neutral or a ground connection I₀ must be 0. Line voltages are differences, so they never contain a zero sequence.'] },
    { h: 'Three separate circuits', p: ['In a symmetrical network each sequence has its own circuit. Only the positive one has a source, because generators make only the normal order. Lines and transformers have Z₁ = Z₂. The zero sequence has other values, because its current returns through the ground. For lines Z₀ is about 2 to 3.5 times Z₁.', 'If an impedance Z_n lies between neutral and ground, 3I₀ flows through it. The voltage is 3I₀Z_n. So in the circuit for I₀ it counts as 3Z_n.'] },
    { h: 'Transformers and the zero sequence', p: ['Delta winding: the three equal currents can go round inside the triangle, but they can never leave through the lines. Star with grounded neutral: they can flow, if the other side allows it. Star without ground: they cannot flow.', 'So for a transformer with a grounded star and a delta, the star side sees a way to ground, and the delta side is open.'] },
  ],
  words: [['positive sequence', 'the normal order a, b, c'], ['negative sequence', 'the order a, c, b'], ['zero sequence', 'three equal phasors in step'], ['a', 'a turn by 120°'], ['sequence circuit', 'the circuit for one of the three sets'], ['neutral current', '3I₀']],
  ask: [['I_a = 6 A, I_b = I_c = 0. What is I₀?', '2 A.'], ['A motor has no neutral wire. What is I₀?', '0.'], ['Z_n = 0.1. What counts in the zero sequence circuit?', '0.3.']],
},
faults: {
  parts: [
    { h: 'Too much current', p: ['A branch falls on a line, or the insulation of a cable breaks. The current finds a short way, and it becomes many times larger than normal. The engineer must know this current before it happens. The switches must be able to break it, and the protection must recognise it.'] },
    { h: 'The balanced fault', p: ['If all three phases are shorted together, the system stays balanced. One phase is enough, and only the positive sequence exists: I = E/X₁, where X₁ is the Thevenin reactance at this place and E the voltage before, about 1 per unit.', 'Example: X₁ = 0.25 on 100 MVA gives 4 per unit, so 400 MVA. At 11 kV the base current is 100/(√3 × 11) = 5.25 kA, so 21 kA flow. Such faults are rare but usually severe.'] },
    { h: 'One line to ground', p: ['This is the most frequent fault. Phase a touches the ground, and I_b = I_c = 0. The formulas of the symmetrical components then give I₀ = I₁ = I₂ = I_a/3. Three equal currents mean that the three sequence circuits are in series. So I₀ = E/(Z₀ + Z₁ + Z₂ + 3Z_f) and I_f = 3I₀. Z_f is the impedance of the fault itself.'], pic: r`   LG:   E --[Z1]--[Z2]--[Z0]--[3Zf]--   series

   LL:   E --[Z1]--[Zf]--[Z2]--          without Z0

   LLG:  E --[Z1]--+--[Z2]------+
                   +--[Z0+3Zf]--+        parallel` },
    { h: 'The other two', p: ['Line to line: no ground takes part, so there is no zero sequence. I₁ = E/(Z₁ + Z₂ + Z_f), and the fault current is √3 I₁. With Z₁ = Z₂ it is 0.866 times the balanced one.', 'Two lines to ground: the negative and the zero circuit are parallel. I₁ = E/(Z₁ + Z₂ ∥ (Z₀ + 3Z_f)).', 'To remember: series for one line to ground, without zero for line to line, parallel for two lines to ground.'] },
    { h: 'All four compared', p: ['X₁ = X₂ = 0.25 and X₀ = 0.1 per unit, E = 1, Z_f = 0. Three-phase: 4. One line to ground: 3/0.6 = 5. Line to line: √3/0.5 = 3.46. The program finds also the ground current 3I₀ for two lines to ground.', 'Here the fault to ground is the worst one, because X₀ is smaller than X₁. This is usual near a grounded generator.'], code: r`X1, X2, X0 = 0.25, 0.25, 0.1
print("LLL", 1 / X1)
print("LG ", round(3 / (X1 + X2 + X0), 2))
print("LL ", round(3**0.5 / (X1 + X2), 2))
I1 = 1 / (X1 + X2 * X0 / (X2 + X0))
I0 = I1 * X2 / (X2 + X0)                # current divider
print("LLG", round(3 * I0, 2))`, lang: 'py', out: 'LLL 4.0\nLG  5.0\nLL  3.46\nLLG 6.67\n' },
    { h: 'The first moments', p: ['The reactance of a generator seems to grow during a fault: X″ in the first cycles, then X′, and at the end X_d. So the current is largest at the beginning.', 'In addition there is a direct current part that dies out. It depends on the moment of the fault and is largest if the voltage is just passing 0. Together the first peak can reach about 1.8√2 times the RMS value.'] },
    { h: 'With the Z-bus matrix', p: ['For a large grid the computer uses the Z-bus. A balanced fault at bus k gives I_f = V_k/Z_kk. The voltage at another bus i falls by Z_ik I_f. Example: Z₂₂ = 0.2, Z₁₂ = 0.05 and a fault at bus 2: I_f = 5, and bus 1 still has 1 - 0.25 = 0.75.', 'If currents are too large for the switches, coils in series, called reactors, limit them.'] },
  ],
  words: [['LG, LL, LLG, LLL', 'the kinds of faults: lines and ground'], ['fault MVA', 'base power divided by X per unit'], ['Z_f', 'the impedance of the fault itself'], ['X″, X′, X_d', 'reactance of a machine at first, later and at the end'], ['DC offset', 'a direct current part that dies out'], ['reactor', 'a coil that limits the current']],
  ask: [['X₁ = 0.1 on 50 MVA. What is the three-phase fault power?', '500 MVA.'], ['X₁ = X₂ = 0.2 and X₀ = 0.2. What is the LG current?', '3/0.6 = 5 per unit.'], ['Which sequence is missing in a line-to-line fault?', 'The zero sequence.']],
},
protection: {
  parts: [
    { h: 'Switch off only the sick part', p: ['If lightning or a tree causes a fault, the line must be switched off within a fraction of a second. But only this line, so that the rest keeps its light. Three devices work together. Current and voltage transformers make small copies of the large values. The relay decides. The circuit breaker opens.', 'Often the fault disappears when the current is off for a moment. So many breakers close again automatically after less than a second.'] },
    { h: 'Overcurrent relay', p: ['It acts if the current is larger than its pick-up value. The plug setting multiplier PSM says how many times larger it is: PSM = (fault current/CT ratio)/pick-up current. A larger PSM gives a shorter time. The time of the curve is multiplied by the time setting TMS.', 'Example: CT 300/5, pick-up 5 A, fault 2400 A. The relay sees 2400/60 = 40 A, so PSM = 8. The program uses a standard curve, t = 0.14/(PSM^0.02 - 1), with TMS = 0.3.', 'Relays near the source get longer times. So the relay nearest to the fault acts first, and the others are a reserve.'], code: r`def time(fault, ratio=300/5, pickup=5, tms=0.3):
    psm = fault / ratio / pickup
    return psm, round(tms * 0.14 / (psm ** 0.02 - 1), 2)
for fault in [600, 2400, 6000]:
    print(fault, *time(fault))`, lang: 'py', out: '600 2.0 3.01\n2400 8.0 0.99\n6000 20.0 0.68\n' },
    { h: 'Differential protection', p: ['What goes in must come out. The relay compares the currents at both ends of a transformer, a generator or a bus. If they differ, there is a fault inside. It is fast and exact.', 'The current transformers are never perfectly equal. So the relay acts only if the difference is larger than, for example, 10% of the mean current. This is called percentage bias. When a transformer is switched on, a large magnetising current flows on one side only. It contains much second harmonic, and the relay uses this to stay quiet.'] },
    { h: 'Distance protection', p: ['On long lines the relay measures V/I. This is the impedance up to the fault, so it shows the distance. Zone 1 covers about 80 to 90% of the line and acts at once. Zone 2 reaches beyond the end of the line and waits a little. The last part is not in zone 1, because a small error could switch off the next line.', 'Example: 80 km with 0.35 Ω/km are 28 Ω. Zone 1 with 80% is set to 22.4 Ω.'], pic: r`   relay
   [A]===============[B]==============[C]
   |-- zone 1: 80% --|
   |-- zone 2: about 120% ---|  waits

   impedance: circle round 0, no direction
   mho      : circle through 0, has a direction
   reactance: looks only at X, for short lines` },
    { h: 'Breaking the current', p: ['When the contacts open, the air between them becomes hot and conducts: an arc. Alternating current helps, because it passes 0 a hundred times per second. At a zero the arc goes out. Then it must not light again.', 'But now the voltage returns, and because of L and C of the line it swings. Its peak can reach twice the peak of the phase voltage. So the gap must become strong faster than the voltage rises.'] },
    { h: 'Example for the returning voltage', p: ['33 kV line voltage. The peak of the phase voltage is 33√2/√3 = 26.9 kV, and the possible peak is 53.9 kV. With L = 10 mH and C = 0.01 µF the frequency is 1/(2π√(LC)) = 15.9 kHz. The peak comes after half a period, π√(LC) = 31.4 µs. The average rise is 53.9/31.4 = 1.7 kV/µs.'] },
    { h: 'Kinds of breakers', p: ['The arc is cooled and blown out in oil, by compressed air, in the gas SF₆ (high voltages) or in vacuum (middle voltages). A breaker that closes on a fault meets the first high peak. Its making capacity is therefore 2.55 times the breaking current.', 'A Buchholz relay protects transformers with oil: gas bubbles show a fault inside.'] },
  ],
  words: [['CT', 'current transformer, makes a small copy of the current'], ['PSM', 'current at the relay divided by its pick-up value'], ['TMS', 'time setting of the relay'], ['differential relay', 'compares the currents in and out'], ['distance relay', 'measures V/I up to the fault'], ['recovery voltage', 'the voltage over the open breaker'], ['arc', 'hot gas that conducts between the contacts']],
  ask: [['CT 100/5, pick-up 5 A, fault 600 A. What is the PSM?', '30/5 = 6.'], ['Why does zone 1 not cover the whole line?', 'A small error would switch off the next line too.'], ['When does the arc go out?', 'When the alternating current passes 0.']],
},
pstability: {
  parts: [
    { h: 'In step or not', p: ['All generators of a grid turn in step. Each is held by the electrical power like by a spring. If a fault takes this spring away for a moment, the turbine still pushes, and the rotor becomes faster. Does it come back after the fault? Or does it lose its step and must be switched off? That is the question of transient stability.'] },
    { h: 'Push and hold', p: ['The turbine gives P_m. The grid takes P_e = P_max sin δ, with P_max = EV/X. In balance both are equal: sin δ₀ = P_m/P_max. Example: P_m = 0.8 and P_max = 2 give δ₀ = 23.6°.', 'If the load is raised slowly, the limit is δ = 90°. Behind it P_e falls when δ grows, and nothing holds the rotor.'] },
    { h: 'The swing equation', p: ['The rotor is a heavy mass. H is its energy at full speed divided by its rating, in MJ/MVA, which is the same as seconds. Usual values are 2 to 9. From Newton’s law for rotation follows (2H/ω_s) d²δ/dt² = P_m - P_e, in per unit, with δ in radians.', 'If P_m > P_e, δ grows faster and faster. H is large in heavy machines, and they react slowly.'] },
    { h: 'Equal areas', p: ['Draw P against δ. During a fault P_e is small, often 0. The area between P_m and P_e is the energy that the rotor gains. After the fault P_e is larger than P_m, and the area there is the energy that it loses. The rotor turns back when both areas are equal.', 'The last possible angle is δ_max = 180° - δ₀. Behind it P_e is again below P_m. So the machine stays in step if the area up to δ_max is large enough.'], pic: r`     P
     |           . ' ' .
     |        .'  lost   '.
     |      .  :           .
   Pm|-----/---:------------\----
     |   /|gain|             \
     |  / |    |              \
     +----+----+--------------+--- δ
         δ0   δ_cr          δ_max` },
    { h: 'The critical angle', p: ['Assume P_e = 0 during the fault and the same line after it. Gain: P_m(δ_cr - δ₀). Loss: ∫(P_max sin δ - P_m) dδ from δ_cr to π - δ₀. Put them equal: cos δ_cr = (π - 2δ₀) sin δ₀ - cos δ₀, with δ₀ in radians.', 'For the example the right side is 0.0109, so δ_cr = 89.4°. The fault must end before this angle.'] },
    { h: 'The critical time', p: ['With P_e = 0 the acceleration is constant: δ = δ₀ + ω_sP_mt²/(4H). So t_cr = √(4H(δ_cr - δ₀)/(ω_sP_m)). With H = 5 s, 50 Hz and δ_cr - δ₀ = 1.148 rad this is √(0.0914) = 0.30 s.', 'The program solves the swing equation for a fault of 0.29 s and one of 0.32 s.'], code: r`from math import sin, asin, pi, degrees
def top(fault, Pm=0.8, Pmax=2, H=5, ws=100*pi):
    d, v, t, dt, best = asin(Pm / Pmax), 0.0, 0.0, 1e-4, 0
    while t < 2 and d < pi:
        Pe = 0 if t < fault else Pmax * sin(d)
        v += ws / (2 * H) * (Pm - Pe) * dt
        d += v * dt; t += dt; best = max(best, d)
    return "out of step" if d >= pi else round(degrees(best))
print(top(0.20), top(0.29), top(0.32))`, lang: 'py', out: '76 130 out of step\n' },
    { h: 'How to help', p: ['Faster breakers are the best help, because the gained area becomes smaller. Also useful: more parallel lines or series capacitors, which raise P_max after the fault, a strong field control, and closing the breaker again automatically.', 'Two machines on one place swing together. Their H values are added after both are changed to the same base: H × S/S_b.'] },
  ],
  words: [['load angle δ', 'the angle between the rotor and the grid'], ['H', 'energy of the rotor divided by its rating, in seconds'], ['swing equation', 'Newton’s law for the rotor'], ['equal area criterion', 'gained energy = lost energy'], ['critical clearing angle δ_cr', 'the last angle at which the fault may end'], ['critical clearing time', 'the longest allowed fault']],
  ask: [['P_m = 0.5 and P_max = 1. What is δ₀?', '30°.'], ['A 100 MVA machine has H = 6. What energy is in its rotor?', '600 MJ.'], ['Does a shorter fault make the gained area larger or smaller?', 'Smaller.']],
},
};
