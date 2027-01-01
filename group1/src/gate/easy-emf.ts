import type { Easy } from './easy';
const r = String.raw;
export const EASY_EMF: Record<string, Easy> = {
estatics: {
  parts: [
    { h: 'A field instead of a far force', p: ['Two charges act on each other without touching. It is easier to think in two steps. The first charge changes the space around it: it makes a field. The second one only feels the field at its own place.', 'The electric field E is the force on a charge of 1 C, in V/m. So F = QE. From Coulomb, a point charge has E = Q/(4πεr²). In air 1/(4πε₀) ≈ 9 × 10⁹. The field points away from positive charges. The fields of several charges are added as vectors.'] },
    { h: 'Gauss: count the field lines', p: ['Define D = εE. Around a point charge, D on a sphere with the radius r is Q/(4πr²), and the area is 4πr². The product is Q for every r. The same is true for every closed surface: ∮D·dS = charge inside. Charges outside send lines in and out again, so they add nothing.', 'If the problem is symmetrical, this gives the field in one line. Long wire with the charge ρ_L per metre: take a cylinder, D × 2πr l = ρ_L l, so E = ρ_L/(2πεr). Large plane with ρ_S per area: the lines leave on both sides, so E = ρ_S/(2ε). Between two plates with opposite charge E = ρ_S/ε.', 'Example: a wire with 5 nC/m at a distance of 1.5 m in air: 18 × 10⁹ × 5 × 10⁻⁹/1.5 = 60 V/m.'] },
    { h: 'Potential', p: ['The potential V is the energy of 1 C at a place. It is a number and not a vector, so potentials are simply added. For a point charge V = Q/(4πεr).', 'The field is the slope of V: E = -∇V. ∇V is the vector of the derivatives with respect to x, y and z. The minus says that E points to lower potential. Example: V = 2xy². E = -(2y², 4xy). At (3, 1) it is (-2, -12) V/m.'] },
    { h: 'Dipole', p: ['A dipole is a pair of charges Q and -Q at a small distance. Far away the two potentials almost cancel. What is left falls with 1/r², faster than the 1/r of a single charge. The field falls with 1/r³. In the program the distance doubles, and V falls to about a quarter.'], code: r`def V(r, d=1):          # on the axis, kQ = 1
    return 1 / (r - d/2) - 1 / (r + d/2)
for r in [10, 20, 40]:
    print(r, round(V(r), 6), round(V(r) / V(2*r), 2))`, lang: 'py', out: '10 0.010025 4.01\n20 0.002502 4.0\n40 0.000625 4.0\n' },
    { h: 'Conductors', p: ['In a conductor charges can move. If there were a field inside, they would move until it is gone. So at rest E = 0 inside, and the whole body has one potential. All extra charge sits on the surface. The field just outside is ρ_S/ε, at a right angle to the surface.', 'This is why a closed metal box protects what is inside.'] },
    { h: 'Capacitance', p: ['Two conductors with the charges Q and -Q have a voltage V that is proportional to Q. C = Q/V depends only on shape and material. For two plates E = Q/(εA) and V = Ed, so C = εA/d. The stored energy is ½CV², and per volume ½εE².', 'Example: a plate capacitor with air has 6 pF, and half of the space is filled with ε_r = 3. If the border runs parallel to the plates, there are two capacitors in series, 12 pF and 36 pF. The result is 9 pF. If the border runs from plate to plate, they are parallel, 3 pF and 9 pF. The result is 12 pF.'], pic: r`   series: 9 pF          parallel: 12 pF

   ==============        ==============
      air                       |######
   --------------          air  |######
   ##############               |######
   ==============        ==============` },
    { h: 'Battery on or off', p: ['If the battery stays connected, V is fixed. If it is removed first, Q is fixed. Pull the plates apart to the double distance, so that C halves. With fixed V the energy ½CV² halves. With fixed Q the energy Q²/(2C) doubles, because you do work against the attraction.'] },
  ],
  words: [['field E', 'force per coulomb, in V/m'], ['D', 'εE, its lines start at charges'], ['potential V', 'energy per coulomb'], ['∇V', 'the vector of the derivatives of V'], ['dipole', 'two opposite charges at a small distance'], ['capacitance', 'charge per volt'], ['ε_r', 'ε of a material divided by ε₀']],
  ask: [['The field at 2 m from a long charged wire is 50 V/m. What is it at 5 m?', '20 V/m, because it falls with 1/r.'], ['V = 4x - y². What is E at y = 3?', '(-4, 6) V/m.'], ['Is there a field inside a charged metal ball?', 'No, E = 0.']],
},
mstatics: {
  parts: [
    { h: 'Currents make magnetic fields', p: ['A compass needle turns near a wire with a current. So moving charges make a magnetic field. Its lines have no beginning and no end: they are closed loops round the current. Right hand rule: the thumb shows the current, and the fingers show the direction of the field.', 'Two quantities are used. H, in A/m, is calculated from the currents alone. B = μH, in tesla, includes the material and gives the forces. In air μ₀ = 4π × 10⁻⁷. In iron μ is some thousand times larger.'] },
    { h: 'Ampere’s law', p: ['Go once round a closed path and add up H along the path. The result is the current that passes through the path: ∮H·dl = I.', 'Long wire: H is constant on a circle, so H × 2πr = I and H = I/(2πr). Long coil with N turns and the length l: H = NI/l inside.', 'Example: 5 A at the distance 2 cm. H = 5/(2π × 0.02) = 39.8 A/m, and B = 50 µT.'] },
    { h: 'Forces', p: ['A charge with the speed v feels F = Q(E + v × B). The magnetic part is at a right angle to v. So it bends the way but does not change the speed. A charge that starts at a right angle to B moves on a circle. From mv²/r = QvB follows r = mv/(QB).', 'A wire with the length l at a right angle to B feels F = BIl. So two parallel wires act on each other with μ₀I₁I₂/(2πd) per metre. Equal directions attract.'] },
    { h: 'Induction', p: ['The flux Φ = BA counts the field lines through an area A at a right angle to B. Faraday: if Φ changes, a voltage appears in the loop, with the size N dΦ/dt. The direction is such that its current works against the change. This is the rule of Lenz.', 'A rod with the length l that moves with v at a right angle to B has the voltage Blv. Example: 0.4 T, 0.25 m and 10 m/s give 1 V.'] },
    { h: 'Inductance', p: ['The flux of a coil is proportional to its own current: L = NΦ/I. For a long coil Φ = μ(NI/l)A, so L = μN²A/l. N appears squared, because each turn makes flux and also catches it. The energy is ½LI².', 'Two coils that share a part of their flux have the mutual inductance M = k√(L₁L₂), where k is between 0 and 1. In series they give L₁ + L₂ ± 2M, with plus if the fields help each other.'] },
    { h: 'Magnetic circuits', p: ['An iron core leads the flux as a wire leads a current. Ampere along the middle line gives NI = Φ × l/(μA). So NI is like a voltage, Φ like a current, and the reluctance R = l/(μA) like a resistance.', 'Example: a core with l = 40 cm, A = 5 cm² and μ_r = 2000 has an air gap of 1 mm. The coil has 500 turns and 2 A. The gap is 400 times shorter than the iron, but its reluctance is 5 times larger.'], pic: r`        +-------------------+
        |   +-----------+   |
   I -->|)  |           |   |
     N  |)  |           |  ===  air gap
        |)  |           |   |
        |   +-----------+   |
        +-------- Φ --------+`, code: r`from math import pi
mu0, A, NI = 4e-7 * pi, 5e-4, 500 * 2
iron = 0.4 / (2000 * mu0 * A)
gap = 0.001 / (mu0 * A)
flux = NI / (iron + gap)
print(round(gap / iron, 1), round(flux * 1000, 3), "mWb",
      round(flux / A, 2), "T")`, lang: 'py', out: '5.0 0.524 mWb 1.05 T\n' },
    { h: 'Iron is not linear', p: ['If H grows, B in iron first grows quickly and then hardly at all. This is called saturation. If H goes back to 0, some B remains. So B depends on the history: this is hysteresis. During one cycle of an alternating current, the curve of B against H makes a loop. The area of the loop is the energy lost per volume in each cycle.'] },
  ],
  words: [['H', 'magnetic field from the currents, in A/m'], ['B', 'μH, gives the forces, in tesla'], ['flux Φ', 'B times area, in weber'], ['inductance L', 'NΦ/I'], ['reluctance', 'l/(μA), the magnetic resistance'], ['saturation', 'B hardly grows any more'], ['hysteresis', 'B depends on the history of H']],
  ask: [['H = 60 A/m at 1 cm from a long wire. What is it at 3 cm?', '20 A/m.'], ['A coil gets twice as many turns on the same length. What happens to L?', 'It becomes 4 times as large.'], ['Can a steady magnetic field make an electron faster?', 'No. The force is always at a right angle to the motion.']],
},
maxwell: {
  parts: [
    { h: 'Four equations for everything', p: ['Gauss, Ampere and Faraday found their laws one by one. Maxwell put them together, added one missing term, and found that light is an electromagnetic wave. All of electrical engineering follows from these equations.', 'Two signs are needed. ∇·D, the divergence, says how much of a field flows out of a point. ∇×E, the curl, says how strongly a field turns round a point.'] },
    { h: 'The equations in words', p: ['∇·D = ρ: lines of D begin and end at charges. ∇·B = 0: lines of B have no beginning and no end, because there are no magnetic charges.', '∇×E = -∂B/∂t: a changing magnetic field makes an electric field in circles. This is the law of Faraday, and transformers use it.', '∇×H = J + ∂D/∂t: currents and changing electric fields make a magnetic field in circles.'], pic: r`   source              makes

   charge ρ            E lines that begin there
   (none)              B lines that begin
   changing B          E in circles
   current J           H in circles
   changing D          H in circles  <- Maxwell` },
    { h: 'The missing term', p: ['A capacitor is being charged. In the wire flows a current with a magnetic field round it. Between the plates no charge flows. The old law ∇×H = J would give no magnetic field there, although the wire just before the plate has one. This is a contradiction.', 'But between the plates the field D grows. Maxwell added J_d = ∂D/∂t, the displacement current density. Its total between the plates is exactly the current in the wire, C dV/dt.', 'Example: 2 µF and 10 sin 500t V. The peak is 2 × 10⁻⁶ × 10 × 500 = 10 mA, in the wire and between the plates.'] },
    { h: 'Conductor or insulator?', p: ['In a material with the conductivity σ, J = σE. With a sine wave ∂D/∂t has the size ωεE. So the ratio of both currents is σ/(ωε). If it is much larger than 1, the material acts as a conductor. If it is much smaller than 1, it acts as an insulator.', 'The same material can be both. The program takes sea water with σ = 4 S/m and ε_r = 80. At 1 MHz it is a good conductor. Near 1 GHz both currents are about equal.'], code: r`from math import pi
for f in [1e6, 1e9, 1e11]:
    ratio = 4 / (2 * pi * f * 80 * 8.854e-12)
    print(f"{f:.0e}", round(ratio, 3))`, lang: 'py', out: '1e+06 898.774\n1e+09 0.899\n1e+11 0.009\n' },
    { h: 'At the border of two materials', p: ['Split each field into a part along the surface and a part across it. E along the surface is the same on both sides. B across the surface is the same. D across the surface jumps by the surface charge, and H along the surface jumps by the surface current. Without charge and current they are the same too.', 'Example: E₁ = (2, 5, 6) V/m in ε_r = 4, and the border is the plane z = 0 without charge. x and y lie along the surface and stay. Across: 4 × 6 = 3 × E_z for ε_r = 3, so E₂ = (2, 5, 8) V/m.', 'In a perfect conductor there is no field. So just outside E has no part along the surface.'] },
    { h: 'Energy that flows', p: ['The Poynting vector S = E × H says how much power passes through 1 m², and in which direction. For sine waves in step, the average is ½EH with peak values.', 'Example: a wave in air with the peak E = 30 V/m. In air E/H = 377 Ω, so H = 0.0796 A/m. The average is ½ × 30 × 0.0796 = 1.19 W/m².'] },
    { h: 'And there was light', p: ['In empty space a changing E makes H, and the changing H makes E again. Together the equations give ∇²E = με ∂²E/∂t². This is a wave with the speed 1/√(με). With μ₀ and ε₀, both measured in the laboratory, it is 3 × 10⁸ m/s, the speed of light.'] },
  ],
  words: [['divergence ∇·', 'how much a field flows out of a point'], ['curl ∇×', 'how strongly a field turns round a point'], ['displacement current', 'the effect of a changing D'], ['conductivity σ', 'current density per field strength'], ['Poynting vector', 'E × H, power per area'], ['continuity', 'charge is never lost: ∇·J = -∂ρ/∂t']],
  ask: [['Can B = (x, y, z) be a magnetic field?', 'No. Its divergence is 3 and not 0.'], ['Which part of E is always equal on both sides of a border?', 'The part along the surface.'], ['A wave has the peaks E = 10 V/m and H = 0.02 A/m in step. What is the average power density?', '0.1 W/m².']],
},
planewaves: {
  parts: [
    { h: 'A wave far from its source', p: ['Near an antenna the field is complicated. Far away a small piece of the wave looks flat, like a small piece of the surface of the earth. On each plane at a right angle to the travel, the field is the same everywhere. This is a plane wave.', 'E and H are at right angles to each other and to the direction of travel. E × H points forward.'], pic: r`      E  up
      |
      |
      +--------->  travel  (E × H)
     /
    H` },
    { h: 'Reading the formula', p: ['E = E₀ cos(ωt - βx). Stay on one peak: ωt - βx must be constant, so x grows with t. The wave travels to +x with v = ω/β. With a plus it would travel to -x. β = 2π/λ.', 'In an insulator v = c/√(ε_r μ_r). Example: E = cos(6π × 10⁸ t - 4πx). f = 3 × 10⁸ Hz, λ = 2π/4π = 0.5 m, v = 1.5 × 10⁸ m/s. With μ_r = 1, ε_r = (c/v)² = 4.'] },
    { h: 'Wave impedance and power', p: ['The ratio E/H is fixed by the material: η = √(μ/ε) = 377 Ω × √(μ_r/ε_r). The average power density is E²/(2η) with the peak value. In air E = 12 V/m gives 144/754 = 0.19 W/m².'] },
    { h: 'Waves in metal', p: ['In a conductor the field drives currents. They take energy, and so the field falls like e^(-z/δ). The skin depth is δ = 1/√(πfμσ). After one δ the field is 37%, and after 5δ it is below 1%.', 'δ falls with the root of the frequency. The program uses copper. So at high frequencies only a thin skin of a wire carries current, and a thin metal wall stops a wave.'], code: r`from math import pi, sqrt
for f in [50, 1e6, 1e9]:
    d = 1 / sqrt(pi * f * 4e-7 * pi * 5.8e7)
    print(f"{f:.0e} Hz: {d * 1e6:.3g} um")`, lang: 'py', out: '5e+01 Hz: 9.35e+03 um\n1e+06 Hz: 66.1 um\n1e+09 Hz: 2.09 um\n' },
    { h: 'Straight on a border', p: ['A wave comes from material 1 and meets material 2. E and H along the surface must be equal on both sides. This is possible only if a part is reflected: Γ = (η₂ - η₁)/(η₂ + η₁). The transmitted field is T = 1 + Γ times the incoming one. The reflected power is |Γ|².', 'Example: from air into glass with ε_r = 2.25. η₂ = η₁/1.5. Γ = (1 - 1.5)/(1 + 1.5) = -0.2. So 4% of the power is reflected.'] },
    { h: 'At an angle', p: ['Snell: n₁ sin θ₁ = n₂ sin θ₂, with n = √ε_r and the angles measured from the perpendicular. From dense to thin material the ray bends away. If sin θ₁ > n₂/n₁, there is no angle θ₂, and everything is reflected. This is total reflection. For glass with n = 1.5 to air the critical angle is 41.8°.', 'At the Brewster angle, tan θ = n₂/n₁, a wave with E in the plane of the two rays is not reflected at all.'] },
    { h: 'Polarisation and group speed', p: ['Polarisation says how the tip of E moves. If E_x and E_y are in step, it moves on a line: linear. If they are equally large and 90° apart, it moves on a circle. All other cases are elliptical.', 'The phase speed ω/β is the speed of the peaks. A signal and its energy travel with the group speed dω/dβ. In empty space both are c.'] },
  ],
  words: [['plane wave', 'the field is equal on planes across the travel'], ['β', '2π/λ, the phase per metre'], ['η', 'E/H of the material, 377 Ω in vacuum'], ['skin depth δ', 'the depth where the field is 1/e'], ['Γ', 'reflected E divided by incoming E'], ['critical angle', 'above it everything is reflected'], ['polarisation', 'the way that the tip of E moves'], ['group speed', 'dω/dβ, the speed of the signal']],
  ask: [['What is the speed of a wave in a material with ε_r = 9 and μ_r = 1?', '10⁸ m/s.'], ['The frequency becomes 4 times as large. What happens to the skin depth?', 'It halves.'], ['E = 2 cos(ωt + βz) x̂. In which direction does the wave travel?', 'To -z.']],
},
txlines: {
  parts: [
    { h: 'When a wire is long', p: ['In a normal circuit the voltage is the same along a whole wire. But a wave needs time. At 1 GHz the wavelength is 30 cm in air. On a cable of this length the voltage has peaks and zeros at different places at the same moment. Then the cable must be treated as a transmission line.', 'Each metre of the line has an inductance L and a capacitance C. In this guide losses are left out.'] },
    { h: 'The characteristic impedance', p: ['A wave that runs in one direction charges the capacitance of each new piece through its inductance. The ratio V/I of this wave is Z₀ = √(L/C), and its speed is v = 1/√(LC). Z₀ is a real number, often 50 or 75 Ω. It does not depend on the length. It is not a resistance that becomes hot.', 'Example: L = 0.3 µH/m and C = 120 pF/m give Z₀ = √2500 = 50 Ω and v = 1.67 × 10⁸ m/s.'] },
    { h: 'Reflection at the load', p: ['At the end V/I must be Z_L. If Z_L is not Z₀, the incoming wave alone cannot satisfy this. So a second wave runs back. Its ratio to the first one is Γ = (Z_L - Z₀)/(Z_L + Z₀).', 'Short circuit: Γ = -1. Open end: Γ = 1. Matched load, Z_L = Z₀: Γ = 0, and all power is taken. The reflected share of the power is |Γ|².'] },
    { h: 'Standing waves', p: ['Both waves add up. At some places they help each other, and the voltage is V⁺(1 + |Γ|). At others they work against each other, and it is V⁺(1 - |Γ|). Two maxima are λ/2 apart. From a maximum to the next minimum it is λ/4.', 'The ratio is the VSWR = (1 + |Γ|)/(1 - |Γ|). It is always at least 1. Example: Z₀ = 50 Ω and Z_L = 150 Ω. Γ = 0.5, VSWR = 3, and 25% of the power comes back.'], pic: r`   |V|
   1.5 |   _         _         _
       |  / \       / \       / \
       | /   \     /   \     /   \
   0.5 |/     \___/     \___/     \_
       +-------------------------------
           <-- λ/2 -->` },
    { h: 'The impedance changes along the line', p: ['At the distance l from the load the line looks like Z_in = Z₀(Z_L + jZ₀ tan βl)/(Z₀ + jZ_L tan βl), with βl = 2πl/λ.', 'Two cases are easy. For l = λ/2 the tangent is 0, and Z_in = Z_L. For l = λ/4 it is infinite, and Z_in = Z₀²/Z_L. So an open end looks like a short circuit from there.', 'The program uses Z₀ = 50 and Z_L = 150 at 0, λ/8, λ/4 and λ/2.'], code: r`from cmath import tan, pi
def Zin(x, Z0=50, ZL=150):       # x = length / wavelength
    t = tan(2 * pi * x)
    return Z0 * (ZL + 1j*Z0*t) / (Z0 + 1j*ZL*t)
for x in [0, 0.125, 0.25, 0.5]:
    z = Zin(x); print(x, round(z.real, 1), round(z.imag, 1) + 0)`, lang: 'py', out: '0 150.0 0.0\n0.125 30.0 -40.0\n0.25 16.7 0.0\n0.5 150.0 0.0\n' },
    { h: 'Matching', p: ['A quarter-wave piece can join two different resistances. With its own impedance Z it turns Z_L into Z²/Z_L. This must be Z₀, so Z = √(Z₀Z_L). To join 75 Ω and 300 Ω, take Z = 150 Ω. It works exactly only at one frequency.', 'Short pieces of line with a shorted or open end are called stubs. A shorted one has jZ₀ tan βl. Up to λ/4 it acts like a coil.'] },
    { h: 'Smith chart and S-parameters', p: ['The Smith chart is a map of Γ. The middle is Γ = 0, matched. The left end is the short circuit, and the right end the open one. Moving along the line by λ/2 is one full turn. Towards the generator means with the clock.', 'S-parameters describe a part by waves. S₁₁ is the reflection at port 1, and S₂₁ is the transmission from 1 to 2, with matched ports. Without losses |S₁₁|² + |S₂₁|² = 1, because no power disappears.'] },
  ],
  words: [['characteristic impedance Z₀', 'V/I of a wave in one direction'], ['reflection coefficient Γ', 'wave back divided by wave forward'], ['matched', 'Z_L = Z₀, nothing comes back'], ['VSWR', 'largest voltage divided by smallest voltage'], ['quarter-wave transformer', 'a piece of λ/4 that joins two resistances'], ['stub', 'a short line with a shorted or open end'], ['Smith chart', 'a map of the reflection coefficient']],
  ask: [['Z₀ = 50 Ω and Z_L = 50 Ω. What are Γ and the VSWR?', '0 and 1.'], ['A λ/4 line with 100 Ω ends in 400 Ω. What is the input resistance?', '10,000/400 = 25 Ω.'], ['|Γ| = 0.2. Which share of the power is reflected?', '4%.']],
},
waveguides: {
  parts: [
    { h: 'A pipe for waves', p: ['At several GHz a cable loses much power, mainly in its thin inner conductor and its insulation. A hollow metal pipe has neither. The wave travels in the air inside and is reflected again and again by the walls. Radar stations use such waveguides.', 'The surprise: the pipe carries nothing below a certain frequency. We will see why.'] },
    { h: 'Half waves must fit', p: ['At a metal wall the part of E along the wall must be 0. So between two walls only whole numbers of half waves fit, as on a guitar string. In a pipe with the inner sizes a and b, m half waves fit across a and n across b. Each pair (m, n) is a mode.', 'The wave has the total phase constant ω/c. The parts across the pipe are mπ/a and nπ/b. For travelling along the pipe is left β² = (ω/c)² - (mπ/a)² - (nπ/b)². If this is negative, the wave cannot travel.', 'The limit β = 0 gives the cut-off frequency f_c = (c/2)√((m/a)² + (n/b)²).'], pic: r`   E across the width a, mode m = 1 and m = 2

   |     ___     |      |  __         |
   |   /     \   |      | /  \        |
   | /         \ |      |/----\----/--|
   |/           \|      |      \__/   |
   0             a      0             a` },
    { h: 'TE and TM', p: ['A wave with E and H both across the pipe, TEM, needs two conductors. So it cannot exist in a hollow pipe. In TE modes E is only across, and H also has a part along the pipe. In TM modes it is the other way.', 'For TE one of the numbers m, n may be 0. For TM both must be at least 1. So the lowest mode is TE₁₀ if a > b, with f_c = c/(2a).', 'The program lists the cut-offs for a = 5 cm and b = 2 cm. Between 3 and 6 GHz only one mode travels. This range is used, because several modes would arrive at different times.'], code: r`a, b, c = 0.05, 0.02, 3e8
f = {}
for m in range(4):
    for n in range(2):
        if m + n: f[m, n] = c/2 * ((m/a)**2 + (n/b)**2)**0.5
for k in sorted(f, key=f.get)[:4]:
    print(k, round(f[k] / 1e9, 2), "GHz")`, lang: 'py', out: '(1, 0) 3.0 GHz\n(2, 0) 6.0 GHz\n(0, 1) 7.5 GHz\n(1, 1) 8.08 GHz\n' },
    { h: 'Speeds in the pipe', p: ['Put F = √(1 - (f_c/f)²). Then β = (ω/c)F. So the wavelength along the pipe is λ_g = λ/F, longer than in air. The phase speed is v_p = c/F, larger than c. The energy travels with the group speed v_g = cF, smaller than c, because the wave goes zigzag. The product v_p v_g is c².', 'No signal is faster than light. v_p only describes where a peak of the pattern is.', 'Example: a = 5 cm, f = 5 GHz. f_c/f = 0.6 and F = 0.8. v_g = 2.4 × 10⁸ m/s and λ_g = 6/0.8 = 7.5 cm.'] },
    { h: 'Resonators', p: ['If the pipe is closed at both ends with the distance d, half waves must also fit along it. Then only certain frequencies exist: f = (c/2)√((m/a)² + (n/b)² + (p/d)²). Such a box works like a very good LC circuit.'] },
    { h: 'Optical fibres', p: ['A fibre has a core of glass with the refractive index n₁ and a coat with a slightly smaller n₂. Light that meets the border at a flat angle is totally reflected and stays inside.', 'Light may enter the end only inside a cone. The numerical aperture is NA = √(n₁² - n₂²) = sin of the largest entry angle from air. Example: 1.48 and 1.46 give NA = √0.0588 = 0.24, so 14°.'] },
    { h: 'One mode or many', p: ['In a thick core light can take many ways with different lengths. A short pulse arrives spread out, and this limits the bit rate. The number V = (2πr/λ)NA decides, with the core radius r. If V < 2.405, only one mode exists.', 'In the example with λ = 1.55 µm, a radius of 2 µm gives V = 1.97, one mode. A radius of 4 µm gives 3.9, so several modes.'] },
  ],
  words: [['mode', 'one allowed pattern of the field'], ['cut-off frequency', 'below it a mode cannot travel'], ['TE, TM', 'no E or no H along the pipe'], ['guide wavelength λ_g', 'the wavelength along the pipe'], ['group speed', 'the speed of the energy, cF'], ['numerical aperture', 'sine of the largest entry angle of a fibre'], ['single-mode fibre', 'a thin core with V < 2.405']],
  ask: [['A pipe has a = 3 cm and is filled with air. What is the cut-off of TE₁₀?', '5 GHz.'], ['f_c = 4 GHz. Does a wave with 3 GHz travel in this mode?', 'No, it is below the cut-off.'], ['F = 0.6. What are v_g and v_p?', '1.8 × 10⁸ and 5 × 10⁸ m/s.']],
},
antennas: {
  parts: [
    { h: 'From the cable into space', p: ['On a cable the wave is held between two conductors. An antenna lets it go. At the source it looks like a resistor: it takes power and gives nothing back, because the power is radiated. The value of this resistor is the radiation resistance.', 'In a far receiver the same kind of antenna does the opposite. It catches a little of the power that passes.'] },
    { h: 'Directivity and gain', p: ['Imagine an antenna that sends equally in all directions. It is called isotropic and cannot be built, but it is a good measure. With the power P the power density at the distance r is P/(4πr²), because 4πr² is the area of the sphere.', 'Real antennas prefer some directions. The directivity D says how many times stronger the best direction is than this average. The gain is G = efficiency × D. An antenna does not create power. What is more in one direction is missing in another.', 'So S = P_t G_t/(4πr²). Example: 5 W and G = 12 give at 2 km 60/(4π × 4 × 10⁶) = 1.19 µW/m².'] },
    { h: 'Directivity from a pattern', p: ['Let U(θ, φ) be the radiated power per solid angle. The average of U is ∫U dΩ/(4π), with dΩ = sin θ dθ dφ. So D = 4πU_max/∫U dΩ.', 'Example: U = cos²θ in the upper half, and 0 below. ∫U dΩ = 2π∫cos²θ sin θ dθ from 0 to π/2 = 2π/3. So D = 4π/(2π/3) = 6. The program checks it.'], code: r`from math import sin, cos, pi
n = 10000; h = (pi / 2) / n
total = sum(2 * pi * cos(t)**2 * sin(t) * h
            for t in ((k + 0.5) * h for k in range(n)))
print(round(4 * pi * 1 / total, 3))`, lang: 'py', out: '6.0\n' },
    { h: 'Dipole and monopole', p: ['A dipole is a wire that is fed in the middle. If its length l is much shorter than λ, the radiation resistance is 80π²(l/λ)², which is very small. Then most of the power heats the wire. So antennas are usually about as long as λ/2. The half-wave dipole has 73 Ω and D = 1.64.', 'A quarter-wave rod above a conducting ground is a monopole. The ground acts like a mirror, so the field above is that of a half-wave dipole. But only the upper half is radiated. So the resistance is half, 36.5 Ω, and D is twice as large, 3.28.'], pic: r`   dipole λ/2           monopole λ/4

       |
       |                     |
     o                       |
     o                  ___o_|______ ground
       |                     :
       |                     :  mirror image` },
    { h: 'The receiver: formula of Friis', p: ['A receiving antenna takes power from the area A_e = G_r λ²/(4π), its effective area. Multiply with the power density: P_r = P_t G_t G_r (λ/(4πr))².', 'Example: P_t = 2 W, both gains 50, λ = 0.1 m, r = 5 km. λ/(4πr) = 1.59 × 10⁻⁶. P_r = 2 × 2500 × 2.53 × 10⁻¹² = 12.7 nW. All gains are ratios and not dB. Twice the distance gives a quarter of the power, -6 dB.', 'A dish with the diameter d has G = η(πd/λ)², where η is the share of the area that is used well.'] },
    { h: 'Arrays', p: ['Several equal antennas in a line add their waves. In the direction θ, measured from the line, the phase between neighbours is ψ = βd cos θ + α. d is the distance and α the phase step of the supply. Where ψ = 0, all waves add up.', 'With α = 0 this is at θ = 90°, across the line: broadside. With α = -βd it is at θ = 0, along the line: end-fire. So a beam can be turned without moving anything, only by changing α.', 'The sum of N waves has the size |sin(Nψ/2)/sin(ψ/2)|. It is 0 first at ψ = 2π/N. For N = 4, d = λ/2 and α = 0 this means π cos θ = π/2, so θ = 60°.'] },
    { h: 'Near and far', p: ['Close to an antenna there are strong fields that do not travel away. Near a small dipole they fall with 1/r³ and 1/r². The radiated field falls only with 1/r, so at a distance only this one is left. The far field begins at about 2d²/λ, with the largest size d of the antenna. All formulas above are for the far field.'] },
  ],
  words: [['isotropic', 'sends equally in all directions, exists only on paper'], ['directivity D', 'best direction divided by the average'], ['gain G', 'efficiency × D'], ['radiation resistance', 'the resistor that stands for the radiated power'], ['effective area', 'the area from which a receiver takes power'], ['broadside, end-fire', 'beam across or along the line of an array'], ['far field', 'where the field falls with 1/r']],
  ask: [['D = 20 and the efficiency is 90%. What is the gain?', '18.'], ['At 1 km a receiver gets 8 nW. What does it get at 2 km?', '2 nW.'], ['Why has a monopole twice the directivity of a dipole?', 'It radiates only into the upper half.']],
},
};
