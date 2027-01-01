import type { Easy } from './easy';
const r = String.raw;
export const EASY_DEV: Record<string, Easy> = {
bands: {
  parts: [
    { h: 'Conductor, insulator, semiconductor', p: ['Copper conducts well, glass hardly at all. Silicon lies in between, and its conduction can be changed by a factor of many thousands. All of electronics is built on this. To understand it we must ask which electrons are free to move.'] },
    { h: 'Bands and the gap', p: ['In a single atom an electron can have only certain energies. In a crystal with very many atoms, these levels spread into bands. The highest band that is filled at very low temperature is the valence band. The next one above it is the conduction band. No energies are possible between them. This is the band gap E_g.', 'A completely full band carries no current, because no electron finds a free place. An empty band carries none either. In silicon E_g is about 1.1 eV. One electronvolt, eV, is the energy that an electron gains through 1 V.', 'At room temperature a few electrons get enough heat energy to jump into the conduction band. In an insulator the gap is so large that practically none do.'], pic: r`   energy
    ^   ------------------- E_C
    |   conduction band: few electrons
    |   - - - - - - - - - - E_F (n-type)
    |                       gap 1.1 eV
    |   . . . . . . . . . . middle
    |   ------------------- E_V
    |   valence band: few holes` },
    { h: 'Electrons and holes', p: ['An electron that jumps up leaves an empty place in the valence band, a hole. A neighbouring electron can move into it, and then the hole is at the neighbour. So the hole moves like a particle with a positive charge. Both electrons and holes carry current.', 'Let n and p be their numbers per cm³. In pure silicon every jump creates one of each, so n = p = nᵢ. At room temperature nᵢ is about 1.5 × 10¹⁰ per cm³. This is very little compared with 5 × 10²² atoms per cm³. It grows fast with the temperature and roughly doubles every 10 °C.'] },
    { h: 'Doping', p: ['Replace a few silicon atoms by other atoms. Phosphorus has five outer electrons, but only four are needed for the bonds. The fifth is almost free. Such an atom is called a donor, and the silicon becomes n-type. Boron has only three outer electrons, so a hole appears. It is an acceptor, and the silicon becomes p-type.', 'N_D donors per cm³ give n ≈ N_D, if N_D is much larger than nᵢ. If donors and acceptors are both present, they cancel: n ≈ N_D - N_A.', 'The crystal stays neutral. The donor atoms have lost an electron and remain as fixed positive ions.'] },
    { h: 'The law n × p = nᵢ²', p: ['In equilibrium, pairs are created and vanish at the same rate. More electrons mean that holes find a partner faster, so there are fewer holes. The product always stays n × p = nᵢ².', 'Example: N_D = 2 × 10¹⁶. Then n = 2 × 10¹⁶ and p = 2.25 × 10²⁰ / (2 × 10¹⁶) = 11,250 per cm³. Electrons are the majority carriers here, and holes the minority carriers.', 'If the doping is not much larger than nᵢ, use the exact solution n = d/2 + √((d/2)² + nᵢ²) with d = N_D - N_A. For d = 8 and nᵢ = 3 (in units of 10¹⁰) this is 4 + 5 = 9, and p = 1.'], code: r`from math import sqrt
def carriers(d, ni):           # d = N_D - N_A
    n = d / 2 + sqrt((d / 2) ** 2 + ni ** 2)
    return n, ni ** 2 / n
print(carriers(8, 3))`, lang: 'py', out: '(9.0, 1.0)\n' },
    { h: 'The Fermi level', p: ['The Fermi level E_F is the energy at which a state would be occupied with the probability 1/2. In pure silicon it lies almost in the middle of the gap, at Eᵢ. Many electrons in the conduction band mean that E_F lies higher.', 'Exactly: E_F - Eᵢ = kT ln(n/nᵢ), with kT = 0.026 eV at room temperature. For n = 2 × 10¹⁶ this is 0.026 × 14.1 = 0.37 eV. Ten times more doping moves E_F by 0.026 × ln 10 = 0.06 eV. In p-type silicon it lies below the middle by kT ln(p/nᵢ).', 'In equilibrium E_F has the same height everywhere in a device. This rule will explain the p-n junction.'] },
    { h: 'Direct and indirect gap', p: ['When an electron falls back into a hole, the energy E_g becomes free. In gallium arsenide, GaAs, it can leave directly as light. This is a direct gap. In silicon the electron must also change its momentum, and needs the help of a vibration of the lattice. This indirect gap makes light very unlikely, and the energy becomes heat. So LEDs are not made of silicon.'] },
  ],
  words: [['band gap E_g', 'the energy between valence and conduction band'], ['hole', 'a missing electron, acts like a positive charge'], ['nᵢ', 'electrons per cm³ in pure material'], ['donor', 'gives an electron, n-type'], ['acceptor', 'gives a hole, p-type'], ['majority carriers', 'the kind that is present in large number'], ['Fermi level', 'occupied with the probability 1/2']],
  ask: [['nᵢ = 10¹⁰ and N_D = 10¹⁶ per cm³. What is p?', '10²⁰ / 10¹⁶ = 10⁴ per cm³.'], ['Silicon has N_A = 6 × 10¹⁵ and N_D = 10¹⁵ per cm³. Which type is it, and how many majority carriers are there?', 'p-type, with p = 5 × 10¹⁵ per cm³.'], ['Does E_F go up or down if more donors are added?', 'Up.']],
},
transport: {
  parts: [
    { h: 'Two reasons to move', p: ['Electrons and holes in a crystal move about quickly and at random. On average this gives no current. A current appears for two reasons: an electric field pushes the charges, or their number is different from place to place.', 'The first is called drift and the second diffusion. In a diode both are present at the same time and work against each other.'] },
    { h: 'Drift and mobility', p: ['A field E accelerates a carrier, but it soon collides with the lattice or a foreign atom. So it gets an average speed v = μE. μ is the mobility, in cm²/Vs. In silicon electrons have about 1350 and holes about 480 at low doping. More doping and, at usual doping, a higher temperature make μ smaller.', 'In one second, all carriers within the distance v pass a cross-section. So the current per area is J = q n v = q n μ E. Electrons and holes both contribute: J = σE with σ = q(nμₙ + pμₚ). In doped silicon only the majority matters.', 'At very high fields v no longer grows and stays near 10⁷ cm/s.'] },
    { h: 'Example: a bar of silicon', p: ['N_D = 5 × 10¹⁵ per cm³ and μₙ = 1250 cm²/Vs. σ = 1.6 × 10⁻¹⁹ × 5 × 10¹⁵ × 1250 = 1 S/cm, so ρ = 1 Ω cm.', 'A bar of 1 cm length and 0.01 cm² cross-section has R = ρ × length / area = 100 Ω. With 5 V, 50 mA flow, and the electrons drift with 1250 × 5 = 6250 cm/s.'], code: r`q = 1.6e-19
sigma = q * 5e15 * 1250
R = 1 / sigma * 1 / 0.01
print(round(sigma, 3), round(R, 1), round(5 / R * 1000, 1))`, lang: 'py', out: '1.0 100.0 50.0\n' },
    { h: 'Diffusion', p: ['If there are more electrons on the left than on the right, more of them cross a border from left to right than back, only by their random motion. The flow is proportional to the slope dn/dx, and it goes from many to few.', 'With the charges this gives Jₙ = qDₙ dn/dx for electrons and Jₚ = -qDₚ dp/dx for holes. The signs differ because the charges do. D is the diffusion constant, in cm²/s.', 'Example: n falls evenly from 10¹⁶ to 0 over 5 µm = 5 × 10⁻⁴ cm. The slope is 2 × 10¹⁹ per cm⁴. With D = 36 the current density has the size 1.6 × 10⁻¹⁹ × 36 × 2 × 10¹⁹ = 115 A/cm².'] },
    { h: 'The relation of Einstein', p: ['Mobility and diffusion have the same cause, the random motion with its collisions. So they are connected: D/μ = kT/q, about 0.026 V at room temperature. μ = 1350 gives D = 35 cm²/s.', 'In equilibrium no current flows. If the doping is uneven, diffusion moves electrons, and the charge that they leave behind builds up a field. The field grows until drift and diffusion cancel exactly.'] },
    { h: 'Recombination', p: ['Light can create extra pairs of electrons and holes. They vanish again when an electron falls into a hole. This is called recombination. The mean time until then is the life time τ of the minority carriers.', 'If the light is switched off, the extra number falls as Δp(t) = Δp(0) e^(-t/τ). If the light creates G pairs per cm³ and second all the time, creation and loss balance: Δp = Gτ. This is for a small disturbance, in which the majority hardly changes.'] },
    { h: 'The diffusion length', p: ['If extra carriers are supplied at one end of a long bar, they diffuse into it and vanish on the way. Their number falls as Δp(x) = Δp(0) e^(-x/L), with the diffusion length L = √(Dτ). This is the mean distance that they travel.', 'With D = 36 cm²/s and τ = 1 µs, L = √(36 × 10⁻⁶) = 6 × 10⁻³ cm = 60 µm. The base of a transistor must be much thinner than this.'] },
  ],
  words: [['drift', 'motion caused by a field'], ['diffusion', 'motion from many to few'], ['mobility μ', 'drift speed per field'], ['conductivity σ', 'q(nμₙ + pμₚ)'], ['recombination', 'an electron and a hole vanish together'], ['life time τ', 'the mean time until recombination'], ['diffusion length L', '√(Dτ)']],
  ask: [['μ = 1000 cm²/Vs. What is D at room temperature?', '1000 × 0.026 = 26 cm²/s.'], ['G = 10¹⁹ pairs per cm³ and second, τ = 5 µs. What is Δp after a long time?', '5 × 10¹³ per cm³.'], ['Which way do electrons diffuse if there are more of them on the right?', 'To the left.']],
},
pnjunction: {
  parts: [
    { h: 'Where p meets n', p: ['Take one crystal that is p-type on the left and n-type on the right. There are many holes on the left and many electrons on the right. Both diffuse to the other side and vanish there by recombination.', 'Near the border no free carriers are left. But the fixed ions remain: negative acceptors on the p side and positive donors on the n side. This zone is called the depletion region. The ions make a field that points from n to p. It pushes electrons and holes back.', 'The zone grows until drift and diffusion cancel. Then no current flows.'], pic: r`      p side      |  depletion  |     n side
   holes  o o o o | - - -|+ + + | * * * electrons
   o o o o o o o  | - - -|+ + + |  * * * * *
                  |  <-- field  |` },
    { h: 'The built-in voltage', p: ['In equilibrium the Fermi level has the same height everywhere. In the n side it lies kT ln(N_D/nᵢ) above the middle of the gap, in the p side kT ln(N_A/nᵢ) below it. So the bands must bend by the sum of the two.', 'This gives V_bi = V_T ln(N_A N_D / nᵢ²) with V_T = kT/q = 0.026 V. Example: N_A = 10¹⁷, N_D = 10¹⁶ and nᵢ = 1.5 × 10¹⁰ give 0.026 × 29.1 = 0.76 V.', 'This voltage cannot be used as a battery. The contacts to the metal have voltages too, and round the loop all cancel.'] },
    { h: 'The width', p: ['The charges on both sides are equal: N_A x_p = N_D x_n. So the zone reaches mostly into the side with less doping.', 'From the charges follow the field and the voltage. The result is W = √((2ε/q)(1/N_A + 1/N_D)(V_bi + V_R)), where V_R is the voltage applied in reverse. The largest field is at the border, E = 2(V_bi + V_R)/W.', 'For the example W is 0.33 µm, of which 10/11 lie in the n side. Remember the proportion W ~ √(V_bi + V_R). The zone acts as a capacitor with C = εA/W, so C falls when the reverse voltage grows.'], code: r`from math import log, sqrt
q, eps = 1.6e-19, 1.036e-12      # eps in F/cm
NA, ND, ni = 1e17, 1e16, 1.5e10
Vbi = 0.026 * log(NA * ND / ni ** 2)
W = sqrt(2 * eps / q * (1 / NA + 1 / ND) * Vbi)
print(round(Vbi, 2), round(W * 1e4, 2), round(2 * Vbi / W))`, lang: 'py', out: '0.76 0.33 46111\n' },
    { h: 'One direction only', p: ['Connect plus to p and minus to n. This forward voltage V lowers the wall from V_bi to V_bi - V. The number of carriers that can cross it grows exponentially. In reverse the wall becomes higher, and only the few minority carriers flow.', 'Both cases are in one equation: I = I_S (e^(V/V_T) - 1). I_S is a tiny current that depends on the doping and grows quickly with the temperature.', 'For V much larger than V_T, a factor of 10 in the current needs only 0.026 × ln 10 = 60 mV more. That is why the forward voltage of a silicon diode is always near 0.7 V. At constant current it falls by about 2 mV per °C.'] },
    { h: 'The diode for small changes', p: ['If a diode carries the current I, a small change of the voltage changes the current by the slope dI/dV = I/V_T. So for small signals it acts like a resistor r = V_T/I. At 1 mA this is 26 Ω.'] },
    { h: 'Breakdown', p: ['At a large reverse voltage the current suddenly rises. There are two mechanisms. With heavy doping the zone is very thin, and electrons pass directly through the wall by tunnelling. This is the Zener effect. It occurs below about 5 V, and its voltage falls with the temperature.', 'With lighter doping, the field accelerates carriers so much that they knock new pairs out of the lattice, and these do the same. This is an avalanche. It occurs above about 6 V, and its voltage grows with the temperature.', 'Breakdown does not damage the diode as long as it does not become too hot. A Zener diode is used in this region, because its voltage hardly depends on the current.'] },
  ],
  words: [['depletion region', 'the zone without free carriers'], ['V_bi', 'the built-in voltage'], ['forward', 'plus at the p side, the wall becomes lower'], ['reverse', 'plus at the n side, the wall becomes higher'], ['I_S', 'the saturation current'], ['Zener effect', 'tunnelling through a thin zone'], ['avalanche', 'fast carriers create new pairs']],
  ask: [['N_A = 10¹⁸ and N_D = 10¹⁶. Into which side does the zone mostly reach?', 'Into the n side, which is doped less.'], ['A diode carries 1 mA at 0.65 V. About which voltage gives 10 mA?', '0.71 V, which is 60 mV more.'], ['V_bi + V_R becomes 4 times as large. What happens to the capacitance?', 'W doubles, so C becomes half.']],
},
bjt: {
  parts: [
    { h: 'A current that can be steered', p: ['We want a part in which a small signal controls a large current. In a reverse-biased p-n junction almost no current flows, because there are almost no minority carriers. But if someone supplied minority carriers near it, the field would pull all of them across.', 'The bipolar transistor does this. A second junction, very close by, supplies them.'] },
    { h: 'How it works', p: ['An npn transistor has an n-type emitter, a thin p-type base and an n-type collector. The base-emitter junction is forward, so electrons flow from the emitter into the base. The base-collector junction is reverse.', 'In the base the electrons are minority carriers. They diffuse across. Because the base is much thinner than their diffusion length, nearly all arrive at the collector junction, and the field there pulls them into the collector.', 'Only a few are lost: some recombine in the base, and some holes flow back into the emitter. These losses are the base current. To keep them small, the base is thin and lightly doped, and the emitter is doped very heavily.'], pic: r`    emitter      base     collector
      n+           p          n
   ---->-------->--|-->------------> electrons
    99 of 100 arrive       reverse field
                |
               base current: the lost 1` },
    { h: 'α and β', p: ['KCL gives I_E = I_C + I_B. Define α = I_C/I_E, a little below 1, and β = I_C/I_B. From I_B = (1 - α)I_E follows β = α/(1 - α), and back α = β/(β + 1).', 'α = 0.99 gives β = 99, and α = 0.995 gives 199. So a tiny change of α changes β a lot. That is why β differs strongly between two transistors of the same type.', 'With I_B = 20 µA and β = 150, I_C = 3 mA and I_E = 3.02 mA.'] },
    { h: 'Four modes', p: ['Each junction can be forward or reverse, so there are four modes. Base-emitter forward and base-collector reverse: active. Here I_C = βI_B, and the transistor amplifies.', 'Both forward: saturation. The collector can no longer take all electrons. V_CE is only about 0.2 V, and I_C is smaller than βI_B. The transistor acts like a closed switch. Both reverse: cut-off, an open switch. The fourth mode, inverse active, is rarely used.'] },
    { h: 'Active or saturated?', p: ['Assume that the transistor is active, compute I_C = βI_B and then V_CE. If V_CE would be below 0.2 V, the assumption was wrong, and it is saturated.', 'Example: V_CC = 5 V, R_C = 1 kΩ, the emitter at ground, β = 150. With I_B = 10 µA, I_C = 1.5 mA and V_CE = 3.5 V: active. With I_B = 100 µA, βI_B would be 15 mA, but at most (5 - 0.2)/1 kΩ = 4.8 mA can flow. So it is saturated, with I_C = 4.8 mA.'], code: r`VCC, RC, beta = 5, 1, 150       # V, kOhm
for IB in [0.01, 0.1]:          # mA
    IC = beta * IB
    VCE = VCC - IC * RC
    if VCE < 0.2:
        VCE = 0.2
        IC = (VCC - VCE) / RC
        print('saturated', round(IC, 2), VCE)
    else:
        print('active', IC, VCE)`, lang: 'py', out: 'active 1.5 3.5\nsaturated 4.8 0.2\n' },
    { h: 'The exponential law and the Early effect', p: ['In the active mode I_C = I_S e^(V_BE/V_T), as in a diode. So 60 mV more at the base give ten times the current.', 'If V_CE grows, the depletion zone of the collector becomes wider and takes a part of the base. The base becomes thinner, and I_C rises slightly. This is the Early effect: I_C = I_S e^(V_BE/V_T) (1 + V_CE/V_A). V_A, the Early voltage, is often 50 to 100 V. Seen from outside, the collector has the output resistance r_o = V_A/I_C. With 80 V and 2 mA this is 40 kΩ.'] },
  ],
  words: [['emitter', 'supplies the carriers, doped very heavily'], ['base', 'thin and lightly doped'], ['collector', 'collects the carriers'], ['β', 'I_C/I_B in the active mode'], ['saturation', 'both junctions forward, a closed switch'], ['cut-off', 'both junctions reverse, an open switch'], ['Early effect', 'the base becomes thinner when V_CE grows']],
  ask: [['α = 0.98. What is β?', '0.98/0.02 = 49.'], ['I_C = 4 mA and β = 100. What is I_E?', '4 + 0.04 = 4.04 mA.'], ['V_CC = 10 V, R_C = 2 kΩ and βI_B = 3 mA, with the emitter at ground. Is it active?', 'Yes. V_CE = 10 - 6 = 4 V.']],
},
moscap: {
  parts: [
    { h: 'Changing silicon with a voltage', p: ['Doping fixes forever whether silicon is n-type or p-type. But a thin layer at the surface can be changed by a voltage, and changed back again. This is the idea behind the MOSFET and so behind almost every chip.', 'A MOS capacitor consists of a metal plate, called the gate, a thin layer of oxide, which is an insulator, and the semiconductor. We take p-type silicon.'] },
    { h: 'Three states', p: ['Negative gate voltage: holes are pulled to the surface. This is accumulation.', 'Small positive voltage: holes are pushed away. The fixed negative acceptors remain, and a depletion zone appears, as in a p-n junction.', 'Larger positive voltage: now electrons gather at the surface in a very thin layer. There are more electrons than holes there, so the surface behaves like n-type silicon. This is inversion.'], pic: r`   gate < 0         gate > 0        gate >> 0
   =========        =========       =========
   oxide            oxide           oxide
   + + + + +        - - - - -       e e e e e
   + holes +        - fixed -       - - - - -
   +       +        + + + + +       + + + + +
   accumulation     depletion       inversion` },
    { h: 'The capacitance', p: ['The oxide is a plate capacitor with C_ox = ε_ox/t_ox per area. ε_ox is 3.45 × 10⁻¹³ F/cm, and t_ox is the thickness. For 5 nm = 5 × 10⁻⁷ cm this is 6.9 × 10⁻⁷ F/cm². A thinner oxide gives more capacitance.', 'In depletion the zone acts as a second capacitor ε_s/W in series. So the total becomes smaller.'] },
    { h: 'When does inversion begin?', p: ['Let φ_F = V_T ln(N_A/nᵢ) be the distance of the Fermi level from the middle of the gap, in volts. Here V_T is kT/q = 0.026 V. To make the surface as strongly n-type as the inside is p-type, the bands at the surface must bend by 2φ_F. This is taken as the beginning of strong inversion.', 'For N_A = 10¹⁷, φ_F = 0.026 × 15.7 = 0.41 V.'] },
    { h: 'The threshold voltage', p: ['The gate voltage at this point is the threshold voltage. It has three parts. First the flat-band voltage V_FB, which removes the bending that exists without any voltage. It comes from the different materials and from charges in the oxide. Then 2φ_F for the silicon. Then the voltage across the oxide, Q_dep/C_ox. Q_dep = √(2ε_s q N_A 2φ_F) is the charge of the depletion zone per area.', 'So V_T = V_FB + 2φ_F + Q_dep/C_ox. Note that V_T here means the threshold, and not kT/q.', 'The program computes it for N_A = 10¹⁷, t_ox = 5 nm and V_FB = -0.95 V.'], code: r`from math import log, sqrt
q, es, NA = 1.6e-19, 1.036e-12, 1e17
Cox = 3.45e-13 / 5e-7
phi = 0.026 * log(NA / 1.5e10)
Qdep = sqrt(2 * es * q * NA * 2 * phi)
print(round(phi, 2), round(Qdep / Cox, 2))
print(round(-0.95 + 2 * phi + Qdep / Cox, 2))`, lang: 'py', out: '0.41 0.24\n0.11\n' },
    { h: 'What changes the threshold?', p: ['More acceptors make φ_F and Q_dep larger, so V_T rises. A thicker oxide makes C_ox smaller, so Q_dep/C_ox and V_T rise. Positive charge in the oxide already attracts electrons. It lowers V_FB by Q_ox/C_ox and so V_T too.', 'Beyond the threshold, each further volt goes into the electron layer: the charge per area is C_ox(V_G - V_T).'] },
    { h: 'The C-V curve', p: ['Measure the capacitance with a small alternating voltage and change V_G slowly. For p-type silicon the curve starts at C_ox in accumulation and falls in depletion.', 'In inversion it depends on the frequency. At a low frequency the electrons in the layer can follow. They are right below the oxide, so C returns to C_ox. At a high frequency new electrons are created too slowly to follow, and C stays at its lowest value.'], pic: r`    C
   Cox |-----.                 .---- low f
       |      \               /
       |       \             /
       |        \           /
       |         '---------+-------- high f
       +-------------------|---------> V_G
        accumul.   depl.  V_T  inversion` },
  ],
  words: [['gate', 'the metal plate on the oxide'], ['accumulation', 'majority carriers gather at the surface'], ['depletion', 'the surface has no free carriers'], ['inversion', 'minority carriers form a layer at the surface'], ['C_ox', 'the capacitance of the oxide per area'], ['φ_F', 'the distance of the Fermi level from the middle'], ['threshold voltage', 'the gate voltage at which inversion begins']],
  ask: [['The oxide becomes half as thick. What happens to C_ox?', 'It doubles.'], ['V_FB = -0.8 V, φ_F = 0.3 V and Q_dep/C_ox = 0.4 V. What is V_T?', '-0.8 + 0.6 + 0.4 = 0.2 V.'], ['Which carriers form the layer in inversion on n-type silicon?', 'Holes.']],
},
mosfet: {
  parts: [
    { h: 'A switch without input current', p: ['In a bipolar transistor the control input needs a current. In a MOSFET the gate is insulated by oxide, so no direct current flows into it. This saves so much power that billions of MOSFETs fit on one chip.', 'The n-channel MOSFET is a MOS capacitor on p-type silicon with two n-type regions beside it, the source and the drain. Without a gate voltage two p-n junctions lie between them, and one is always reverse. So no current flows.'] },
    { h: 'The channel', p: ['If V_GS is larger than the threshold V_T, a layer of electrons appears under the gate. It connects source and drain and is called the channel. The part of the gate voltage above the threshold is the overdrive V_ov = V_GS - V_T. The charge of the channel is C_ox V_ov per area.', 'W is the width of the channel and L its length. Put all constants into k = μₙ C_ox W/L. Its unit is A/V².'] },
    { h: 'The current', p: ['With a drain voltage the channel is not uniform. At a place with the potential V(x), only V_ov - V(x) is left for the channel. Current = charge × speed: I = W C_ox (V_ov - V) μ dV/dx. Integrate from the source to the drain: I_D = k(V_ov V_DS - V_DS²/2).', 'This holds for V_DS < V_ov. It is the triode region. For very small V_DS the square can be neglected, and the channel is a resistor of 1/(k V_ov).', 'At V_DS = V_ov the channel ends just at the drain. More voltage then no longer increases the current. This is saturation: I_D = (k/2)V_ov².'], pic: r`   I_D
    |            .-------------- V_ov = 3
    |         .
    |       .
    |      .   .---------------- V_ov = 2
    |    .  .
    |   . .  .------------------ V_ov = 1
    +--------------------------> V_DS
      triode |  saturation` },
    { h: 'Example', p: ['k = 2 mA/V², V_T = 0.7 V and V_GS = 2.2 V, so V_ov = 1.5 V. At V_DS = 3 V the MOSFET is in saturation: I_D = 1 × 2.25 = 2.25 mA. At V_DS = 0.5 V it is in the triode region: 2 × (0.75 - 0.125) = 1.25 mA.', 'If V_DS is not known, assume saturation, compute, and then check V_DS ≥ V_ov. If the gate is connected to the drain, V_DS = V_GS > V_ov, so it is always in saturation when it conducts.'], code: r`def current(k, VGS, VT, VDS):
    Vov = VGS - VT
    if Vov <= 0: return 0
    if VDS < Vov: return k * (Vov * VDS - VDS ** 2 / 2)
    return k / 2 * Vov ** 2
for VDS in [0.5, 1.5, 3]:
    print(VDS, round(current(2, 2.2, 0.7, VDS), 3))`, lang: 'py', out: '0.5 1.25\n1.5 2.25\n3 2.25\n' },
    { h: 'Words that confuse', p: ['"Saturation" means different things in the two kinds of transistors. In a MOSFET it is the region with constant current, which is used for amplifying. It corresponds to the active mode of a bipolar transistor. As a closed switch, a MOSFET works in the triode region.'] },
    { h: 'Small corrections', p: ['In saturation the current still rises a little, because the effective channel becomes shorter: I_D = (k/2)V_ov²(1 + λV_DS). This gives the output resistance r_o = 1/(λI_D). With λ = 0.02 per V and 2 mA it is 25 kΩ.', 'A reverse voltage between source and body makes the depletion zone larger and raises V_T. This is the body effect.', 'Below the threshold a tiny current flows. It falls by a factor of 10 for about every 60 mV at best.', 'In a PMOS transistor holes form the channel, and all voltages have the opposite sign. Holes are slower, so for the same size the current is smaller.'] },
    { h: 'Why smaller is better', p: ['Divide all lengths and voltages by S and multiply the doping by S. The fields then stay the same. The capacitance, the current and the voltage of a gate are all divided by S. The delay CV/I is also divided by S, and the power VI by S². But S² times as many gates fit on the same area, so the power per area stays the same.', 'This is called constant-field scaling. It made chips faster for decades.'] },
  ],
  words: [['source, drain', 'the two ends of the channel'], ['channel', 'the layer of electrons under the gate'], ['overdrive V_ov', 'V_GS - V_T'], ['triode region', 'V_DS < V_ov'], ['saturation', 'V_DS ≥ V_ov, constant current'], ['λ', 'how much the current still rises with V_DS'], ['body effect', 'a source-body voltage raises the threshold']],
  ask: [['V_GS = 3 V, V_T = 1 V and V_DS = 1 V. Which region is it?', 'V_ov = 2 V > 1 V, so the triode region.'], ['k = 4 mA/V² and V_ov = 1 V, in saturation. What is I_D?', '2 mA.'], ['V_ov is made three times as large. What happens to the current in saturation?', 'It becomes 9 times as large.']],
},
optodevices: {
  parts: [
    { h: 'Light comes in portions', p: ['Light with the wavelength λ consists of photons, each with the energy E = hc/λ. With the energy in eV and the wavelength in µm this is E = 1.24/λ. Short waves have much energy per photon: blue light with 0.46 µm has 2.7 eV, and red light with 0.65 µm has 1.9 eV.', 'A semiconductor can turn electricity into light and light into electricity. In both cases the band gap E_g decides which light takes part.'] },
    { h: 'The LED', p: ['In a forward p-n junction electrons and holes meet and recombine. In a material with a direct gap, the energy leaves as a photon with about E_g. So the wavelength is λ = 1.24/E_g.', 'GaAs with 1.42 eV gives 0.87 µm, which is infrared. For blue light a larger gap is needed, as in materials with gallium nitride. A larger gap also needs a larger forward voltage. So a blue LED needs about 3 V and a red one about 2 V.'] },
    { h: 'Absorbing light', p: ['The opposite is absorption. A photon with E > E_g can lift an electron into the conduction band and create a pair. If E < E_g, the light passes through. So only light with λ < 1.24/E_g is absorbed. For silicon with 1.1 eV the limit is 1.13 µm. It cannot detect the 1.55 µm that is used in glass fibres.'], pic: r`    photon      E > E_g          E < E_g

   ~~~~~> | electron up, hole   ~~~~~~~~~~~~>
          | stays: a pair       passes through` },
    { h: 'The photodiode', p: ['If a pair is created in the depletion region, the field separates it at once, and a current flows. So a photodiode is used with a reverse voltage. The zone is then wide and catches more light, and its capacitance is small, which makes it fast.', 'η, the quantum efficiency, is the share of photons that give a collected pair. Light with the power P contains P/E photons per second. So the current per watt, the responsivity, is R = η/(E in eV) = ηλ/1.24 in A/W.', 'Example: η = 0.7 and λ = 0.62 µm give R = 0.35 A/W. 2 mW of light give 0.7 mA.'] },
    { h: 'The solar cell', p: ['A solar cell is a large p-n junction without an external voltage source. Light creates the current I_L. The voltage that appears at the load makes the junction forward and causes a diode current in the other direction. What is left is I = I_L - I_S(e^(V/V_T) - 1).', 'Short circuit: V = 0, so I_SC = I_L. Open circuit: I = 0, so V_OC = V_T ln(I_L/I_S + 1). Ten times more light gives ten times the current but only 60 mV more voltage.'] },
    { h: 'The best working point', p: ['At both ends the power is 0, because V or I is 0. In between there is a best point with V_m and I_m. The fill factor FF = V_m I_m / (V_OC I_SC) says how near the curve comes to a rectangle. So P_max = FF × V_OC × I_SC.', 'The program searches the best point for I_L = 3 A and I_S = 3 × 10⁻¹⁰ A. If the cell has 100 cm² and the light 100 mW/cm², the input is 10 W, and the efficiency is the result divided by 10 W, about 15%. Real cells lose a little more in their resistances.'], code: r`from math import exp, log
IL, IS, VT = 3, 3e-10, 0.026
Voc = VT * log(IL / IS + 1)
best = max(v / 1000 * (IL - IS * (exp(v / 1000 / VT) - 1))
           for v in range(600))
print(round(Voc, 2), round(best, 2), round(best / (Voc * IL), 2))`, lang: 'py', out: '0.6 1.48 0.83\n' },
    { h: 'Special forms', p: ['A PIN photodiode has a wide undoped layer between p and n. This gives a wide field zone and a small capacitance. An avalanche photodiode works near breakdown, so that each pair creates more pairs. It is more sensitive but has more noise.', 'If a solar cell becomes warmer, I_S grows strongly and V_OC falls. So solar cells work best when they are cool.'] },
  ],
  words: [['photon', 'a portion of light with the energy 1.24/λ'], ['quantum efficiency η', 'collected pairs per photon'], ['responsivity R', 'current per watt of light'], ['V_OC', 'the voltage without a load'], ['I_SC', 'the current of a short circuit'], ['fill factor', 'best power / (V_OC × I_SC)'], ['PIN diode', 'a photodiode with an undoped middle layer']],
  ask: [['A material has E_g = 1.55 eV. Which wavelength does an LED of it give?', '1.24/1.55 = 0.8 µm.'], ['Can silicon (1.1 eV) detect light with 1.3 µm?', 'No. Its photons have only 0.95 eV.'], ['V_OC = 0.6 V, I_SC = 2 A and FF = 0.75. What is the largest power?', '0.9 W.']],
},
};
