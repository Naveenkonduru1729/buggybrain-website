import type { Easy } from './easy';
const r = String.raw;
export const EASY_MACH: Record<string, Easy> = {
threephase: {
  parts: [
    { h: 'Why three wires?', p: ['A single alternating voltage gives a power that rises and falls 100 times per second. A motor would shake. With three voltages of the same size, each shifted by 120°, two things happen. The total power becomes constant, and the three currents add up to 0. So three wires carry the power of three circuits without a way back.'] },
    { h: 'The sum is zero', p: ['The voltages are V_m cos ωt, V_m cos(ωt - 120°) and V_m cos(ωt + 120°). As arrows they stand evenly round a point, so their sum is 0 at every moment. The same is true for the currents if the three loads are equal. Such a load is called balanced.', 'The program adds voltages, and then the power cos² of three equal resistors. The power is 1.5 at any time.'], code: r`from math import cos, radians
for t in [0, 25, 77]:            # angle wt in degrees
    v = [cos(radians(t - k * 120)) for k in range(3)]
    print(round(sum(v), 6) + 0, round(sum(x*x for x in v), 6))`, lang: 'py', out: '0.0 1.5\n0.0 1.5\n0.0 1.5\n' },
    { h: 'Star and delta', p: ['In a star each load lies between one line and a common point. The voltage between two lines is the difference of two arrows with 120° between them. Its length is √3 times one arrow, and it is 30° ahead. So V_line = √3 V_phase, and the currents are equal. In India 230 V is the phase voltage and 400 V the line voltage.', 'In a delta each load lies directly between two lines. So V_line = V_phase. In each corner two currents meet, so I_line = √3 I_phase.'], pic: r`     star                 delta

   a ---[Z]---+         a ---+------+
              |              |      |
   b ---[Z]---+ n           [Z]     |
              |              |      |
   c ---[Z]---+         b ---+     [Z]
                             |      |
                            [Z]     |
                             |      |
                        c ---+------+` },
    { h: 'Power', p: ['Each load takes V_ph I_ph cos φ, where φ is the angle of the load. Three of them, written with line values, give P = √3 V_L I_L cos φ, for star and for delta. In the same way Q = √3 V_L I_L sin φ and S = √3 V_L I_L.', 'Example: a star with Z = 6 + 8j Ω on 400 V. |Z| = 10 Ω. The phase voltage is 231 V, and the current is 23.1 A. cos φ = 0.6. P = √3 × 400 × 23.1 × 0.6 = 9.6 kW.'] },
    { h: 'One phase is enough', p: ['In a balanced circuit the star points have the same voltage. So each phase can be treated alone, as one circuit with the phase voltage. At the end multiply the power by 3.', 'A delta can first be changed into an equal star: Z_star = Z_delta/3. This also shows that the same three resistors take 3 times as much power in delta as in star. The star of the example would take 28.8 kW in delta.'] },
    { h: 'Two wattmeters', p: ['Three wires without a way back need only two wattmeters. Both measure the current in one line and its voltage to the third line. Their sum is the whole power: P = W₁ + W₂. For a balanced load tan φ = √3(W₁ - W₂)/(W₁ + W₂).', 'Example: 8 kW and 2 kW. P = 10 kW, tan φ = √3 × 0.6 = 1.04, so cos φ = 0.69. If one shows 0, tan φ = √3 and cos φ = 0.5. Below that, one reading is negative.'] },
    { h: 'If the load is not balanced', p: ['If the three loads in a star differ, the currents do not add up to 0. The neutral wire carries the rest. If it is broken, the star point moves. Then one load gets too much voltage and another one too little. This can destroy devices in a house.'] },
  ],
  words: [['phase voltage', 'the voltage over one load or coil'], ['line voltage', 'the voltage between two lines'], ['star (Y)', 'three loads with a common point'], ['delta (Δ)', 'three loads in a triangle'], ['balanced', 'three equal loads'], ['neutral wire', 'leads back from the star point'], ['power factor', 'cos φ of the load']],
  ask: [['A delta has 24 Ω in each side. What is the equal star?', '8 Ω in each arm.'], ['V_L = 400 V, I_L = 10 A and cos φ = 1. What is P?', '√3 × 4000 = 6.93 kW.'], ['Two wattmeters show the same value. What is the power factor?', '1.']],
},
transformer: {
  parts: [
    { h: 'Changing a voltage without moving parts', p: ['Power should travel with a high voltage, because then the current and the losses in the wires are small. In a house the voltage must be low. A transformer changes one into the other. It has two coils on a common iron core and is very efficient.'] },
    { h: 'The ideal transformer', p: ['An alternating voltage on coil 1 causes an alternating flux in the core. This flux passes through both coils, so each turn gets the same voltage. So V₁/V₂ = N₁/N₂ = a. No power is lost in the ideal case, so I₁/I₂ = 1/a.', 'With Φ = Φ_max sin ωt Faraday gives the RMS value E = 4.44 f N Φ_max. Example: 50 Hz, 500 turns and 2 mWb give 222 V. With a direct voltage the flux does not change, so there is no voltage E against the supply, and the coil burns.'] },
    { h: 'Seen from the other side', p: ['A load Z₂ takes I₂ = V₂/Z₂. From side 1 we see V₁/I₁ = aV₂/(I₂/a) = a²Z₂. So an impedance moves to the side with the turns N₁ with the factor a². Example: 3 Ω behind 1000/200 V looks like 75 Ω.'] },
    { h: 'The real transformer', p: ['Four effects are added. The coils have a resistance R. Some flux does not reach the other coil, and this acts like a reactance X in series. The iron becomes warm, which is a resistor R_c across the supply. The core needs a current for its flux, which is a reactance X_m across.', 'Open-circuit test: full voltage, no load. Almost only the iron loss P_i is measured. Short-circuit test: side 2 is shorted, and the voltage is so small that the full current flows. Almost only the copper loss P_cu is measured, and with it R and X.'], pic: r`   o--[ R ]--( X )--+-----+------o  to the
                    |     |         ideal
                  [R_c] (X_m)       transformer
                    |     |         and load
   o----------------+-----+------o` },
    { h: 'Regulation', p: ['Under load the voltage falls, because of R and X. In per-unit values, where 1 means the rated value, the fall is about R cos φ + X sin φ for a lagging load and R cos φ - X sin φ for a leading one.', 'Example: R = 0.02, X = 0.04, cos φ = 0.8. Lagging: 0.016 + 0.024 = 4%. Leading: 0.016 - 0.024 = -0.8%. The voltage even rises.'] },
    { h: 'Efficiency', p: ['The iron loss is always there. The copper loss goes with the square of the load x. So efficiency = xS cos φ/(xS cos φ + P_i + x²P_cu). It is best where both losses are equal: x = √(P_i/P_cu).', 'Example: 50 kVA, P_i = 300 W, P_cu = 1200 W. Best at x = ½. The program compares.'], code: r`def eff(x, S=50000, Pi=300, Pcu=1200, pf=1):
    out = x * S * pf
    return round(100 * out / (out + Pi + x*x*Pcu), 2)
print([(x, eff(x)) for x in (0.1, 0.25, 0.5, 1)])`, lang: 'py', out: '[(0.1, 94.13), (0.25, 97.09), (0.5, 97.66), (1, 97.09)]\n' },
    { h: 'What the iron does', p: ['The iron loss has two parts. The hysteresis loss is proportional to f for a fixed flux density B. The eddy current loss is proportional to f². Eddy currents flow in the iron itself, so the core is made of thin insulated sheets.', 'The flux follows V/f. If the frequency falls at the same voltage, the flux rises and the core saturates.', 'A transformer in a street works all day, mostly with a small load. So its iron loss must be small. The all-day efficiency compares the energies of 24 hours.'] },
  ],
  words: [['turns ratio a', 'N₁/N₂'], ['leakage reactance', 'from the flux that misses the other coil'], ['iron loss', 'heat in the core, always there'], ['copper loss', 'heat in the coils, grows with the square of the load'], ['regulation', 'how much the voltage falls under load'], ['per unit', 'a value divided by its rated value'], ['eddy currents', 'currents in the iron itself']],
  ask: [['N₁ = 800 and N₂ = 200. What does a load of 5 Ω look like from side 1?', '16 × 5 = 80 Ω.'], ['P_i = 100 W and P_cu = 400 W. At which load is the efficiency best?', 'At half load.'], ['Which test gives the iron loss?', 'The open-circuit test.']],
},
transformerthree: {
  parts: [
    { h: 'Three phases, one transformer', p: ['The grid has three phases. Either three single transformers are used, or one core with three legs, one for each phase. The sum of the three fluxes is 0, so no fourth leg is needed for the way back.', 'The three coils of each side can be joined as a star (Y) or a delta (Δ).'] },
    { h: 'Voltages with Y and Δ', p: ['The ratio a = N₁/N₂ holds only for the coils on the same leg. For line voltages remember: on a star side the coil has V_line/√3, and on a delta side V_line.', 'Example: Y-Δ with a = 10 on 11 kV. Coil 1 has 11,000/√3 = 6351 V. Coil 2 has 635 V. Side 2 is a delta, so its line voltage is also 635 V. With Δ-Y coil 1 would have 11,000 V, coil 2 1100 V, and the line voltage would be 1100√3 = 1905 V.'] },
    { h: 'The clock', p: ['Between star and delta the line voltages are shifted by 30°. The name of a transformer tells this. In Dy11 the D is the high-voltage side, the y the low-voltage side, and 11 is a clock time. The high side points to 12. Each hour is 30° behind. 11 o’clock is 330° behind, which is the same as 30° ahead.', 'The program shows where √3 and 30° come from: the line voltage is the difference of two phase voltages.'], code: r`from cmath import rect, polar
from math import radians, degrees
Va, Vb = rect(1, 0), rect(1, radians(-120))
size, angle = polar(Va - Vb)
print(round(size, 3), round(degrees(angle), 1))`, lang: 'py', out: '1.732 30.0\n', pic: r`          12 = high side
       11  |
         \ |
          \|         Dy11: low side 30° ahead
           o         Dy1 : low side 30° behind` },
    { h: 'Two transformers side by side', p: ['They may be joined only if the voltages agree at every moment: the same ratio, the same phase order and the same clock number. Otherwise a large current circulates between them.', 'The load divides in the inverse ratio of the impedances, if both are given in per cent on the same base. Example: A has 200 kVA and 4%, B has 300 kVA and 5%. On the base 300 kVA, A has 4 × 300/200 = 6%. So A takes 5/11 and B 6/11 of the load. A is full at 440 kVA, when B has 240 kVA. So 440 kVA is the limit, and not 500.'] },
    { h: 'Open delta', p: ['If one of three transformers in a Δ-Δ group fails, the other two can still supply all three phases. But each coil now carries the line current, which must not exceed the coil’s rated current. So the power is √3 V I instead of 3 V I. That is 1/√3 = 57.7% of the full group.'] },
    { h: 'Auto-transformer', p: ['One coil with a tap serves both sides. A part of the power goes directly by wire, and only the rest goes through the core.', 'Example: a transformer of 10 kVA, 200/100 V, is joined to give 300/200 V. The 100 V coil may carry 100 A. It lies in the 300 V line, so 300 × 100 = 30 kVA can pass. In general S_auto = S_two/(1 - k), with k = V_low/V_high. Here k = 2/3.', 'If both voltages are close, it is small and cheap. The price is safety: both sides are connected by a wire.'] },
    { h: 'Third harmonics', p: ['An iron core needs a magnetising current that is not a pure sine. It contains a part with three times the frequency. This part is the same in all three phases, so it cannot flow in a star without a neutral wire. In a delta it can go round in the triangle. So usually one side is a delta, and the voltages stay clean.'] },
  ],
  words: [['vector group', 'the name, such as Dy11'], ['clock number', 'hours of 30° that the low side is behind'], ['parallel operation', 'two transformers share a load'], ['open delta (V-V)', 'a delta with one transformer missing'], ['auto-transformer', 'one coil with a tap for both sides'], ['third harmonic', 'a part with three times the frequency']],
  ask: [['How many degrees is the low side of Dy1 behind?', '30°.'], ['A Δ-Y group has a = 20 on 6600 V. What is the line voltage of the Y side?', '330 × √3 = 572 V.'], ['k = 0.9 and S_two = 5 kVA. What can the auto-transformer carry?', '5/0.1 = 50 kVA.']],
},
energyconv: {
  parts: [
    { h: 'How can electricity push?', p: ['Every motor uses one of two effects. Iron is pulled so that the magnetic path becomes easier. And two magnetic fields pull each other until they point in the same direction. Both can be calculated from the energy in the field. We do not need to know the force on each piece of iron.'] },
    { h: 'Force from energy', p: ['A coil with the inductance L(x) holds the energy ½LI². Keep I constant and let the iron move by dx. L grows by dL, and the flux linkage λ = LI by I dL. The source delivers I dλ = I² dL. The field takes ½I² dL of it. The other half is mechanical work F dx.', 'So F = ½I² dL/dx, and for a rotation T = ½I² dL/dθ. The force always acts in the direction in which L grows. If L does not change, there is no force.', 'Example: L = 0.0002/x H, with x in metres. At x = 2 mm, dL/dx = -0.0002/x² = -50 H/m. With 4 A the size of F is ½ × 16 × 50 = 400 N. The minus means that the gap wants to close.'] },
    { h: 'Two coils', p: ['With two currents the energy also contains I₁I₂M, where M is the mutual inductance. So T = ½I₁² dL₁/dθ + ½I₂² dL₂/dθ + I₁I₂ dM/dθ. The last term has no ½.', 'In a round machine L₁ and L₂ are almost constant, and the last term does the work. In a machine with a rotor that is not round, the first terms also act. This is the reluctance torque.'] },
    { h: 'A field that turns', p: ['Three coils stand round a ring, shifted by 120°. They carry three currents that are also shifted by 120° in time. Each coil alone makes a field that only swings. But the sum has a constant size, 1.5 times the peak of one coil, and it turns evenly. The program adds the three vectors at some moments.', 'If two supply wires are exchanged, the field turns the other way.'], code: r`from cmath import exp, phase, pi
from math import cos, degrees
for t in [0, 40, 90]:             # wt in degrees
    w = t * pi / 180
    B = sum(cos(w - k * 2*pi/3) * exp(1j * k * 2*pi/3)
            for k in range(3))
    print(round(abs(B), 3), round(degrees(phase(B))))`, lang: 'py', out: '1.5 0\n1.5 40\n1.5 90\n' },
    { h: 'Synchronous speed', p: ['With more coils the field can have more poles. During one period it moves by two poles. So with P poles it makes f/(P/2) turns per second, and N_s = 120f/P turns per minute. At 50 Hz: 3000 for 2 poles, 1500 for 4, 1000 for 6, 750 for 8.', 'In electrical angles one pair of poles is 360°. So the electrical angle is P/2 times the mechanical angle.'], pic: r`   P     N_s at 50 Hz    1 turn in
                         electrical degrees
   2        3000             360
   4        1500             720
   6        1000            1080` },
    { h: 'Real windings', p: ['The coil of one phase is spread over several slots, and its two sides are often a little less than one pole apart. Then the voltages in the wires do not have exactly the same phase, and the sum is a little smaller. But the voltage looks more like a sine.', 'Distribution factor k_d = sin(mβ/2)/(m sin(β/2)) for m slots with the electrical angle β between them. Pitch factor k_p = cos(α/2), where the coil is shorter by α. The voltage is E = 4.44 f N Φ k_d k_p.', 'Example: m = 2 and β = 30° give sin 30°/(2 sin 15°) = 0.966.'] },
    { h: 'Pull on an iron face', p: ['The energy per volume in air is B²/(2μ₀). If an iron face with the area A moves by dx, the gap loses the volume A dx. So the force is B²A/(2μ₀). With 1 T this is about 400,000 N/m², or 40 N on each cm².'] },
  ],
  words: [['flux linkage λ', 'LI, or the number of turns times the flux'], ['mutual inductance M', 'the flux of one coil that acts in the other'], ['reluctance torque', 'from an inductance that changes with the angle'], ['synchronous speed', 'the speed of the turning field, 120f/P'], ['electrical angle', 'P/2 times the mechanical angle'], ['winding factor', 'k_d × k_p, a little below 1']],
  ask: [['How fast does the field of a 10-pole machine turn at 50 Hz?', '600 turns per minute.'], ['L = 5 + 0.1θ H and I = 10 A. What is the torque?', '½ × 100 × 0.1 = 5 N m.'], ['L is the same for all positions. What is the force?', '0.']],
},
dcmachine: {
  parts: [
    { h: 'One machine, two directions', p: ['A wire with a current feels a force in a magnetic field. And a wire that moves in a magnetic field gets a voltage. Both happen in the same machine at the same time. If electric power goes in, it is a motor. If mechanical power goes in, it is a generator.'] },
    { h: 'The parts', p: ['The stator carries the field coil, which makes a constant flux Φ per pole. The turning part, the armature, carries many wires in slots.', 'When a wire passes from a north pole to a south pole, its voltage changes the sign. The commutator, a ring of copper pieces, turns with the armature, and fixed brushes touch it. It exchanges the connections at the right moment. So outside there is a direct voltage, and the torque always has the same direction.'], pic: r`             N
          _______
        /  x x x  \       x : current goes in
   |B|-|     O     |-|B|  o : current comes out
        \  o o o  /       B : brush
          -------
             S` },
    { h: 'Voltage and torque', p: ['In one turn a wire cuts the flux of all P poles, PΦ. One turn takes 60/N seconds. So the mean voltage of one wire is PΦN/60. Z wires form A parallel paths, so Z/A wires are in series: E = PΦZN/(60A).', 'A lap winding has A = P paths, and a wave winding always has 2. Example: 6 poles, 0.03 Wb, 720 wires, 800 turns per minute. Lap: E = 6 × 0.03 × 720 × 800/(60 × 6) = 288 V. Wave: three times as much, 864 V.', 'For a given machine E = KΦω, and the torque is T = KΦI_a with the same K. So EI_a = Tω. This is the power that changes its form.'] },
    { h: 'Motor and generator', p: ['The armature has the resistance R_a. Motor: the supply must overcome E, so V = E + I_aR_a. Generator: a part of E is lost, so V = E - I_aR_a.', 'Example: a motor on 240 V with R_a = 0.4 Ω and I_a = 30 A. E = 228 V. Of the 7200 W, 6840 W become mechanical, and 360 W heat the armature.'], code: r`P, flux, Z, N, A = 6, 0.03, 720, 800, 6
E = P * flux * Z * N / (60 * A)
w = N * 2 * 3.14159265 / 60
K_flux = E / w                 # E = K*flux*w
T = K_flux * 50                # with 50 A
print(round(E), round(T, 1), round(E * 50), round(T * w))`, lang: 'py', out: '288 171.9 14400 14400\n' },
    { h: 'Feeding the field', p: ['Shunt: the field coil is parallel to the armature. It has many thin turns, and its current V/R_f is almost constant. Series: the field coil carries the armature current and has few thick turns. Compound: both.', 'Example: a shunt generator gives 40 A at 250 V, with R_f = 125 Ω and R_a = 0.5 Ω. The field takes 2 A, so I_a = 42 A and E = 250 + 21 = 271 V. In a shunt motor it is the other way: I_line = I_a + I_f.'] },
    { h: 'A generator that starts itself', p: ['A shunt generator feeds its own field. At the start a small rest of magnetism in the iron gives a small voltage. This drives a field current, the flux grows, and the voltage too, until the iron saturates.', 'It works only if there is a rest of magnetism, if the field coil is connected in the right direction, and if the field resistance is below a critical value.'] },
    { h: 'Armature reaction and losses', p: ['The armature current makes its own field. It bends the main field and weakens it a little, and the brushes begin to spark. Small extra poles between the main poles, the interpoles, carry the armature current and cure this.', 'The losses are: a constant part (iron, friction, shunt field) and the copper loss I_a²R_a. The efficiency is best when both are equal. In the Swinburne test the machine runs without load, and its input gives the constant part.'] },
  ],
  words: [['armature', 'the turning part with the main winding'], ['commutator', 'exchanges the connections while it turns'], ['lap, wave winding', 'P or 2 parallel paths'], ['E', 'the voltage made inside, in a motor against the supply'], ['shunt, series', 'field coil parallel or in series with the armature'], ['armature reaction', 'the field of the armature disturbs the main field'], ['interpoles', 'small poles against sparks at the brushes']],
  ask: [['A motor on 110 V has R_a = 0.2 Ω and I_a = 50 A. What is E?', '100 V.'], ['KΦ = 2 V s and I_a = 15 A. What is the torque?', '30 N m.'], ['How many parallel paths has an 8-pole wave winding?', '2.']],
},
dcmotor: {
  parts: [
    { h: 'What sets the speed?', p: ['A motor turns faster and faster until its own voltage E has almost reached the supply. Then only a small current flows, just enough for the torque of the load. From E = KΦω follows: the speed is proportional to E/Φ. All questions of this lesson use three formulas: T = KΦI_a, E = V - I_aR_a, N ~ E/Φ.'] },
    { h: 'A fixed method', p: ['First the torque gives I_a. Then I_a gives E. Then E and Φ give the speed: N₂/N₁ = (E₂/E₁) × (Φ₁/Φ₂).', 'Example: a shunt motor on 220 V, R_a = 0.5 Ω, turns with 1000 per minute at I_a = 40 A. So E₁ = 200 V. The load torque falls to half, and the flux stays. I_a = 20 A, E₂ = 210 V, N₂ = 1000 × 210/200 = 1050.'] },
    { h: 'Shunt and series', p: ['Shunt motor: the flux is constant. The torque is proportional to I_a, and the speed falls only a little under load. It suits machine tools.', 'Series motor: I_a also makes the flux. Without saturation T ~ I_a². Three times the current gives nine times the torque, so it is strong at the start. It suits trains and cranes. Without load the current and the flux are almost 0, and the speed rises until the motor breaks. So never run it without load.'], pic: r`   speed
     |  \
     |   \   series
     |    \
     |-----\-______________  shunt
     |      \
     |        \__
     |            ---_____
     +---------------------- torque` },
    { h: 'Changing the speed', p: ['Armature voltage: N ~ E, so a lower V gives a lower speed. The flux and the allowed current stay, so the full torque is possible. This is used below the rated speed.', 'Weaker field: N ~ 1/Φ, so the speed rises. But T = KΦI_a, so the possible torque falls, and the power stays about constant. This is used above the rated speed.', 'Example: the flux falls to 90%, and the torque stays the same. I_a = 40/0.9 = 44.4 A, E = 197.8 V, and N = 1000 × (197.8/200)/0.9 = 1099.'], code: r`def speed(torque=1, flux=1, V=220, Ra=0.5):
    I = 40 * torque / flux        # 40 A at full torque
    E = V - I * Ra
    return round(1000 * (E / 200) / flux)
print(speed(), speed(torque=0.5), speed(flux=0.9), speed(V=120))`, lang: 'py', out: '1000 1050 1099 500\n' },
    { h: 'Starting', p: ['At rest E = 0. The current would be V/R_a = 220/0.5 = 440 A, eleven times the rated value. So a resistor is put in series and removed step by step while E grows. For at most 80 A the total resistance must be 220/80 = 2.75 Ω, so 2.25 Ω are added. Today an electronic converter raises the voltage slowly.'] },
    { h: 'Braking', p: ['Regenerative: if E becomes larger than V, the current changes its direction, and energy goes back to the supply. Dynamic: the armature is taken off the supply and connected to a resistor, which becomes hot.', 'Plugging: the supply is turned round. Now V and E drive the current together, V + E = 220 + 200 = 420 V. For 60 A a total of 7 Ω is needed, so 6.5 Ω are added. It stops quickly but wastes energy, and it must be switched off at rest. Otherwise the motor runs backwards.'] },
    { h: 'The line of the shunt motor', p: ['Insert all formulas into each other: ω = V/(KΦ) - R_aT/(KΦ)². This is a straight line. V moves it up and down without changing its slope. A resistor in the armature circuit makes it steeper. Example: KΦ = 2 V s, V = 220 V, R_a = 0.5 Ω and T = 80 N m give 110 - 10 = 100 rad/s.'] },
  ],
  words: [['shunt motor', 'constant flux, almost constant speed'], ['series motor', 'strong start, dangerous without load'], ['field weakening', 'less flux, more speed'], ['starting resistor', 'limits the current at rest'], ['regenerative braking', 'energy goes back to the supply'], ['dynamic braking', 'energy goes into a resistor'], ['plugging', 'braking with the supply turned round']],
  ask: [['E rises from 180 to 198 V at the same flux. How does the speed change?', 'It rises by 10%.'], ['A series motor without saturation gives 10 N m at 5 A. What does it give at 20 A?', '160 N m.'], ['V = 100 V, R_a = 0.5 Ω, allowed 50 A. Which resistor is needed for the start?', '2 - 0.5 = 1.5 Ω.']],
},
inductionmotor: {
  parts: [
    { h: 'A motor without wires to the rotor', p: ['Most motors in industry are induction motors, because they are simple and strong. The stator makes a turning field. The rotor is only a cage of bars. The field sweeps over the bars and induces currents in them. These currents feel a force and pull the rotor along with the field.', 'The rotor can never quite reach the field. If both had the same speed, no voltage would be induced, and there would be no current and no torque.'] },
    { h: 'Slip', p: ['The field turns with N_s = 120f/P. The slip is the share by which the rotor is slower: s = (N_s - N)/N_s. At rest s = 1, and in normal use it is a few per cent.', 'The rotor sees the field pass only with the difference of the speeds. So its currents have the frequency sf.', 'Example: 4 poles, 50 Hz, 1455 turns per minute. N_s = 1500, s = 45/1500 = 0.03, and the rotor frequency is 1.5 Hz.'] },
    { h: 'Where the power goes', p: ['The field pulls with the torque T and turns with ω_s, so the power P_gap = Tω_s crosses the air gap. The rotor turns with ω = (1 - s)ω_s and gives (1 - s)P_gap as mechanical power. The rest, sP_gap, becomes heat in the rotor.', 'Example: input 30 kW, stator losses 1.5 kW, s = 0.03. P_gap = 28.5 kW, rotor copper loss 0.855 kW, mechanical 27.645 kW. With 0.645 kW friction, 27 kW are left at the shaft, so 90%. The torque of the gap is 28,500/157.1 = 181 N m.'], pic: r`   input 30.0
     |---> stator losses     1.5
   gap   28.5       = T w_s
     |---> rotor copper      0.855 = s x gap
   mech. 27.645     = (1 - s) x gap
     |---> friction          0.645
   shaft 27.0   kW` },
    { h: 'The circuit', p: ['At rest the motor is like a transformer with a shorted second side. With slip, the rotor voltage is s times as large and its reactance is sX₂. Divide the equation by s: the rotor looks like R₂/s in series with X₂, at the full voltage and the full frequency. The power in R₂/s is P_gap.', 'If the stator impedance is left out, T = (3/ω_s)V²(R₂/s)/((R₂/s)² + X₂²).'] },
    { h: 'The torque curve', p: ['For small s, R₂/s is much larger than X₂, and T is proportional to s. Here the motor normally works: more load, a little more slip. For large s, T falls again like 1/s.', 'The maximum is at R₂/s = X₂, so s_m = R₂/X₂. There T_max = (3/ω_s)V²/(2X₂). R₂ does not appear: more rotor resistance only moves the maximum to a lower speed. With R₂ = X₂ it is at the start.', 'The program uses V = 230 V, X₂ = 1 Ω, 1500 turns per minute, and R₂ = 0.2 and 1 Ω.'], code: r`def T(s, R, V=230, X=1, ws=157.08):
    return 3 / ws * V * V * (R/s) / ((R/s)**2 + X*X)
for R in [0.2, 1]:
    print(R, [round(T(s, R)) for s in (0.03, 0.2, 1)])`, lang: 'py', out: '0.2 [148, 505, 194]\n1 [30, 194, 505]\n' },
    { h: 'Useful ratios', p: ['From the formula follows T/T_max = 2/(s/s_m + s_m/s). In the program s_m = 0.2, so at the start T = 505 × 2/(5 + 0.2) = 194 N m.', 'T is proportional to V². If the voltage falls to 90%, only 81% of the torque is left.'] },
    { h: 'Three ways to run', p: ['Between rest and N_s it is a motor, 0 < s < 1. If something drives the rotor faster than N_s, s becomes negative, and the machine feeds power into the grid. Wind turbines use this. If the rotor turns against the field, s is larger than 1, and the machine brakes.'] },
  ],
  words: [['slip s', '(N_s - N)/N_s'], ['squirrel cage', 'a rotor of bars and rings'], ['rotor frequency', 'sf'], ['gap power', 'the power that crosses from stator to rotor'], ['s_m', 'the slip at the largest torque, R₂/X₂'], ['wound rotor', 'a rotor with coils, so that resistance can be added']],
  ask: [['N_s = 1000 and N = 950. What is the slip?', '5%.'], ['P_gap = 10 kW and s = 0.04. How much heat is in the rotor?', '400 W.'], ['R₂ is doubled. What happens to T_max?', 'Nothing. It only comes at twice the slip.']],
},
inductionuse: {
  parts: [
    { h: 'Two practical problems', p: ['An induction motor is simple as long as it runs at its rated speed. Two things are difficult. At the start it takes about 5 to 8 times its full current, and this disturbs the whole neighbourhood. And its speed is tied to the frequency of the supply. This lesson shows the usual solutions.'] },
    { h: 'The torque at the start', p: ['The torque is proportional to I₂²R₂/s. At the start s = 1, and at full load s = s_fl. Divide both: T_st/T_fl = (I_st/I_fl)² × s_fl.', 'Example: the starting current is 7 times the full current and s_fl = 0.04. T_st = 49 × 0.04 = 1.96 times the full torque. So the large current gives only a moderate torque, because the rotor current is mostly reactive at the start.'] },
    { h: 'Starting with less voltage', p: ['If the motor gets the part x of the voltage, its current falls to x and its torque to x².', 'Star-delta: the motor is built for delta. At the start it is connected in star. Each winding gets 1/√3 of the voltage. The line current and the torque fall to 1/3. In the example 0.65 of the full torque is left. This is enough for a fan but not for a full lift.', 'Auto-transformer with the tap x: the motor current falls to x, and the transformer lowers it once more towards the line. So the line current is x² of the direct one, and the torque is x² too. With series reactors the line current is only x, but the torque is x².'], pic: r`   start              line current   torque

   direct                 1            1
   star-delta             1/3          1/3
   auto-transformer x     x^2          x^2
   series reactor x       x            x^2` },
    { h: 'Changing the speed', p: ['N = (120f/P)(1 - s), so f, P or s can be changed. The best way is the frequency. But the flux is proportional to V/f. If f falls and V stays, the iron saturates. So an electronic drive keeps V/f constant, and then the largest torque stays about the same.', 'Example: a motor for 415 V and 50 Hz at 30 Hz needs 415 × 30/50 = 249 V. Above 50 Hz the voltage cannot rise further. The flux falls, and the largest torque falls with 1/f².', 'Changing P gives only a few fixed speeds. A larger slip, with resistors in a wound rotor, wastes power as heat.'] },
    { h: 'Two tests', p: ['No-load test: the motor runs free at the full voltage. It takes the magnetising current and covers the losses of iron and friction. Blocked rotor test: the rotor is held and a low voltage is applied. It gives R and X of the windings and the copper loss. They correspond to the open-circuit and the short-circuit test of a transformer.'] },
    { h: 'One phase only', p: ['A single winding makes a field that swings but does not turn. It can be split into two fields of half the size that turn in opposite directions. At rest both pull equally, so there is no torque. If the motor turns, its slip is s against one field and 2 - s against the other. The first torque is now larger, and the motor runs on.', 'The program uses the torque formula with R₂/X₂ = 0.2 for both fields.'], code: r`def T(s, k=0.2): return (k/s) / ((k/s)**2 + 1)
for s in [1, 0.9, 0.5, 0.05]:
    print(s, round(T(s) - T(2 - s), 3))`, lang: 'py', out: '1 0.0\n0.9 0.036\n0.5 0.214\n0.05 0.134\n' },
    { h: 'Making a small motor start', p: ['A second winding with a shifted current gives a weak turning field at the start. Split phase: the second winding has more resistance. Capacitor start: a capacitor shifts the current better and gives a strong start. Capacitor run: it stays connected, as in a ceiling fan. Shaded pole: a copper ring on a part of the pole delays the flux there. This is cheap and weak.', 'Two faults have names. Crawling: a 7th harmonic field holds the motor at about N_s/7. Cogging: the teeth of stator and rotor lock, so that it does not start at all.'] },
  ],
  words: [['direct start', 'the motor is switched on with the full voltage'], ['star-delta starter', 'star at the start, delta in normal use'], ['V/f control', 'voltage and frequency change together'], ['no-load test', 'gives iron and friction loss'], ['blocked rotor test', 'gives copper loss, R and X'], ['split phase', 'a second winding helps to start'], ['crawling', 'the motor stays near N_s/7']],
  ask: [['A direct start takes 90 A from the line. What does star-delta take?', '30 A.'], ['Which voltage does a 400 V, 50 Hz motor need at 25 Hz?', '200 V.'], ['Why can a single-phase motor not start by itself?', 'The two opposite fields pull equally at rest.']],
},
syncgen: {
  parts: [
    { h: 'Where our electricity comes from', p: ['Almost all power stations use the same kind of machine. The rotor is a magnet, made by a direct current in the field coil. A turbine turns it. In the stator stand three coils, shifted by 120°, and in them three voltages appear.', 'The frequency is fixed by the speed: N = 120f/P. A steam turbine is fast, so its generator has 2 or 4 poles. A water turbine is slow. With 24 poles it turns with 250 per minute at 50 Hz.'] },
    { h: 'The circuit of one phase', p: ['E is the voltage made by the field. If a current flows, the stator makes its own field, which acts like a large reactance. This is the synchronous reactance X_s. So E = V + jX_sI, if the small resistance is left out. These are phasors, arrows with a size and an angle.', 'Take V along the real axis. A lagging current I has the parts I cos φ along V and I sin φ behind it. Then E² = (V cos φ)² + (V sin φ + IX_s)². For a leading current the sign of IX_s is minus.'], pic: r`                          E
                       .  |
                    .     |  j X_s I
                 .        |
              .  ) δ      |
           o------------->+
                  V          (here: cos φ = 1)` },
    { h: 'Example in per unit', p: ['V = 1, I = 1, X_s = 0.8. With cos φ = 0.8 lagging E = √(0.8² + 1.4²) = 1.61. With 0.8 leading E = √(0.8² + 0.2²) = 0.82.', 'If the load is switched off and the field stays, the voltage goes to E. So the regulation (E - V)/V is 61% or -18%. Therefore every generator has a controller for its field.'] },
    { h: 'Power and angle', p: ['Only the part of E that is perpendicular to V drives a current in phase with V. This current is E sin δ/X_s. So P = EV sin δ/X_s per phase, where δ is the angle between E and V, the load angle.', 'The largest power is EV/X_s at δ = 90°. Beyond it the rotor loses its step. For the lagging example: sin δ = 0.8 × 0.8/1.61, so δ = 23.4°. There is a good reserve.'], code: r`from math import sqrt, asin, degrees
V, I, X = 1, 1, 0.8
for name, sign in [("lag", 1), ("lead", -1)]:
    E = sqrt((V * 0.8)**2 + (V * 0.6 + sign * I * X)**2)
    d = degrees(asin(0.8 * X / (E * V)))
    print(name, round(E, 2), round(d, 1))`, lang: 'py', out: 'lag 1.61 23.4\nlead 0.82 50.9\n' },
    { h: 'On the large grid', p: ['The grid holds V and f. Nobody can change them with one machine. So two controls have a new effect. More steam pushes the rotor forward, δ grows, and P grows. More field current makes E larger. P stays, because the turbine gives no more, so sin δ falls. But the machine now delivers more reactive power: Q = EV cos δ/X_s - V²/X_s.', 'To remember: steam for P, field for Q.'] },
    { h: 'Joining the grid', p: ['Before the switch is closed, four things must agree: the size of the voltage, the frequency, the phase order, and the phase angle. Lamps or a synchroscope show when the moment is right. A wrong phase order can destroy the machine.'] },
    { h: 'Sharing the load', p: ['If the load grows, the frequency falls a little, and each turbine opens its valve. The droop says by how many per cent the speed falls from no load to full load. Machines with the same droop share a new load in the ratio of their ratings. Example: 100 MW and 300 MW, both 5%. Of 40 MW more they take 10 and 30 MW.', 'X_s is found from two tests: open-circuit voltage divided by short-circuit current, at the same field current.'] },
  ],
  words: [['synchronous reactance X_s', 'the effect of the stator’s own field'], ['E', 'the voltage made by the field of the rotor'], ['load angle δ', 'the angle between E and V'], ['regulation', '(E - V)/V'], ['over-excited', 'a strong field, the machine gives Q'], ['droop', 'the fall of the speed from no load to full load'], ['synchronise', 'join the grid at the right moment']],
  ask: [['How many poles has a 50 Hz generator with 300 turns per minute?', '20.'], ['E = 1.2, V = 1, X_s = 1 (per unit). What is the largest power?', '1.2.'], ['A generator on the grid gets more field current. What changes?', 'It gives more reactive power. The real power stays.']],
},
syncmotor: {
  parts: [
    { h: 'A motor with a fixed speed', p: ['Connect a synchronous machine to the grid and load its shaft. It runs as a motor, with exactly N_s, whatever the load is. Two magnets are linked: the turning field of the stator and the rotor. With more load the rotor falls back by a larger angle δ, like a spring that is pulled. But it does not become slower on average.', 'If the load is too large, the link breaks, and the motor stops.'] },
    { h: 'How does it start?', p: ['At rest it has no steady torque. The field passes the heavy rotor 50 times per second, pulling forward and backward in turn. So it needs help.', 'Usually the rotor has damper bars, a cage like in an induction motor. It starts with them, without the direct field current. Near N_s the field is switched on, and the rotor is pulled into step. Another way is an electronic drive that raises the frequency slowly from 0.'] },
    { h: 'The field decides the power factor', p: ['V = E + jX_sI. At a constant load the product I cos φ must stay constant. If the field current is changed, only the reactive part of I changes. The armature current is smallest when cos φ = 1. Its curve against the field current looks like a V.', 'With a weak field the motor takes reactive power and has a lagging current. With a strong field, over-excited, it gives reactive power and has a leading current, like a capacitor.'], pic: r`   I_a
    |  \               /
    |    \           /
    |      \       /
    |        \ _ /
    |  lagging  |   leading
    +-----------+------------ field current
            cos φ = 1` },
    { h: 'Correcting a power factor', p: ['Example: a plant takes 500 kW at cos φ = 0.8 lagging, so Q = 500 × 0.75 = 375 kVAr. An over-excited synchronous motor without load delivers these 375 kVAr. Then the grid supplies only the 500 kW. Such a machine is called a synchronous condenser.', 'Example: a motor takes 60 A at cos φ = 0.7, and the field is changed until cos φ = 1. The current is then 42 A.'] },
    { h: 'Salient poles', p: ['Slow machines have poles that stick out. Along the poles the air gap is small, and the reactance X_d is large. Between the poles the gap is wide, and X_q is smaller. So the iron itself wants to turn into the direction of the field, even without a field current.', 'P = (EV/X_d) sin δ + (V²/2)(1/X_q - 1/X_d) sin 2δ per phase. The second part is the reluctance power. With X_d = X_q it vanishes.'] },
    { h: 'Example', p: ['E = 1.5, V = 1, X_d = 1, X_q = 0.6 in per unit. P = 1.5 sin δ + 0.333 sin 2δ. Without the second part the maximum would be 1.5 at 90°. The program finds the true maximum. It is larger and comes earlier.'], code: r`from math import sin, radians
def P(d, E=1.5, V=1, Xd=1, Xq=0.6):
    a = radians(d)
    return E*V/Xd * sin(a) + V*V/2 * (1/Xq - 1/Xd) * sin(2*a)
best = max(range(181), key=P)
print(best, round(P(best), 3), round(P(90), 3))`, lang: 'py', out: '70 1.624 1.5\n' },
    { h: 'Swinging', p: ['After a sudden change of the load the rotor does not go directly to its new angle. It swings round it, like a weight on a spring. This is called hunting. While it swings, it has a small slip, currents flow in the damper bars, and they calm the motion. At the exact speed N_s the bars carry no current.'] },
  ],
  words: [['in step', 'rotor and field turn together'], ['damper bars', 'a cage that helps to start and calms swinging'], ['V curve', 'armature current against field current'], ['over-excited', 'strong field, a motor takes a leading current'], ['synchronous condenser', 'a motor without load that gives Q'], ['X_d, X_q', 'reactance along the poles and between them'], ['hunting', 'swinging round the new angle']],
  ask: [['The load of a synchronous motor doubles, but it stays in step. What happens to the speed?', 'Nothing. Only δ grows.'], ['A motor takes 30 A at cos φ = 0.5. What does it take at cos φ = 1 with the same load?', '15 A.'], ['Which part of the power remains without a field current?', 'The reluctance part with sin 2δ.']],
},
pmsm: {
  parts: [
    { h: 'A motor with a built-in magnet', p: ['In a normal synchronous motor a current makes the field of the rotor. Strong permanent magnets can do the same without a current. Then no brushes are needed, nothing wears out, and no power is lost in the rotor. Such motors drive electric cars, drones and robots.', 'They cannot run directly from the mains in most cases. An inverter, a set of six electronic switches, feeds the three coils. It always switches them so that the field stays ahead of the rotor.'] },
    { h: 'Speed and frequency', p: ['As in every synchronous machine, f = PN/120. Example: 10 poles and 1800 turns per minute need 150 Hz.', 'The turning magnet induces a voltage in the coils, the back EMF, E = K_eω. The supply must be larger than it. This limits the speed.'] },
    { h: 'Torque', p: ['The torque is largest if the field of the current stands at a right angle to the magnet. Split the current into i_d along the magnet and i_q across it. Then T = (3/2)(P/2)[λi_q + (L_d - L_q)i_d i_q]. λ is the flux linkage of the magnet.', 'If L_d = L_q, only i_q makes torque. So i_d = 0 is best: it would only cause heat. Example: P = 10, λ = 0.08 Wb, i_q = 12 A give T = 1.5 × 5 × 0.08 × 12 = 7.2 N m.', 'This method is called field-oriented control. It makes the motor as easy to control as a DC motor.'], pic: r`          i_q  ^
               |   torque
               |
     [ S   N ]-+------>  i_d
      magnet      changes only the field` },
    { h: 'Two kinds', p: ['If the back EMF is a sine, the motor is called PMSM. It is fed with sine currents and runs very smoothly. If the back EMF is a trapezoid, it is a brushless DC motor, BLDC. It is fed in six steps per electrical turn. This is simpler, but the torque trembles a little.'] },
    { h: 'Where is the rotor?', p: ['The inverter must know the angle. Three Hall sensors divide one electrical turn into 6 sectors. This is enough for a BLDC motor. An encoder counts lines on a disc. With two tracks that are shifted by a quarter, all edges can be counted, so n lines give 4n counts, and the direction is known too. A disc with 1000 lines gives 4000 counts, 0.09° each. A resolver is a small rotating transformer and survives heat and dirt.', 'Without a sensor the angle can be calculated from the back EMF. But at rest there is none.'] },
    { h: 'Voltage by switching', p: ['A switch that is half open becomes hot. So the inverter switches only fully on and off, several thousand times per second. This is pulse width modulation, PWM. The average voltage is duty × supply, where the duty is the share of the on-time. The coil smooths the current.', 'The program feeds a coil with 2 Ω and 10 mH from 24 V with the duty 0.25 and 10 kHz. The current settles at 6 V/2 Ω = 3 A with a small ripple.'], code: r`R, L, V, duty, period = 2, 0.01, 24, 0.25, 1e-4
i, dt, seen = 0.0, 1e-6, []
for k in range(60000):                    # 60 ms
    on = (k % 100) < duty * 100
    i += ((V if on else 0) - R * i) / L * dt
    if k >= 59900: seen.append(i)
print(round(sum(seen) / 100, 2), round(max(seen) - min(seen), 3))`, lang: 'py', out: '3.0 0.045\n' },
    { h: 'Measuring current, and very high speed', p: ['The control needs the currents. A small resistor, a shunt, is cheap but has electrical contact. A Hall sensor measures the magnetic field and works without contact, also for DC. A current transformer works only with AC.', 'Above the rated speed the back EMF would exceed the supply. Then a negative i_d is used. It works against the magnet and weakens the field. The speed can rise, but the torque falls.'] },
  ],
  words: [['inverter', 'makes AC of any frequency from DC'], ['back EMF', 'the voltage that the turning magnet induces'], ['i_q, i_d', 'current across and along the magnet'], ['field-oriented control', 'controls i_d and i_q separately'], ['BLDC', 'a motor with trapezoidal EMF, fed in six steps'], ['encoder', 'counts lines on a disc'], ['PWM', 'fast switching, the average voltage counts']],
  ask: [['An 8-pole motor gets 120 Hz. What is its speed?', '1800 turns per minute.'], ['A 36 V supply is switched with the duty 0.5. What is the average voltage?', '18 V.'], ['Why is i_d = 0 usually chosen when L_d = L_q?', 'It makes no torque but would cause heat.']],
},
};
