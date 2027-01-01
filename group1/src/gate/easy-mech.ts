import type { Easy } from './easy';
const r = String.raw;
export const EASY_MECH: Record<string, Easy> = {
equilibrium: {
  parts: [
    { h: 'Which forces act in a thing at rest?', p: ['Before an engineer can say whether a bridge holds, he must know the force in every part of it. Nothing moves, and exactly this helps. A body at rest has no acceleration, so the sum of all forces is zero. It does not begin to turn either, so the sum of all moments is zero.', 'The moment of a force about a point is force × shortest distance from the point to the line of the force. In a plane this gives three equations: ΣF_x = 0, ΣF_y = 0 and ΣM = 0. So at most three unknown forces can be found for one body.'] },
    { h: 'The free-body diagram', p: ['Cut the body free from everything that touches it, and draw at each cut the force that was there. A support pushes back only in the directions in which it prevents a movement. A roller prevents one movement and gives 1 force. A pin gives 2. A fixed end also prevents turning and gives 2 forces and a moment.', 'Example: a beam of 6 m rests on a pin at the left and a roller at the right. 90 N press on it 2 m from the left end. Moments about the left end: R × 6 = 90 × 2, so R = 30 N at the right. The left support carries 90 - 30 = 60 N. The nearer support carries more.', 'The point for the moments may be chosen freely. Choose one through which unknown forces pass, because they have no moment there.'], pic: r`            90 N
      2 m    |         4 m
   |---------v-------------------|
   =================================
   ^                             ^
   60 N (pin)                    30 N (roller)` },
    { h: 'Trusses', p: ['A truss is built of straight bars that are joined by pins, and it is loaded only at the joints. Each bar then has forces only at its two ends. For balance they must be equal, opposite and along the bar. So a bar is only pulled (tension) or only pressed (compression).', 'Each joint gives two equations. With j joints, m bars and r support forces there are 2j equations and m + r unknowns. So a truss that can just be solved has m + r = 2j.', 'Some bars carry nothing. If three bars meet at a joint without a load and two of them lie in one line, nothing can balance the third one. So its force is 0.'] },
    { h: 'Cutting a truss', p: ['If the force in one bar in the middle is asked, cut the whole truss into two pieces through at most three unknown bars. Then use the balance of one piece. This is the method of sections.', 'Example: the bridge has four fields of 3 m, is 4 m high, and carries 80 kN in the middle. Each support gives 40 kN. Cut the second field and keep the left piece.', 'Moments about U: the lower bar has the distance 4 m, and the support has 3 m. F_low × 4 = 40 × 3, so 30 kN, tension. Moments about the middle joint M: F_up × 4 = 40 × 6, so 60 kN, compression. The slanted bar UM has the length 5 m and carries the 40 kN alone in the vertical direction: F × 4/5 = 40, so 50 kN, tension.', 'Check in the horizontal direction: 30 + 50 × 3/5 = 60. Correct.'], pic: r`             U <======  F_up = 60 (pressed)
            /|\
           / | \
      4 m /  |  \
         /   |   \ F = 50 (pulled)
        /    |    \
       A-----+------> F_low = 30 (pulled)
       ^ 3 m | 3 m  . M
       |
     40 kN        all forces in kN` },
    { h: 'Virtual work', p: ['There is a second way. Imagine that the body moves by a tiny amount, in a way that its joints allow. In balance the total work of all forces is zero, because the sum of the forces and the sum of the moments are zero. Forces at fixed points do no work, so they do not appear at all.', 'Example: the beam from above again. Remove the right support, and lift this end by δ. The beam turns about the left pin, so the point of the load rises by 2/6 of δ. R × δ - 90 × δ/3 = 0, so R = 30 N.', 'This is useful for machines with many joints, where only one force is asked.'] },
    { h: 'Three forces, and a ladder', p: ['If exactly three forces that are not parallel hold a body in balance, their lines meet in one point. Otherwise one of them would have a moment about the meeting point of the other two.', 'Example: a ladder of 5 m and 160 N leans on a smooth wall, and its foot is 3 m from the wall. A smooth wall pushes only at a right angle, with N at the height 4 m. The weight acts in the middle, 1.5 m from the foot. Moments about the foot: N × 4 = 160 × 1.5, so N = 60 N. The friction at the floor must also be 60 N, because no other horizontal force is there.'] },
  ],
  words: [['moment', 'force times shortest distance to its line'], ['free-body diagram', 'the body alone with all forces that act on it'], ['pin, roller', 'supports with 2 forces and with 1 force'], ['truss', 'straight bars with pins, loaded at the joints'], ['tension, compression', 'a bar is pulled, or pressed'], ['method of sections', 'cut through at most three unknown bars'], ['virtual work', 'the work in a tiny imagined movement, zero in balance']],
  ask: [['A beam of 8 m carries 400 N at 2 m from the left end. What does the right support carry?', '400 × 2/8 = 100 N.'], ['A truss has 7 joints and 3 support forces. How many bars does it need?', '2 × 7 - 3 = 11.'], ['Why is the moment about a pin a good first equation?', 'The two unknown forces of the pin have no moment there.']],
},
dryfriction: {
  parts: [
    { h: 'A force that adapts', p: ['Push a heavy box lightly, and it stays. So the floor must push back with the same force. Push harder, and the floor pushes back harder, but only up to a limit. Then the box slips.', 'So friction at rest is not a fixed number. It has the value that balance needs, as long as F ≤ μ_s N. N is the force with which the surfaces press on each other, and μ_s is the coefficient of static friction. Only at the limit is F = μ_s N. After slipping starts, F = μ_k N, with μ_k a little smaller. Friction always acts against the slip. In this model the size of the surface does not matter.', 'Example: a box of 300 N, μ_s = 0.4. The limit is 120 N. If you push with 50 N, the friction is 50 N, and not 120 N.'] },
    { h: 'The angle of friction', p: ['N and F together form one force of the floor. Its angle to the normal direction is largest at the limit. This largest angle φ is the angle of friction: tan φ = μ_s N/N = μ_s.', 'On a slope of the angle θ the weight W has the parts W sin θ along the slope and W cos θ across it. The block slips if W sin θ > μ_s W cos θ, so if tan θ > μ_s. It begins to slip exactly at θ = φ, whatever its weight is.'] },
    { h: 'Slip or tip?', p: ['A high box may fall over before it slips. Work out the force for both, and the smaller one happens first. When the box is about to tip, the floor presses only at the front edge. So take moments about this edge.', 'Example: a box of 300 N is 0.5 m wide and is pushed at a height of 1 m, with μ_s = 0.4. Slipping needs 120 N. Tipping needs F × 1 = 300 × 0.25, so 75 N. It tips. If you push lower than 75/120 = 0.625 m, it slips instead.'], pic: r`             |<- 0.5 ->|
             +---------+
       F --> |         |   ---
             |    | W  |    |
             |    v    |    | h
             |         |    |
   ----------+---------*---------
                       tips about *` },
    { h: 'A rope round a post', p: ['Look at a tiny piece of rope that touches the post over the angle dθ. The pull T at both ends presses it on the post with N = T dθ. At the limit the friction lets the pull grow by dT = μT dθ. So dT/T = μ dθ. Integrate: ln(T₁/T₂) = μθ, or T₁/T₂ = e^(μθ).', 'θ is the whole angle of contact in radians, and T₁ is the larger pull. The radius of the post does not matter. The program shows how quickly the ratio grows with the number of turns for μ = 0.3.', 'A belt on a pulley follows the same law. The torque is (T₁ - T₂)r, and the power is (T₁ - T₂)v, where v is the speed of the belt.'], code: r`from math import exp, pi
for turns in (0.5, 1, 2, 3):
    ratio = exp(0.3 * 2 * pi * turns)
    print(turns, "turns:", round(ratio, 1))`, lang: 'py', out: '0.5 turns: 2.6\n1 turns: 6.6\n2 turns: 43.4\n3 turns: 285.7\n' },
    { h: 'The screw is a slope', p: ['Unroll one turn of a thread. It is a slope with the height l and the base 2πr. Here l is the lead, the way for one turn, and r is the mean radius. So tan α = l/(2πr).', 'To lift the load W, the block must be pushed up this slope against friction. The force of the slope then stands at the angle α + φ to the vertical. So the torque is M = Wr tan(α + φ). For lowering it is M = Wr tan(φ - α). If φ > α, this is positive: the screw does not run down by itself. It is self-locking.', 'Without friction M would be Wr tan α. So the efficiency is η = tan α/tan(α + φ).', 'Example: W = 10 kN, r = 15 mm, l = 6 mm, μ = 0.12. tan α = 0.0637, so α = 3.64°, and φ = 6.84°. M = 10,000 × 0.015 × tan 10.48° = 27.8 N m. η = 0.0637/0.1851 = 34%. It is self-locking.'] },
    { h: 'Clutches and the best pull', p: ['In a disc clutch a ring with the radii R₁ and R₂ is pressed on with W. A worn clutch carries T = nμW(R₁ + R₂)/2, where n is the number of pairs of faces. This is friction force × mean radius. For a new clutch with even pressure the value is a little larger.', 'To pull a block over the floor, pull slightly upwards, because this makes N smaller. The best angle is φ, and the force is W sin φ. Example: W = 100 N and μ = 0.75 give sin φ = 0.6, so 60 N instead of 75 N.'] },
  ],
  words: [['μ_s, μ_k', 'coefficients of friction at rest and in motion'], ['normal force N', 'the force that presses the surfaces together'], ['angle of friction φ', 'tan φ = μ'], ['angle of contact θ', 'the angle over which a belt touches, in radians'], ['lead', 'the way of a screw in one turn'], ['self-locking', 'the load cannot turn the screw back, φ > α'], ['efficiency η', 'useful work divided by the work put in']],
  ask: [['A box of 500 N, μ_s = 0.3, is pushed with 100 N. How large is the friction?', '100 N, because the limit is 150 N.'], ['A block begins to slip on a slope at 30°. What is μ_s?', 'tan 30° = 0.577.'], ['One turn of rope gives the ratio 5. What do two turns give?', '5² = 25, because the angle doubles in the power.']],
},
rigidbodies: {
  parts: [
    { h: 'Moving and turning at once', p: ['A small ball in school physics is only a point. A wheel or a rod is different: it can move and turn at the same time. For the turning we need partners of the known quantities. The angle θ stands for the way, ω = dθ/dt for the speed, and α = dω/dt for the acceleration.', 'The partner of force is the torque T = force × lever arm. The partner of mass is the moment of inertia I, which says how hard a body is to turn. So F = ma becomes T = Iα, and ½mv² becomes ½Iω².'] },
    { h: 'The moment of inertia', p: ['A small piece dm at the distance r from the axis has the speed ωr and the energy ½ω²r²dm. Add up all pieces: I = ∫r² dm. So mass far from the axis counts much more.', 'A ring has all its mass at r, so I = mr². For a full disc I = ½mr², for a solid ball (2/5)mr², and for a rod of length l about its middle ml²/12.', 'If the axis is moved by the distance d away from the mass centre G, then I = I_G + md². For a rod about its end: ml²/12 + m(l/2)² = ml²/3.'] },
    { h: 'Rolling', p: ['A wheel rolls without slipping if its lowest point does not slide. So this point stands still for a moment, and the whole wheel turns about it. It is called the instant centre. The speed of any point is ω × distance from it. The middle has v = ωr, and the top has 2v.', 'Every plane motion has such a centre. Draw lines at right angles to the speeds of two points. They cross at the instant centre.'], pic: r`            ----> 2v
           . - .
         /       \
        |    o----> v
         \       /
   ________' . '__________
             speed 0` },
    { h: 'Which body rolls faster?', p: ['A body rolls down a slope of the angle θ and loses the height h. Write I = mk². Energy: mgh = ½mv² + ½mk²(v/r)² = ½mv²(1 + k²/r²). With h = s sin θ and v² = 2as we get a = g sin θ/(1 + k²/r²).', 'Mass and radius disappear. Only the shape counts: k²/r² is 1 for a ring, 0.5 for a disc and 0.4 for a ball. The program uses θ = 30° and g = 10 m/s². So the ball wins.', 'Friction makes the body turn here, but it is not μN. It has only the size that rolling needs.'], code: r`for name, k in [("ring", 1), ("disc", 0.5),
                ("ball", 0.4)]:
    a = 10 * 0.5 / (1 + k)      # sin 30 = 0.5
    print(name, round(a, 2), "m/s2")`, lang: 'py', out: 'ring 2.5 m/s2\ndisc 3.33 m/s2\nball 3.57 m/s2\n' },
    { h: 'A rod that is let go', p: ['A rod of the mass m and length l is held horizontally, with a pin at one end, and is let go. Its weight acts in the middle. T = Iα gives mgl/2 = (ml²/3)α, so α = 3g/(2l). For l = 1.5 m and g = 10 m/s² this is 10 rad/s².', 'The middle of the rod accelerates with αl/2 = 3g/4. Now Newton for the whole rod: mg - R = m × 3g/4. So the pin carries only R = mg/4 in this moment, half of what it carried before.'] },
    { h: 'A blow', p: ['In a short blow the forces are very large and unknown. But both bodies feel the same force in opposite directions for the same time. So the sum of mv does not change. This is the conservation of momentum. Energy is usually lost as heat.', 'How strongly the bodies spring apart is given by e = speed of parting/speed of coming. e = 1 is an elastic impact, and with e = 0 they stay together.', 'Example: 3 kg with 4 m/s hit 1 kg at rest, e = 0.6. Momentum: 3v₁ + v₂ = 12. Parting: v₂ - v₁ = 2.4. So v₁ = 2.4 m/s and v₂ = 4.8 m/s. The energy falls from 24 J to 20.2 J.'] },
    { h: 'A blow on a body with a pin', p: ['If a body is held by a pin, the pin also gives an unknown force in the blow. But it has no moment about the pin. So use the angular momentum about the pin: for a small mass mvr, for a turning body Iω.', 'Example: a bullet of 0.02 kg with 200 m/s sticks in the lower end of a hanging rod of 1 m and 2.94 kg. Before: 0.02 × 200 × 1 = 4. After: I = 2.94/3 + 0.02 = 1.0. So ω = 4 rad/s.'] },
  ],
  words: [['moment of inertia I', '∫r² dm, how hard a body is to turn'], ['radius of gyration k', 'I = mk²'], ['instant centre', 'the point that stands still at this moment'], ['rolling without slipping', 'the lowest point has the speed 0'], ['momentum', 'mass times speed, kept in a blow'], ['coefficient of restitution e', 'parting speed divided by coming speed'], ['angular momentum', 'Iω, or mvr for a small mass']],
  ask: [['A disc of 2 kg rolls with 4 m/s. What is its kinetic energy?', '16 + 8 = 24 J.'], ['A torque of 6 N m acts on I = 3 kg m². What is ω after 5 s from rest?', 'α = 2 rad/s², so 10 rad/s.'], ['2 kg with 6 m/s hit 4 kg at rest and stick to them. What is the speed then?', '12/6 = 2 m/s.']],
},
stressstrain: {
  parts: [
    { h: 'When does a bar break?', p: ['A thick rope holds more than a thin one of the same material. So the force alone does not say if something breaks. What counts is the force per area: σ = F/A, the stress. With F in newton and A in mm² it comes out in N/mm², and this is the same as MPa.', 'In the same way the lengthening alone says little. The relative lengthening ε = δ/L is called strain. It has no unit.'] },
    { h: 'Hooke’s law', p: ['For small loads the strain is proportional to the stress: σ = Eε. E is Young’s modulus, for steel about 200 GPa = 200,000 MPa. Put in both definitions: F/A = Eδ/L, so δ = FL/(AE).', 'Example: a steel bar of 3 m and 200 mm² carries 40 kN. σ = 40,000/200 = 200 MPa, ε = 200/200,000 = 0.001, and δ = 3 mm.', 'If the area changes along the bar, add up thin slices. For a cone from the diameter D to d the sum is δ = 4FL/(πDdE). The program compares it with 1000 slices.'], code: r`from math import pi
F, L, D, d, E = 10e3, 1000, 30, 10, 200e3
n, total = 1000, 0
for i in range(n):
    x = D - (D - d) * (i + 0.5) / n
    total += F * (L / n) / (pi * x * x / 4 * E)
print(round(total, 4), "mm")
print(round(4 * F * L / (pi * D * d * E), 4), "mm")`, lang: 'py', out: '0.2122 mm\n0.2122 mm\n' },
    { h: 'Longer and thinner', p: ['A pulled bar also becomes thinner. The ratio of both strains is Poisson’s ratio ν, about 0.3 for steel. So a stress in y makes the body shorter in x: ε_x = [σ_x - ν(σ_y + σ_z)]/E.', 'Press a body with the same pressure p from all sides. Each of the three strains is -p(1 - 2ν)/E, so the volume shrinks by the share 3p(1 - 2ν)/E. The bulk modulus K is defined by: share = p/K. So E = 3K(1 - 2ν).', 'For ν = 0.5 the volume never changes. Rubber is close to this.'] },
    { h: 'Shear', p: ['A force along a surface pushes the layers over each other. The stress is τ = V/A, and the change of the right angle is γ. Hooke’s law is τ = Gγ, with the shear modulus G.', 'Pure shear is the same as pull and push at 45°, so G must follow from E and ν: E = 2G(1 + ν). If two of the constants are known, all others follow. Example: E = 210 GPa and ν = 0.3 give G = 210/2.6 = 80.8 GPa and K = 210/1.2 = 175 GPa.'], pic: r`   pull                 shear

   <--[======]-->          ______ --->
                          /     /
   longer, thinner       /     /  angle
                     <--/_____/   changes` },
    { h: 'Heat', p: ['A free bar grows by δ = αΔT L when it gets warmer by ΔT, and no stress appears. Between two stiff walls it cannot grow. The walls press it back by exactly αΔT L, so the strain αΔT is held back, and σ = EαΔT. The length does not matter.', 'If there is a gap, only the part above the gap is held back. Example: a steel bar of 2 m, α = 12 × 10⁻⁶ per °C, ΔT = 50 °C, gap 0.5 mm. It wants 1.2 mm, so 0.7 mm are held back. ε = 0.7/2000 = 0.00035, and σ = 70 MPa.'] },
    { h: 'When balance is not enough', p: ['A steel rod (200 mm², 200 GPa) stands inside an aluminium tube (400 mm², 70 GPa) of the same length. Together they carry 34 kN. Balance gives only one equation for two unknown forces. The second one comes from the geometry: both get shorter by the same amount.', 'F_s/(A_sE_s) = F_a/(A_aE_a), so the forces share like AE = 40 : 28. The steel carries 20 kN and the aluminium 14 kN. The stresses are 100 and 35 MPa.', 'For a bar between two walls with a load in between, both parts change by the same length. With the load at the distance a from the left wall and b from the right wall, the forces left and right share like b : a. The shorter part carries more.'] },
    { h: 'Pulling until it breaks', p: ['For mild steel the curve of σ over ε is first a straight line. At the yield stress σ_y the steel flows, and from here on a part of the strain stays for ever. Then the stress rises again to its largest value. After this the bar becomes thin at one place and breaks.', 'The area below the curve is energy per volume. Up to yield it is σ_y²/(2E), the resilience. Up to the break it is the toughness.'] },
  ],
  words: [['stress σ', 'force per area, in MPa'], ['strain ε', 'change of length divided by length'], ['Young’s modulus E', 'stress divided by strain'], ['Poisson’s ratio ν', 'strain across divided by strain along, without the sign'], ['shear modulus G', 'shear stress divided by the change of the angle'], ['yield stress', 'from here on the change of shape stays'], ['toughness', 'energy per volume up to the break']],
  ask: [['A rod of 100 mm² carries 15 kN. What is the stress?', '150 MPa.'], ['E = 120 GPa and ν = 0.2. What is G?', '120/2.4 = 50 GPa.'], ['A free bar becomes 100 °C hotter. What is its stress?', '0, because nothing holds it back.']],
},
mohrcircle: {
  parts: [
    { h: 'The stress depends on the cut', p: ['Pull a bar and cut it in your mind straight across: the force stands at a right angle to the cut, and there is no shear. Now cut it at a slant. The same force has a part along the cut, so there is shear, and the area is larger. So stress is not one number. It depends on the direction of the cut.', 'A material breaks at the worst cut. This lesson finds it.'] },
    { h: 'Turning the cut', p: ['Take a small square with the normal stresses σ_x and σ_y and the shear stress τ. Cut it at the angle θ and write down the balance of the small triangle. With C = (σ_x + σ_y)/2 and D = (σ_x - σ_y)/2 the result is σ = C + D cos 2θ + τ sin 2θ for the normal stress, and -D sin 2θ + τ cos 2θ for the shear stress.', 'Square σ - C and the shear stress and add them. The angle disappears, and D² + τ² remains. So all pairs (normal stress, shear stress) lie on a circle with the middle C and the radius R = √(D² + τ²). This is Mohr’s circle. Since 2θ stands in the formula, an angle on the circle is twice the real one.'], pic: r`   shear
     |          . - ~ - .        top: largest
     |       .             .     shear R
     |      .               .
   --+-----s2-------C-------s1----> normal
     |      .               .       stress
     |       .             .
     |          ' - ~ - '
              |<- R ->|` },
    { h: 'The principal stresses', p: ['On the far right and left of the circle the shear is zero. These two values are the principal stresses: σ₁ = C + R and σ₂ = C - R. They are the largest and the smallest normal stress. The direction follows from tan 2θ = τ/D.', 'The largest shear in the plane is R. It lies 90° further on the circle, so 45° further in reality.', 'Example: σ_x = 100, σ_y = 40 and τ = 40 MPa. C = 70, D = 30, R = 50. So σ₁ = 120 and σ₂ = 20 MPa. The program turns the cut. The sum of two stresses at right angles is always 2C = 140, which is a good check.'], code: r`from math import atan2, sin, cos, degrees, pi
C, D, t = 70, 30, 40
first = atan2(t, D) / 2
for a in (0, first, first + pi/4, first + pi/2):
    s = C + D * cos(2*a) + t * sin(2*a)
    q = -D * sin(2*a) + t * cos(2*a)
    print(round(degrees(a), 1), round(s), round(q))`, lang: 'py', out: '0.0 100 40\n26.6 120 0\n71.6 70 -50\n116.6 20 0\n' },
    { h: 'A thin tank', p: ['A tube with the inner pressure p, the diameter d and the thin wall t. Cut a piece of the length L lengthwise into two halves. The pressure pushes them apart with p × dL, and two walls hold with 2tLσ_h. So the hoop stress is σ_h = pd/(2t).', 'Now cut across. The pressure pushes the end away with pπd²/4, and the ring of the wall holds with πdtσ_l. So along the tube σ_l = pd/(4t), only half as much. This is why a sausage bursts along its length.', 'For a ball each cut looks like the second one, so pd/(4t) in all directions. Example: d = 600 mm, t = 6 mm, p = 2 MPa give 100 and 50 MPa in a tube.'] },
    { h: 'Do not forget the third direction', p: ['A body has three principal stresses. The true largest shear is half of the largest difference between any two of them.', 'In the tube above they are 100, 50 and about 0 across the wall. So the true value is (100 - 0)/2 = 50 MPa. The circle in the plane of the wall would give only 25 MPa. If both stresses in the plane have the same sign, the third one, zero, always matters.'] },
    { h: 'Measuring: the strain rosette', p: ['Strain gauges measure only lengthening, and no shear. So three gauges are glued on in the directions 0°, 45° and 90°. The shear strain follows from γ = 2ε₄₅ - ε₀ - ε₉₀.', 'For strains the same circle holds, with γ/2 instead of τ. Example: 500, 350 and 100 (in 10⁻⁶) give γ = 100. C = 300 and R = √(200² + 50²) = 206, so ε₁ = 506 and ε₂ = 94.', 'The stress follows from Hooke’s law in two directions: σ₁ = E(ε₁ + νε₂)/(1 - ν²). With E = 200 GPa and ν = 0.3 this is 117 MPa.'] },
  ],
  words: [['normal stress', 'at a right angle to the cut'], ['shear stress', 'along the cut'], ['principal stress', 'the normal stress on a cut without shear'], ['Mohr’s circle', 'the circle of all pairs of normal and shear stress'], ['hoop stress', 'the stress round a tube, pd/(2t)'], ['rosette', 'three strain gauges in three directions']],
  ask: [['σ_x = 50, σ_y = 50 and τ = 20 MPa. What are σ₁ and σ₂?', 'C = 50, R = 20, so 70 and 30 MPa.'], ['σ₁ = 80 and σ₂ = 30 MPa in a thin sheet. What is the true largest shear stress?', '(80 - 0)/2 = 40 MPa.'], ['A tank shall become a ball with the same d, t and p. What happens to the largest stress?', 'It is halved.']],
},
sfbmd: {
  parts: [
    { h: 'Where will the beam break?', p: ['A beam carries loads across its length and rests on supports. To choose its size we must know which place is loaded most. So we cut it in our mind at every place x, and ask what the cut must hold. These two values, drawn over x, are the shear force diagram and the bending moment diagram.'] },
    { h: 'Two things at each cut', p: ['Keep the piece to the left of the cut. The loads and supports on it usually do not balance. So the other piece must act on it with a force and a moment.', 'The shear force V is the sum of all upward forces minus all downward forces on the left piece. The bending moment M is the sum of the moments of these forces about the cut. M is positive if the beam bends like a smile.', 'Example: a beam of 6 m on two supports carries 12 kN at 2 m from the left. The left support gives 12 × 4/6 = 8 kN, the right one 4 kN. Left of the load V = 8 and M = 8x. At the load M = 16 kN m. Right of it V = 8 - 12 = -4, and M falls to 0 at the other end. In general the largest value is Pab/L.'], pic: r`            12 kN
       2 m  v       4 m
     =======================
     ^ 8                   ^ 4

   V  8 +----+
      0 +....|..............
     -4      +-------------+

   M 16      .
           /    ' .
         /          ' .
      0 +-----------------'+` },
    { h: 'The link between load, V and M', p: ['Take a thin slice dx with the load w per metre on it. The forces give dV = -w dx. The moments give dM = V dx, because the load on the slice has only a tiny lever arm. So dV/dx = -w and dM/dx = V.', 'This tells us how the diagrams look. Without load V is constant and M is a straight line. With an even load V is a slanted line and M a parabola. A single force makes a jump in V and a kink in M. A couple, a pure moment, makes a jump in M.', 'And most important: M has its largest value where V passes zero, or at an end that is fixed.'] },
    { h: 'An even load', p: ['A simple beam with the load w on its whole length L: each support gives wL/2. At x we have M = wLx/2 - wx²/2. In the middle M = wL²/8. Example: 5 kN/m on 8 m give 40 kN m.', 'If the load covers only a part, find V = 0 first. In the program 6 kN/m act on the left half of a beam of 8 m. The left support gives 24 × 6/8 = 18 kN. V = 18 - 6x = 0 at x = 3 m, and M = 27 kN m. It is not the middle of the beam.'], code: r`def V(x): return 18 - 6 * min(x, 4)
def M(x):
    q = min(x, 4)               # loaded length
    return 18 * x - 6 * q * (x - q / 2)
for x in (0, 2, 3, 4, 8):
    print(x, V(x), M(x))`, lang: 'py', out: '0 18 0.0\n2 6 24.0\n3 0 27.0\n4 -6 24.0\n8 -6 0.0\n' },
    { h: 'Cantilevers and overhangs', p: ['A cantilever is fixed at one end and free at the other. At the free end M = 0, and the wall holds the largest moment: PL for a force at the end, wL²/2 for an even load.', 'Overhang: a beam rests at 0 and 6 m, carries 12 kN at 3 m and 9 kN at its free end at 8 m. Moments about the right support: R × 6 = 12 × 3 - 9 × 2, so the left support gives 3 kN. M is 9 kN m at 3 m and -18 kN m at the right support.', 'So M changes its sign in between: 9 - 9(x - 3) = 0 at x = 4 m. Such a place is called a point of contraflexure. Left of it the beam smiles, right of it the bend goes the other way. Concrete beams need their steel on the other side there.'] },
    { h: 'Both ends fixed', p: ['If the walls hold the ends so that they cannot turn, they take a part of the moment. With an even load the ends get wL²/12 and the middle only wL²/24, together again wL²/8. With a force in the middle it is PL/8 at the ends and in the middle.', 'These values need the deflection of the beam, because balance alone has too few equations. The lesson on deflection shows how.'] },
  ],
  words: [['shear force V', 'the force along the cut, sum of the forces on one side'], ['bending moment M', 'sum of the moments of these forces about the cut'], ['simple beam', 'a beam on two supports at its ends'], ['cantilever', 'a beam fixed at one end only'], ['couple', 'a pure moment without a force'], ['contraflexure', 'M passes zero, and the bend changes its side']],
  ask: [['A simple beam of 4 m carries 10 kN in its middle. What is the largest M?', 'PL/4 = 10 kN m.'], ['M(x) = 10x - x² in kN m. Where is M largest, and how large is it?', 'V = 10 - 2x = 0 at 5 m, M = 25 kN m.'], ['What does V do at a single force of 7 kN?', 'It jumps by 7 kN.']],
},
beamstress: {
  parts: [
    { h: 'From moment to stress', p: ['The last lesson gave the bending moment M at each cut. Now we ask how the material inside carries it. A ruler bends easily when it lies flat, but hardly when it stands on its edge. So not only the area counts, but also where the material is.'] },
    { h: 'Why the stress grows with the distance', p: ['When a beam bends like a smile, its lower side gets longer and its upper side shorter. In between lies a layer that keeps its length, the neutral axis. Let R be the radius of the bend there. A layer at the distance y has the length (R + y)φ instead of Rφ, so its strain is y/R. With Hooke’s law σ = Ey/R.', 'The moment of all these stresses is M = ∫σy dA = (E/R)∫y² dA. The integral I = ∫y² dA is the second moment of area. So M/I = E/R = σ/y, and σ = My/I.', 'A bent beam has no pull as a whole, so ∫y dA = 0. This means that the neutral axis passes through the centre of the area.'], pic: r`   pressed   <------|
              <-----|
                <---|
   neutral  - - - - + - - - -  stress 0
                    |--->
                    |----->
   pulled           |------>` },
    { h: 'I and Z', p: ['For a rectangle of the width b and height h, I = ∫y²b dy from -h/2 to h/2 = bh³/12. For a circle I = πd⁴/64.', 'The largest stress is at the edge: σ_max = M/Z with Z = I/y_max. For a rectangle Z = bh²/6. So strength goes with h², and stiffness with h³.', 'Example: 50 mm wide, 120 mm high, M = 6 kN m. Z = 50 × 14,400/6 = 120,000 mm³. σ = 6 × 10⁶/120,000 = 50 MPa. Lying flat, Z is only 50,000 mm³, and σ = 120 MPa.'] },
    { h: 'Shapes made of parts', p: ['For an axis at the distance d from the own centre of a part: I = I_c + Ad². So material far outside brings much. This is the idea of the I-beam.', 'The program compares a square and an I-beam with the same area of 3080 mm². The I-beam is 200 mm high and 100 mm wide, with flanges of 10 mm and a web of 6 mm. I is the large rectangle minus the empty sides. It is about 26 times stiffer.'], code: r`area = 2 * 100 * 10 + 6 * 180
square = area**2 / 12               # side^4 / 12
ibeam = (100 * 200**3 - 94 * 180**3) / 12
print(area, round(square), round(ibeam))
print(round(ibeam / square, 1), "times")`, lang: 'py', out: '3080 790533 20982667\n26.5 times\n' },
    { h: 'A T-beam, step by step', p: ['The flange is 100 × 20 mm, and below it is a web of 20 × 100 mm. First the centre, measured from the bottom: (2000 × 110 + 2000 × 50)/4000 = 80 mm.', 'Then I with the shift rule. Flange: 100 × 20³/12 + 2000 × 30² = 1.867 × 10⁶. Web: 20 × 100³/12 + 2000 × 30² = 3.467 × 10⁶. Together 5.33 × 10⁶ mm⁴.', 'The edges have the distances 40 mm above and 80 mm below. So the stress below is twice as large as above.'] },
    { h: 'Shear stress in a beam', p: ['Lay two planks loosely on each other and bend them: they slide. In a solid beam the material prevents this sliding, so a shear stress acts between the layers: τ = VQ/(Ib). V is the shear force, b the width at this height, and Q the area above this height × the distance of its centre from the neutral axis.', 'At the edge Q = 0, so τ = 0. In the middle of a rectangle Q = (bh/2)(h/4) = bh²/8, and τ = 1.5 V/(bh). For a circle the factor is 4/3. So bending stress is largest at the edge, and shear stress is largest at the neutral axis.'] },
    { h: 'Pushing beside the middle', p: ['A column carries F at the distance e from its centre. This is the same as F in the centre and the moment Fe. The stresses add: σ = F/A ± Fe/Z.', 'The far edge is just without stress if F/(bh) = 6Fe/(bh²), so e = h/6. If the load stays within the middle third, no pull appears. This matters for walls of brick, which cannot bear pull.'] },
  ],
  words: [['neutral axis', 'the layer without bending stress'], ['second moment of area I', '∫y² dA, in mm⁴'], ['section modulus Z', 'I divided by the largest distance y'], ['flange, web', 'the wide outer parts and the thin middle of an I-beam'], ['Q', 'area above a layer times the distance of its centre'], ['middle third', 'a push within it makes no pull']],
  ask: [['A beam has Z = 200,000 mm³ and M = 10 kN m. What is the largest stress?', '10⁷/200,000 = 50 MPa.'], ['The height of a rectangle is made 3 times larger. What happens to strength and stiffness?', 'Strength × 9, stiffness × 27.'], ['A rectangle of 50 × 100 mm carries V = 20 kN. What is the largest shear stress?', '1.5 × 20,000/5000 = 6 MPa.']],
},
deflection: {
  parts: [
    { h: 'Strong, but too soft', p: ['A floor can be strong enough and still sag so much that the doors stick. So the engineer also needs the deflection y, the way the beam moves down. And there is a second reason: if a beam has more supports than necessary, only the deflection gives the missing equations.'] },
    { h: 'The equation of the bent beam', p: ['The last lesson gave M/I = E/R, so the curvature is 1/R = M/(EI). For a small slope the curvature is the second derivative y″. So EI y″ = M(x). EI is called the bending stiffness. Integrate once for the slope θ = y′ and once more for y. The supports give the two constants.', 'Cantilever with the force P at its free end. Count x from the wall and y downwards: EI y″ = P(L - x). At the wall y′ = 0 and y = 0. So EI y′ = P(Lx - x²/2) and EI y = P(Lx²/2 - x³/6). At the end, x = L: slope PL²/(2EI) and deflection PL³/(3EI).', 'Example: P = 400 N, L = 1.5 m, EI = 15,000 N m². δ = 400 × 3.375/45,000 = 0.03 m.'], pic: r`   wall|
       |============ . _          P
       |                  ' - .   |
       |                        ' v
       |                          '  --- δ
         |<--------- L --------->|` },
    { h: 'Results worth knowing', p: ['Cantilever: force at the end PL³/(3EI), even load wL⁴/(8EI). Simple beam: force in the middle PL³/(48EI), even load 5wL⁴/(384EI).', 'The power of L is the important point. If the span is doubled, a force bends the beam 8 times as much, and an even load 16 times.'] },
    { h: 'Adding cases', p: ['The equation is linear. So the deflections of several loads at the same place simply add. This is superposition.', 'Example: a force P in the middle of a cantilever. Under the force δ = P(L/2)³/(3EI) = PL³/(24EI). The rest of the beam has no moment, so it stays straight and follows the slope P(L/2)²/(2EI). Over the length L/2 this adds PL³/(16EI). At the end: 1/24 + 1/16 = 5/48, so 5PL³/(48EI).', 'A support too many: a cantilever with an even load rests on a prop at its end. The prop force R must lift the end back to 0: RL³/(3EI) = wL⁴/(8EI), so R = 3wL/8.'] },
    { h: 'The way over energy', p: ['A bent beam stores energy like a spring: U = ∫M²/(2EI) dx. Castigliano’s theorem says that the deflection at a force P, in its direction, is δ = ∂U/∂P.', 'Check it with the cantilever. Counted from the free end M = Px, so U = P²L³/(6EI), and ∂U/∂P = PL³/(3EI). If there is no force at the place in question, add one, take the derivative, and then set the force to 0.'] },
    { h: 'A falling weight', p: ['A weight W falls from the height h on a beam that acts like a spring with the constant k. Resting, it would make δ_st = W/k. At the lowest point all energy is in the beam: W(h + δ) = ½kδ². With W = kδ_st this is a quadratic equation, and its solution is δ = δ_st(1 + √(1 + 2h/δ_st)).', 'The stress grows by the same factor. Even for h = 0, when the weight is put on suddenly, the factor is 2. The program uses δ_st = 2 mm.'], code: r`from math import sqrt
st = 2                         # mm
for h in (0, 3, 8, 24):        # mm
    f = 1 + sqrt(1 + 2 * h / st)
    print("h =", h, " factor", f, " bends", f * st)`, lang: 'py', out: 'h = 0  factor 2.0  bends 4.0\nh = 3  factor 3.0  bends 6.0\nh = 8  factor 4.0  bends 8.0\nh = 24  factor 6.0  bends 12.0\n' },
  ],
  words: [['deflection', 'how far a point of the beam moves down'], ['bending stiffness EI', 'moment divided by curvature'], ['slope θ', 'the angle of the bent beam, y′'], ['superposition', 'add the results of single loads'], ['prop', 'an extra support'], ['Castigliano', 'deflection at a force = ∂U/∂P'], ['impact factor', 'how many times larger the effect of a falling weight is']],
  ask: [['A simple beam with a force in the middle sags 3 mm. What happens with twice the length?', '8 × 3 = 24 mm.'], ['What are slope and deflection at a fixed end?', 'Both are 0.'], ['δ_st = 1 mm and h = 4 mm. How far does the beam bend?', '1 + √9 = 4 mm.']],
},
torsioncolumns: {
  parts: [
    { h: 'Two ways to fail without bending loads', p: ['A drive shaft is twisted, and a slim column is pressed along its length. Both look simple, but the danger is different. A shaft fails when its surface is stressed too much. A slim column fails although its stress is low: it suddenly jumps aside.'] },
    { h: 'Torsion', p: ['Draw a straight line along a shaft and twist it by the angle θ over the length L. A point at the radius r moves by rθ, so the line becomes slanted by γ = rθ/L. With Hooke’s law τ = Gγ = Grθ/L. The stress is zero in the middle and largest at the surface.', 'The torque is the sum of all stresses × their lever arms: T = ∫τr dA = (Gθ/L)∫r² dA. The integral J is the polar second moment of area, J = πd⁴/32 for a full circle. So T/J = τ/r = Gθ/L. For the surface of a full shaft τ = 16T/(πd³).', 'Example: T = 600 N m, d = 40 mm. τ = 16 × 600,000/(π × 64,000) = 47.7 MPa. With G = 80 GPa the twist over 1 m is TL/(GJ) = 0.030 rad = 1.7°.'] },
    { h: 'Why shafts are hollow', p: ['The material near the middle has little stress and a small lever arm. So leave it out and put it outside. A tube with 50 mm outside and 30 mm inside has the same area as a full shaft of 40 mm, because 50² - 30² = 40². So it has the same weight. J = π(D⁴ - d⁴)/32.'], code: r`from math import pi
T = 600e3                       # N mm
for D, d in ((40, 0), (50, 30)):
    J = pi * (D**4 - d**4) / 32
    print(D, d, round(T * D / 2 / J, 1), "MPa")`, lang: 'py', out: '40 0 47.7 MPa\n50 30 28.1 MPa\n' },
    { h: 'Power', p: ['Power is torque × angular speed: P = Tω = 2πNT/60, with N in turns per minute. Example: 50 N m at 1200 per minute are 50 × 125.7 = 6.3 kW. For the same power a slow shaft needs a large torque, and so a thick diameter.', 'If bending M and torsion T act together, use T_e = √(M² + T²). This torque alone would make the same largest shear stress.'] },
    { h: 'Buckling', p: ['Press a slim bar with pins at both ends. Suppose it is bent a little, by y at the place x. Then the force P has the lever arm y and makes the moment Py, which bends the bar further. The stiffness EI works against it. EI y″ = -Py.', 'This is the equation of a swing: y = A sin(x√(P/EI)). At the other end y must be 0 again, so L√(P/EI) = π. This gives the critical load P_cr = π²EI/L². Below it the bar springs back. At P_cr it jumps aside.', 'The strength of the steel does not appear, only E. And I must be the smaller one, because the bar bends where it is easiest.'], pic: r`     P          P          P          P
     v          v          v          v
     o          |         |||        |||
    (          /           \          \
    (         |             )          )
    (         |             )          )
     o       |||           |||         o
   pins     free top      both fixed  fixed, pin
   L_e=L    L_e=2L        L_e=L/2     L_e=0.7L` },
    { h: 'Other ends, other lengths', p: ['The equation is the same for every case, only the length of half a sine wave is different. So write P_cr = π²EI/L_e² with the effective length L_e: L for pins at both ends, 2L for one fixed and one free end, L/2 for both ends fixed, 0.7L for one fixed end and one pin.', 'Example: a steel bar of 20 × 30 mm and 1 m. The smaller I is 30 × 20³/12 = 20,000 mm⁴. With pins P_cr = π² × 200,000 × 20,000/10⁶ = 39.5 kN. With a free top it is a quarter, 9.9 kN, and with both ends fixed four times as much, 158 kN.'] },
    { h: 'When Euler’s formula is wrong', p: ['The steel above with σ_y = 250 MPa would be crushed at 600 × 250 = 150 kN. So with two fixed ends the formula gives more than the steel can bear. The formula is good only for slim bars.', 'Slimness is measured by λ = L_e/k with k = √(I/A). Then the critical stress is π²E/λ². It is smaller than σ_y only for λ > π√(E/σ_y), here about 89. With pins the bar has λ = 1000/5.77 = 173, so Euler is right there.'] },
  ],
  words: [['torque T', 'a moment that twists'], ['polar second moment J', '∫r² dA, πd⁴/32 for a full shaft'], ['angle of twist θ', 'TL/(GJ), in radians'], ['buckling', 'a slim bar under push jumps aside'], ['critical load P_cr', 'the load at which it buckles'], ['effective length L_e', 'the length of half a sine wave of the bent bar'], ['slenderness λ', 'effective length divided by k']],
  ask: [['The diameter of a shaft is made 3 times larger. How much more torque does it carry at the same stress?', '27 times more, because it goes with d³.'], ['A column with pins buckles at 60 kN. What does it bear with a free top?', 'A quarter, 15 kN.'], ['Does stronger steel help a very slim column?', 'No. Only E, I and the length count.']],
},
mechanisms: {
  parts: [
    { h: 'From turning to any motion', p: ['A motor only turns. But a wiper must swing, and a piston must go to and fro. A mechanism is a chain of stiff parts, called links, that changes one motion into another. The links are connected by joints. One link is fixed to the ground and is called the frame.', 'Three questions are always asked. Can it move? Which links turn fully? How fast is each point?'] },
    { h: 'Counting the freedom', p: ['A free link in a plane can move in 3 ways: along x, along y, and turn. With n links and a fixed frame this makes 3(n - 1). A pin forces two points to stay together and takes away 2 ways. A slider also takes 2. A contact that rolls and slides, as between teeth or at a cam, takes only 1.', 'So the degree of freedom is F = 3(n - 1) - 2j - h, with j pins and sliders, and h such contacts. F = 1 means that one motor fixes all motions. F = 0 is a stiff frame.', 'Four bars with four pins: F = 9 - 8 = 1. Five bars with five pins: F = 12 - 10 = 2. If three links meet in one pin, count it twice.'] },
    { h: 'Can a link turn fully?', p: ['Let s be the shortest and l the longest of four bars, and p and q the other two. Grashof’s rule says: if s + l ≤ p + q, the shortest link can turn fully against the others. If not, no link can.', 'The type then depends on which link is fixed. Shortest link fixed: both its neighbours turn fully, a double crank. A neighbour of the shortest link fixed: a crank-rocker, one link turns and the other swings. The link opposite the shortest one fixed: a double rocker.', 'Example: 40, 100, 120 and 130 mm. 40 + 130 = 170 ≤ 220, so the 40 mm link can turn.'], pic: r`              coupler
          o--------------o
         /                \
        /  crank           \  rocker
       /   turns            \ swings
      o======================o
              frame` },
    { h: 'Crank and piston', p: ['In an engine the crank of the radius r turns with ω, and a rod of the length l drives the piston. With n = l/r its acceleration towards the crankshaft is about rω²(cos θ + cos 2θ/n). θ = 0 is the position where the piston is farthest from the crankshaft.', 'There it is largest: rω²(1 + 1/n). Example: r = 40 mm, l = 160 mm, ω = 150 rad/s. rω² = 900 m/s², n = 4, so 1125 m/s², more than 100 times g. The program shows three positions.'], code: r`from math import cos, radians
r, w, n = 0.04, 150, 4
for deg in (0, 90, 180):
    t = radians(deg)
    a = r * w * w * (cos(t) + cos(2 * t) / n)
    print(deg, round(a), "m/s2")`, lang: 'py', out: '0 1125 m/s2\n90 -225 m/s2\n180 -675 m/s2\n' },
    { h: 'Instant centres', p: ['Two links that move against each other have at each moment one common point with the same speed. This is their instant centre. A pin is such a point. n links have n(n - 1)/2 pairs, so a four-bar chain has 6 centres.', 'Kennedy’s theorem: the three centres of any three links lie on one straight line. So the missing centres are found as the crossing of two lines. Then speeds follow from ω × distance.'] },
    { h: 'Coriolis acceleration', p: ['A slider moves outwards with v on an arm that turns with ω. Its speed across the arm is rω. In dt two things change. First r grows, so the speed across grows by v dt × ω. Second the direction of v itself turns by ω dt, which also gives v ω dt across the arm.', 'Both parts point the same way. So there is an acceleration 2vω across the arm, even if v and ω are constant. Example: v = 0.3 m/s and ω = 10 rad/s give 6 m/s². It appears always when something slides on a turning link.'] },
    { h: 'Going back quickly', p: ['A cutting machine works only in the forward stroke, so the return should be fast. In a quick-return mechanism a crank of the radius r turns evenly and moves a swinging lever whose pivot is at the distance d. The crank needs the angle α = 2 arccos(r/d) for the return and 360° - α for the cut.', 'Example: r = 100 mm and d = 200 mm give α = 120°. So the ratio of the times is 240/120 = 2.'] },
  ],
  words: [['link', 'a stiff part of a mechanism'], ['degree of freedom', 'the number of drives that fix all motions'], ['crank, rocker', 'a link that turns fully, and one that swings'], ['coupler', 'the link that joins crank and rocker'], ['instant centre', 'the common point of two links with the same speed'], ['Coriolis acceleration', '2vω, for sliding on a turning link'], ['quick return', 'the way back takes less time']],
  ask: [['A chain has 6 links, 6 pins and 2 rolling-sliding contacts. What is F?', '15 - 12 - 2 = 1.'], ['Links of 30, 60, 70 and 110 mm. Can one of them turn fully?', 'No, because 140 > 130.'], ['How many instant centres do 5 links have?', '10.']],
},
geartrains: {
  parts: [
    { h: 'Fast and weak into slow and strong', p: ['An electric motor turns fast but with little torque. A wheel needs the opposite. Gears change one into the other. Without losses the power Tω stays the same, so half the speed means twice the torque.'] },
    { h: 'Two gears', p: ['Think of two round discs that roll on each other. At the contact both have the same speed: ω₁r₁ = ω₂r₂. These circles are the pitch circles. Teeth only prevent slipping. Both gears must have teeth of the same size, so the number of teeth z goes with the radius: ω₁/ω₂ = z₂/z₁. The gears turn in opposite directions.', 'The size of a tooth is given by the module m = d/z in mm, where d is the pitch diameter. So d = mz, and the distance of the axes is m(z₁ + z₂)/2. Example: m = 3 mm with 20 and 60 teeth gives 120 mm and the ratio 3.', 'If a small gear runs inside a ring gear, both turn in the same direction, and the distance is m(z₂ - z₁)/2.'] },
    { h: 'The shape of the teeth', p: ['The ratio must stay exact while the teeth slide on each other. For this the line at a right angle to both tooth surfaces must always pass through the same point, where the pitch circles touch. Teeth in the shape of an involute do this. An involute is the curve that the end of a thread draws when it is unwound from a circle.', 'The direction of the tooth force differs from the common tangent by the pressure angle φ, usually 20°.', 'If a gear has too few teeth, the other gear cuts into their feet. This is interference. To run with a straight rack a gear needs at least 2/sin²φ teeth, for 20° 17.1, so 18.'] },
    { h: 'Trains of gears', p: ['Simple train: one gear on each shaft. Gears in between, idlers, change only the direction, because their number of teeth cancels in the product.', 'Compound train: two gears sit on the same shaft. The ratio is the product of the driven teeth divided by the product of the driving teeth. Example: 15 drives 45, and on the same shaft 20 drives 80. The ratio is 3 × 4 = 12, so 1440 turns per minute become 120.'] },
    { h: 'A gear that travels: the epicyclic train', p: ['In the middle is the sun, outside the ring with teeth inside, and between them planets on an arm that turns too. Ring and sun satisfy z_ring = z_sun + 2z_planet, because the diameters add in this way.', 'The trick: sit on the arm. From there all axes stand still, and the speeds are ω - ω_arm. For these the usual ratio holds: (ω_ring - ω_arm)/(ω_sun - ω_arm) = -z_sun/z_ring. The sign is minus, because sun and ring turn in opposite directions seen from the arm.'], pic: r`         ring (teeth inside)
        . - - ~ ~ - - .
      '     ( P )       '
     :        |          :
     :      ( S )---arm  :
     :         \         :
      .        ( P )    .
        ' - - ~ ~ - - '
     S sun, P planets on the arm` },
    { h: 'Solving it', p: ['Example: sun 30 teeth, ring 90 teeth and fixed, sun speed 200. (0 - a)/(200 - a) = -1/3. So 3a = 200 - a, and a = 50. The arm turns 4 times slower than the sun, in the same direction.', 'One and the same gear gives other ratios if another part is held. This is how automatic gearboxes work. The program solves the equation for the arm.'], code: r`def arm(sun, ring, zs=30, zr=90):
    e = -zs / zr
    return round((ring - e * sun) / (1 - e), 1)
print("ring fixed:", arm(200, 0))
print("sun fixed:", arm(0, 200))
print("both 200:", arm(200, 200))`, lang: 'py', out: 'ring fixed: 50.0\nsun fixed: 150.0\nboth 200: 200.0\n' },
    { h: 'Torques', p: ['The gearbox as a whole does not begin to turn, so the three outer torques add to zero: T_sun + T_arm + T_ring = 0. Without losses the powers also add to zero.', 'Example from above with 20 N m at the sun. The power is the same at the arm, which is 4 times slower, so it delivers 80 N m. The ring must be held with 80 - 20 = 60 N m.'] },
  ],
  words: [['pitch circle', 'the circle on which gears would roll without teeth'], ['module m', 'pitch diameter divided by the number of teeth'], ['involute', 'the usual curve of a tooth'], ['interference', 'a tooth cuts into the foot of the other'], ['idler', 'a gear in between that changes only the direction'], ['compound train', 'two gears on one shaft'], ['epicyclic train', 'planets travel round a sun on an arm']],
  ask: [['m = 2 mm, z = 30 and 70. What is the distance of the axes?', '100 mm.'], ['10 drives 40, and on this shaft 15 drives 75. What is the ratio?', '4 × 5 = 20.'], ['The sun has 20 teeth, the ring 80 and is fixed. How many times slower is the arm?', '1 + 80/20 = 5 times.']],
},
flywheels: {
  parts: [
    { h: 'Four effects of turning masses', p: ['An engine pushes in jerks, a wheel that is not even shakes, and a fast rotor resists being turned to another direction. This lesson treats four tasks: storing energy, keeping the speed, removing shaking, and finding the force of a tilted rotor.'] },
    { h: 'The flywheel', p: ['A heavy wheel stores the energy ½Iω². If the machine gives too much for a moment, the wheel becomes a little faster, and later it gives the energy back. Between its largest and smallest speed the energy is ΔE = ½I(ω_max² - ω_min²) = I × (ω_max + ω_min)/2 × (ω_max - ω_min).', 'The first factor is the mean speed ω. The swing is given as a share of it: C_s = (ω_max - ω_min)/ω. So ΔE = Iω²C_s. Since ω is squared, a fast shaft needs a much smaller wheel.', 'Example: a press needs 5 kJ for each punch, every 2 s, and the punch lasts 0.4 s. A motor of 2.5 kW is enough on average. During the punch it gives only 1 kJ, so the flywheel must give 4 kJ. With ω = 25 rad/s and C_s = 0.05, I = 4000/(625 × 0.05) = 128 kg m².'] },
    { h: 'The governor', p: ['A flywheel works inside one turn. If the load changes for a long time, the fuel must change. A governor does this. In the Watt governor two balls turn with the shaft on slanted arms. The faster it turns, the further they move outwards and up, and a lever closes the fuel valve.', 'For a ball at the radius r, the height h below the point where its arm meets the axis: the moments of mrω² and mg about this point are equal, mrω²h = mgr. So h = g/ω². At 60 turns per minute h = 24.8 cm, at 120 only 6.2 cm. At high speeds h hardly changes any more, so it suits only slow machines.'] },
    { h: 'Balancing in one plane', p: ['A mass m at the radius r pulls outwards with mrω². Several masses in one plane are in balance if the vectors mr add to zero. ω is the same for all and cancels.', 'The program adds three masses with mr = 2, 3 and 1 kg m at 0°, 90° and 210°. The balance mass must lie opposite to the sum.'], code: r`from math import cos, sin, radians, hypot, atan2, pi
x = y = 0
for mr, deg in [(2, 0), (3, 90), (1, 210)]:
    x += mr * cos(radians(deg))
    y += mr * sin(radians(deg))
angle = (atan2(-y, -x) * 180 / pi) % 360
print("mr =", round(hypot(x, y), 2), "at", round(angle, 1))`, lang: 'py', out: 'mr = 2.75 at 245.6\n' },
    { h: 'Balancing in two planes', p: ['If equal masses sit at opposite sides but at different ends of a shaft, the forces cancel. At rest the shaft stays in any position, so it is statically balanced. But in motion the two forces form a couple, and the bearings are shaken. Dynamic balance also needs Σmrl = 0, with l the distance along the shaft. Two balance masses in two planes are always enough.', 'A piston moves to and fro. Its force is mrω²(cos θ + cos 2θ/n), with n = rod length/crank radius. The first part is called first order, the second one second order. It is n times smaller but twice as fast. In a usual four-cylinder engine the first order cancels, and the second remains.'], pic: r`          ^ force
          |
         [m]
   =======+===================
   bearing              +    bearing
                       [m]
                        |
                        v force
   forces cancel, the couple remains` },
    { h: 'The gyroscope', p: ['A turning rotor has the angular momentum Iω, a vector along its axis. If the axis is swung round with the speed ω_p, the vector changes its direction by Iω × ω_p dt in the time dt. A change of angular momentum needs a couple: C = Iωω_p. It acts at a right angle to both turns.', 'Example: the rotor of a ship has I = 15 kg m² and turns with 300 rad/s. The ship turns with 0.04 rad/s. C = 180 N m. The rotor pushes back on the ship with the same couple, so the bow goes up or down. Which one depends on the two directions of turning.'] },
  ],
  words: [['coefficient C_s', 'swing of the speed divided by the mean speed'], ['governor', 'changes the fuel when the load changes'], ['static balance', 'the vectors mr add to zero'], ['dynamic balance', 'forces and couples add to zero'], ['first, second order', 'parts of the piston force with θ and with 2θ'], ['precession ω_p', 'the slow swinging of the axis of a rotor'], ['gyroscopic couple', 'Iωω_p']],
  ask: [['I = 20 kg m², ω = 30 rad/s and C_s = 0.02. What is ΔE?', '20 × 900 × 0.02 = 360 J.'], ['mr = 6 at 0° and mr = 8 at 90°. Which mr balances them?', '10, opposite to the sum.'], ['Which device keeps the speed even inside one turn?', 'The flywheel.']],
},
freevibration: {
  parts: [
    { h: 'Why things swing', p: ['Pull a mass that hangs on a spring, and let it go. The spring pulls it back to the middle. But there the mass is fast and runs on to the other side. So it swings, and nobody pushes it. This is a free vibration. Every machine and every building has such a rhythm of its own. An engineer must know it, because a small push in the same rhythm can become dangerous.'] },
    { h: 'The natural frequency', p: ['Let x be the distance from the rest position. The spring of stiffness k gives the force -kx, so mx″ = -kx. Try x = X cos ωt: -mω² = -k. So ω_n = √(k/m), in rad/s, and f = ω_n/(2π) in Hz.', 'Example: k = 800 N/m and m = 2 kg give ω_n = 20 rad/s, or 3.2 swings per second. How far it was pulled does not matter.', 'The weight only moves the rest position down by δ_st = mg/k. Since k/m = g/δ_st, we also have ω_n = √(g/δ_st). So measure the sag, and you know the frequency.'] },
    { h: 'Springs together', p: ['Side by side, both springs get the same stretch and their forces add: k = k₁ + k₂. In a row, both carry the same force and their stretches add: 1/k = 1/k₁ + 1/k₂. So a spring cut in half is twice as stiff.', 'Beams are springs too. A cantilever with a mass at its end has k = 3EI/L³.'], pic: r`   side by side         in a row

   =========           =====
    |     |              |
    k1    k2             k1
    |     |              |
   [   m   ]             k2
                         |
   k = k1 + k2          [m]   1/k = 1/k1 + 1/k2` },
    { h: 'The energy way', p: ['If a body also turns, energy is easier. Without losses kinetic + potential energy is constant. Example: a cylinder rolls without slipping, and a spring holds its axle. The kinetic energy is ½mv² + ½(½mr²)(v/r)² = ¾mv², and the potential energy is ½kx².', 'It is the same as for a mass of 1.5m that only slides. So ω_n = √(2k/(3m)). With m = 6 kg and k = 900 N/m this is 10 rad/s.'] },
    { h: 'Damping', p: ['A damper gives a force against the speed: -cv. The equation becomes mx″ + cx′ + kx = 0. Try x = e^(st): ms² + cs + k = 0. The sign of c² - 4km decides. The limit c_c = 2√(km) is called critical damping, and ζ = c/c_c is the damping ratio.', 'ζ < 1: it swings with ω_d = ω_n√(1 - ζ²), and the swings become smaller. ζ > 1: it creeps back without swinging. ζ = 1: the border, where it comes back as fast as possible without swinging.'] },
    { h: 'Reading the damping from the swings', p: ['For ζ < 1 the peaks follow e^(-ζω_n t). From one peak to the next the time is 2π/ω_d. So the ratio of two neighbouring peaks is always the same, and its logarithm is δ = ln(x₁/x₂) = 2πζ/√(1 - ζ²). δ is called the logarithmic decrement. For small ζ it is about 2πζ.', 'Over n swings δ = (1/n) ln(x₀/x_n). The program shows the peaks for m = 2 kg, k = 800 N/m and c = 8 N s/m, so c_c = 80 and ζ = 0.1. Each peak has only 53% of the one before.'], code: r`from math import sqrt, pi, exp
m, k, c = 2, 800, 8
z = c / (2 * sqrt(k * m))
d = 2 * pi * z / sqrt(1 - z * z)
print("zeta", z, " delta", round(d, 3))
print([round(10 * exp(-n * d), 2) for n in range(5)])`, lang: 'py', out: 'zeta 0.1  delta 0.631\n[10.0, 5.32, 2.83, 1.5, 0.8]\n' },
    { h: 'Two masses, two rhythms', p: ['Two equal masses m stand in a row between two walls, joined by three equal springs k. If both move the same way, the middle spring does nothing, and ω² = k/m. If they move against each other, the middle spring is stretched twice, and ω² = 3k/m.', 'In general a system with two free movements has two natural frequencies. They follow from det(K - ω²M) = 0, which is an eigenvalue problem.'] },
  ],
  words: [['natural frequency ω_n', 'the rhythm of a free swing, √(k/m)'], ['static sag δ_st', 'the stretch under the own weight'], ['critical damping c_c', '2√(km)'], ['damping ratio ζ', 'c divided by c_c'], ['ω_d', 'the frequency with damping'], ['logarithmic decrement δ', 'the logarithm of the ratio of two peaks'], ['degree of freedom', 'a movement that is possible on its own']],
  ask: [['k = 1800 N/m and m = 2 kg. What is ω_n?', '30 rad/s.'], ['Two springs of 400 N/m stand in a row. What is their stiffness together?', '200 N/m.'], ['The mass is made 4 times larger. What happens to ω_n?', 'It is halved.']],
},
forcedvibration: {
  parts: [
    { h: 'Somebody pushes again and again', p: ['A motor that is not quite even pushes its floor in each turn. Now the body does not swing in its own rhythm, but in the rhythm ω of the push. How large the swing becomes depends on the ratio r = ω/ω_n of the two rhythms. If r is near 1, small pushes add up to very large swings. This is resonance.'] },
    { h: 'The size of the swing', p: ['mx″ + cx′ + kx = F₀e^(jωt). Try x = Xe^(jωt). Each derivative gives a factor jω, so X(k - mω² + jcω) = F₀. Divide by k and take the size: X = (F₀/k)/√((1 - r²)² + (2ζr)²). ζ is the damping ratio of the last lesson.', 'F₀/k is the stretch under a resting force. The rest is the magnification. For a slow push it is 1. At r = 1 it is 1/(2ζ), so 5 for ζ = 0.1. For a very fast push the mass cannot follow, and it goes to 0.'] },
    { h: 'How much reaches the floor?', p: ['The floor feels the force of spring and damper together, k + jcω times X. The share that arrives is the transmissibility TR = √(1 + (2ζr)²)/√((1 - r²)² + (2ζr)²).', 'The program prints the magnification and TR for ζ = 0.1. At r = √2 TR is 1 for every damping. Only above it less than the whole force arrives.'], code: r`from math import sqrt
z = 0.1
for r in (0.5, 1, sqrt(2), 3, 5):
    n = sqrt((1 - r*r)**2 + (2*z*r)**2)
    tr = sqrt(1 + (2*z*r)**2) / n
    print(round(r, 2), round(1/n, 2), round(tr, 2))`, lang: 'py', out: '0.5 1.32 1.33\n1 5.0 5.1\n1.41 0.96 1.0\n3 0.12 0.15\n5 0.04 0.06\n' },
    { h: 'Isolating a machine', p: ['So r must be larger than √2, and better 3 or more. ω is given by the machine. So ω_n must be small, and the springs must be soft. This surprises many people, who would take stiff ones.', 'Without damping TR = 1/(r² - 1). Example: a machine of 200 kg runs at 1500 per minute, so ω = 157 rad/s. Only 10% may arrive: r² = 11, and ω_n² = 157²/11 = 2243. So k = mω_n² = 449 kN/m. The machine sinks by g/ω_n² = 4.4 mm.', 'Above √2 more damping lets more force through. But some is needed, because the machine must pass the resonance at each start.'] },
    { h: 'An uneven rotor', p: ['A rotor with a small extra mass m_e at the radius e pulls with F₀ = m_e e ω². So the force itself grows with the speed. Far above the resonance the swing goes to X = m_e e/M, where M is the whole mass. It does not depend on the spring any more.', 'Example: 0.2 kg at 50 mm in a machine of 40 kg gives 0.25 mm.'] },
    { h: 'The critical speed of a shaft', p: ['A shaft with a disc bends like a spring. If the mass centre of the disc is off by e, the shaft bends by y more, and the pull is mω²(y + e) = ky. So y = e/((ω_c/ω)² - 1), with ω_c = √(k/m) = √(g/δ). δ is the sag under the weight of the disc.', 'At ω = ω_c the bend would grow without limit. This speed must be passed quickly. Example: δ = 0.2 mm gives ω_c = √(9.81/0.0002) = 221 rad/s, or 2115 per minute.', 'Far above ω_c y goes to -e. Then the mass centre lies on the axis, and the shaft runs calmly.'], pic: r`   magnification
   5 |         *
     |        * *
     |       *   *
     |     *       *
   1 |* *             *
     |                   *    *    *
     +---------+-------+--------------> r
               1      1.41  isolation` },
    { h: 'Several discs', p: ['Dunkerley’s rule gives a quick estimate for a shaft with several discs: 1/ω_c² = 1/ω₁² + 1/ω₂² + ..., where ω₁ is the critical speed with the first disc alone, and so on. Example: 60 and 80 rad/s give 48 rad/s. The true value is a little higher, so the estimate is on the safe side for a shaft that runs below it.'] },
  ],
  words: [['r', 'frequency of the push divided by ω_n'], ['resonance', 'very large swings near r = 1'], ['magnification', 'swing divided by the stretch F₀/k'], ['transmissibility TR', 'the share of the force that reaches the floor'], ['isolation', 'TR below 1, only for r > √2'], ['critical speed', 'the speed at which a shaft bends very much']],
  ask: [['F₀/k = 3 mm and ζ = 0.05. What is the swing at resonance?', '3/0.1 = 30 mm.'], ['r = 2 without damping. What is TR?', '1/(4 - 1) = 1/3.'], ['Less force shall reach the floor. Should the springs be softer or stiffer?', 'Softer, so that r grows.']],
},
failure: {
  parts: [
    { h: 'One test, many kinds of load', p: ['In the laboratory a bar is pulled until it yields. This gives one number, the yield strength S_y. But a real shaft is bent and twisted at the same time. When does it yield? A failure theory turns any state of stress into one number that can be compared with the pull test.', 'The safety factor n says how many times larger all loads could be before this happens.'] },
    { h: 'Tough and brittle', p: ['Tough metals such as soft steel first change their shape. Layers of atoms slide on each other, and sliding is caused by shear. Brittle materials such as cast iron or glass break without warning, when the largest pull tears a small crack open.', 'So for brittle materials the largest normal stress decides. This is Rankine’s theory: σ₁ = S_ut/n, where S_ut is the breaking strength. For tough metals it is unsafe.'] },
    { h: 'Two theories for tough metals', p: ['Tresca: the metal yields when the largest shear stress is as large as in the pull test, where it is S_y/2. So the largest difference of the principal stresses must not exceed S_y/n. Do not forget that the third stress may be 0.', 'Von Mises: only the energy that changes the shape counts. This gives σ_e = √(σ₁² - σ₁σ₂ + σ₂²), or for one σ with one τ: σ_e = √(σ² + 3τ²). It must not exceed S_y/n.', 'Example: σ = 80, τ = 30, S_y = 300 MPa. The radius of Mohr’s circle is √(40² + 30²) = 50, so σ₁ = 90 and σ₂ = -10. Tresca: 300/100 = 3. Von Mises: 300/√(6400 + 2700) = 300/95.4 = 3.14. Tests agree better with von Mises. Tresca is always equal or on the safe side.'] },
    { h: 'Fatigue', p: ['Bend a paper clip to and fro. It breaks after some bends, though one bend does no harm. In a machine a tiny crack starts at the surface and grows a little in each cycle. In the end the rest breaks suddenly. Many broken machine parts fail in this way.', 'The S-N curve shows how many cycles N a stress swing S allows. For steel it is about a straight line between 10³ and 10⁶ cycles, if both axes are logarithmic. Below the endurance limit S_e steel lives for ever. For a polished test bar it is about half of S_ut. Rough surfaces, large size and notches lower it.', 'The program takes 540 MPa at 10³ and 270 MPa at 10⁶ cycles. Since log S falls evenly, log₁₀N = 3 + 3 × ln(540/S)/ln(540/270).'], code: r`from math import log
def life(S):
    return 10 ** (3 + 3 * log(540 / S) / log(2))
for S in (540, 400, 300, 270):
    print(S, "MPa:", round(life(S), -2), "cycles")`, lang: 'py', out: '540 MPa: 1000.0 cycles\n400 MPa: 19900.0 cycles\n300 MPa: 349900.0 cycles\n270 MPa: 1000000.0 cycles\n', pic: r`   S
   540 |.
       |  ' .
       |      ' .
   270 |          ' . ___________  lives for ever
       |
       +---+---+---+---+---+-----> N
          10^3        10^6` },
    { h: 'A steady part and a swinging part', p: ['A stress often swings between two values. Its mean is σ_m = (σ_max + σ_min)/2 and its swing is σ_a = (σ_max - σ_min)/2. The swing drives the crack, and a steady pull helps to open it.', 'Goodman draws a straight line between both limits: σ_a/S_e + σ_m/S_ut = 1/n. Example: 40 to 160 MPa, S_e = 240, S_ut = 500 MPa. σ_a = 60 and σ_m = 100. 0.25 + 0.2 = 0.45, so n = 2.2. Soderberg uses S_y instead of S_ut and is still more careful.'] },
    { h: 'Notches', p: ['At a hole or a sharp corner the lines of force crowd together, and the stress is higher there. K_t is the factor from the shape alone. At a small round hole in a wide plate it is 3.', 'Under swinging loads the material feels only a part of this: K_f = 1 + q(K_t - 1), with the notch sensitivity q between 0 and 1. K_t = 3 and q = 0.6 give 2.2. So round off corners, and polish the surface.'] },
    { h: 'Different loads one after another', p: ['Miner’s rule: each cycle uses up the share 1/N of the life, where N is the life at this stress. The part breaks when Σn_i/N_i = 1.', 'Example: N is 20,000 at stress A and 100,000 at stress B. After 8000 cycles at A 40% is used. The remaining 60% allow 60,000 cycles at B. This is an estimate, because in reality the order also matters.'] },
  ],
  words: [['yield strength S_y', 'from here on the shape changes for ever'], ['breaking strength S_ut', 'the largest stress in the pull test'], ['Tresca', 'the largest shear stress decides'], ['von Mises', 'the energy of changing the shape decides'], ['fatigue', 'breaking after many load cycles'], ['endurance limit S_e', 'below it steel bears any number of cycles'], ['notch', 'a hole or corner where the stress is higher'], ['safety factor n', 'strength divided by stress']],
  ask: [['σ₁ = 120, σ₂ = 40 MPa and S_y = 240 MPa. What is n after Tresca?', 'The third stress is 0, so 240/120 = 2.'], ['A stress swings between 0 and 100 MPa. What are σ_m and σ_a?', 'Both are 50 MPa.'], ['Which theory suits glass?', 'The largest normal stress, Rankine.']],
},
joints: {
  parts: [
    { h: 'The weakest link', p: ['Two plates are joined by rivets, bolts or a weld. Such a joint can fail in several ways, and it will fail in the easiest one. So the method is always the same: work out the force for each way, and take the smallest.'] },
    { h: 'Three ways in which a riveted joint fails', p: ['The rivets stand in a row with the distance p, the pitch. Look at a strip of this width. The plate has the thickness t, the hole the diameter d.', 'Tearing: between the holes only p - d is left, so F = (p - d)tσ_t. Shearing: the rivet is cut, F = (πd²/4)τ. If it holds three plates, it must be cut at two places, and the value doubles. Crushing: hole and rivet press on each other over the area dt, F = dtσ_c.', 'The efficiency is the smallest of them divided by ptσ_t, the strength of the plate without holes. The program uses p = 75, d = 25, t = 10 mm and 120, 90, 200 MPa. The rivet is the weak part, and the efficiency is 44.2/90 = 49%.'], code: r`from math import pi
p, d, t = 75, 25, 10             # mm
tear = (p - d) * t * 120 / 1000  # kN
shear = pi * d * d / 4 * 90 / 1000
crush = d * t * 200 / 1000
whole = p * t * 120 / 1000
print(tear, round(shear, 1), crush)
print(round(100 * min(tear, shear, crush) / whole), "%")`, lang: 'py', out: '60.0 44.2 50.0\n49 %\n' },
    { h: 'Welds', p: ['A fillet weld fills the corner between two plates. Its cross-section is a right triangle with two legs of the length h. It breaks along the thinnest way, which goes from the corner at 45° and has the length h sin 45° = 0.707h. This is the throat.', 'So P = 0.707hLτ, with L the length of the weld. Example: two welds of 150 mm with h = 6 mm and τ = 90 MPa carry 0.707 × 6 × 300 × 90 = 114.5 kN.'], pic: r`     |plate|
     |     |\
     |     | \
     |     |. \        h = leg
   h |     |  '.\      throat = 0.707 h
     |     |____'\
   ==+=====+======+=========
      plate    h` },
    { h: 'A load beside the centre', p: ['A bracket is held by n bolts, and the load P acts at the distance e from their centre. Then two things happen. Each bolt gets P/n in the direction of the load. And the moment Pe tries to turn the bracket, so each bolt also gets a force at a right angle to its radius r_i. It grows with the distance: F_i = Pe r_i/Σr².', 'Add both as vectors. Example: four bolts at the corners of a square of 80 mm, P = 10 kN downwards, e = 200 mm. r = 56.6 mm and Σr² = 12,800 mm². The direct part is 2.5 kN. The turning part is 10 × 200 × 56.6/12,800 = 8.84 kN at 45°, so 6.25 kN across and 6.25 kN down or up.', 'On the side of the load both point down: √((2.5 + 6.25)² + 6.25²) = 10.75 kN. This bolt decides, and it carries more than the whole load.'] },
    { h: 'Why bolts are tightened', p: ['Tightening stretches the bolt and presses the plates together with the preload F_i. If an outer load P now pulls, the bolt gets a little longer, but at the same time the pressed plates spring back. So both share the load. The bolt gets only CP, with C = k_b/(k_b + k_c), the stiffness of the bolt divided by the sum of both.', 'The bolt carries F_i + CP, and the plates are still pressed with F_i - (1 - C)P. Example: F_i = 25 kN, C = 0.2, P = 20 kN. The bolt carries 29 kN, and 9 kN still press. The joint opens at P = 25/0.8 = 31 kN.'] },
    { h: 'Soft bolt, stiff plates', p: ['If P changes all the time, the bolt feels only the swing CP. So a small C protects it from fatigue. A long thin bolt is soft, and thick steel plates are stiff. But all this works only as long as the preload is there. A loose bolt feels the whole load.'] },
  ],
  words: [['pitch p', 'the distance of two rivets'], ['double shear', 'the rivet must be cut at two places'], ['efficiency', 'strength of the joint divided by that of the plate'], ['fillet weld', 'a weld in a corner'], ['throat', 'the thinnest way through a weld, 0.707h'], ['preload F_i', 'the force in the bolt from tightening'], ['C', 'the share of the outer load that the bolt feels']],
  ask: [['p = 50 mm and d = 15 mm. What is the efficiency against tearing?', '35/50 = 70%.'], ['A weld has the leg 10 mm and the length 100 mm, τ = 80 MPa. What does it carry?', '0.707 × 1000 × 80 = 56.6 kN.'], ['F_i = 40 kN, C = 0.25 and P = 20 kN. What does the bolt carry?', '45 kN.']],
},
shaftsprings: {
  parts: [
    { h: 'The parts of a gearbox', p: ['In a gearbox a shaft carries a gear, a key stops the gear from slipping round the shaft, the teeth pass the force on, and somewhere a spring presses. Each part has its own simple formula. This lesson derives them from torsion and bending.'] },
    { h: 'The shaft', p: ['The tooth force twists the shaft with T and also bends it with M. At the surface bending gives σ = 32M/(πd³) and torsion τ = 16T/(πd³). The radius of Mohr’s circle is √((σ/2)² + τ²) = (16/(πd³))√(M² + T²). So d³ = 16√(M² + T²)/(πτ).', 'Example: M = 300 N m, T = 400 N m, allowed 50 MPa. The root is 500 N m. d³ = 16 × 500,000/(π × 50) = 50,930 mm³, so d = 37.1 mm. Take 40 mm.', 'A point of the surface is on top in one moment and below half a turn later. So the bending stress changes its sign in each turn, even under a steady load. The shaft must be safe against fatigue.'] },
    { h: 'The key', p: ['A key is a small bar that lies half in the shaft and half in the gear. The force on it is F = 2T/d. It can be sheared off along its width w, or crushed at the half of its height h: τ = F/(wl) and σ_c = 2F/(hl), with the length l.', 'Example: T = 400 N m, d = 40 mm give F = 20 kN. A key of 12 × 8 × 50 mm has τ = 20,000/600 = 33 MPa and σ_c = 40,000/400 = 100 MPa.'], pic: r`             gear
   ------+---------+------
         |   key   |        half in the gear
   . - - | - - - - | - - .  surface of shaft
         |         |        half in the shaft
         +---------+
             shaft` },
    { h: 'The coil spring', p: ['Press a coil spring, and its wire is twisted, not bent. The force P acts at the distance D/2 from the wire, where D is the mean diameter of the coil. So the torque is PD/2, and with the torsion formula τ = 16(PD/2)/(πd³) = 8PD/(πd³). d is the diameter of the wire.', 'At the inner side of the coil the stress is higher. Wahl’s factor K corrects this: K = (4C - 1)/(4C - 4) + 0.615/C, with C = D/d.', 'The wire has the length πDn, where n is the number of working coils. It twists by θ = TL/(GJ), and the spring moves by θD/2 = 8PD³n/(Gd⁴). So the stiffness is k = Gd⁴/(8D³n). Half the coils make the spring twice as stiff, and twice the wire diameter 16 times.'], code: r`from math import pi
P, D, d, n, G = 150, 32, 4, 8, 80000
C = D / d
K = (4*C - 1) / (4*C - 4) + 0.615 / C
k = G * d**4 / (8 * D**3 * n)
print("stress", round(K * 8*P*D / (pi * d**3)), "MPa")
print("k", round(k, 2), "N/mm, travel", round(P/k, 1))`, lang: 'py', out: 'stress 226 MPa\nk 9.77 N/mm, travel 15.4\n' },
    { h: 'The force on a tooth', p: ['A torque T at the pitch diameter d needs the tangential force F_t = 2T/d. But the tooth presses at the pressure angle φ. So there is also a force F_r = F_t tan φ that pushes the gears apart, and the whole force is F_t/cos φ.', 'Example: T = 60 N m, d = 80 mm, φ = 20°. F_t = 1500 N, F_r = 546 N, together 1596 N.'] },
    { h: 'Is the tooth strong enough?', p: ['A tooth is a short cantilever with the load at its tip. So it breaks at its foot. Lewis put the shape of the tooth into one number Y and found F_t = σbmY, with the width b and the module m.', 'Example: b = 30 mm, m = 4 mm, Y = 0.32. σ = 1500/(30 × 4 × 0.32) = 39 MPa. Fast gears hit each other, so a speed factor is added. Besides breaking, the surface can wear out. This is checked with the contact pressure of two round bodies, after Hertz.'] },
  ],
  words: [['key', 'a small bar between shaft and gear'], ['spring index C', 'coil diameter divided by wire diameter'], ['Wahl factor K', 'corrects the stress at the inner side of the coil'], ['stiffness k', 'force divided by travel'], ['F_t, F_r', 'force along the turning, and force that pushes apart'], ['Lewis formula', 'strength of a tooth in bending']],
  ask: [['M = 60 and T = 80 N m act on a shaft. Which torque alone would give the same shear stress?', '100 N m.'], ['A spring of 10 N/mm is cut in half. What is the stiffness of one half?', '20 N/mm.'], ['A gear of 50 mm carries 30 N m. What is F_t?', '2 × 30,000/50 = 1200 N.']],
},
bearings: {
  parts: [
    { h: 'Holding, driving, stopping', p: ['A turning shaft must be held with little friction. This is the task of bearings. Belts, clutches and brakes want the opposite: they use friction to pass on a torque or to stop a motion.'] },
    { h: 'How long does a rolling bearing live?', p: ['Balls roll between two rings. Each ball presses on the same place again and again, so in the end the surface breaks by fatigue. The moment of failure is random. So we give the life that 90% of the bearings reach: L₁₀.', 'L₁₀ = (C/P)³ million turns for balls, and the power 10/3 for rollers. P is the load, and C, the load rating, is the load for a life of one million turns. C is in the catalogue.', 'Example: C = 24 kN, P = 4 kN. L₁₀ = 6³ = 216 million turns. At 900 per minute this is 216 × 10⁶/(900 × 60) = 4000 hours. With half the load the life would be 8 times as long.'] },
    { h: 'Riding on oil', p: ['In a sliding bearing the shaft is a little smaller than its hole. When it turns, it drags oil into the narrow gap below. The oil cannot escape quickly, its pressure rises, and it lifts the shaft. So no metal touches metal.', 'This needs speed and a thick enough oil. The value μN/p measures it, with the viscosity μ, the turns per second N, and the pressure p = W/(LD), load by length and diameter. If it is too small, the metals touch. If it is large, the film is safe, but the friction in the oil grows. The Sommerfeld number S = (r/c)²μN/p also contains the gap c and the radius r.'], pic: r`   friction
     |\
     | \
     |  \                 __ . -
     |   \        _ . - '
     |    \ _ . '
     |      metals | full film of oil
     |      touch  |
     +-------------+------------------> mu N / p` },
    { h: 'Belts at high speed', p: ['A belt carries the power (T₁ - T₂)v, with T₁/T₂ = e^(μθ). At high speed it also needs a pull T_c = mv² only to run round the pulley, with m the mass per metre. This part presses on nothing and carries nothing.', 'So with the largest allowed pull T_max only T₁ = T_max - mv² is left. The power is proportional to (T_max - mv²)v. Its derivative is zero for T_max = 3mv². So the best speed is reached when T_c is a third of T_max. The program uses m = 0.4 kg/m, T_max = 1200 N and T₁/T₂ = 3.'], code: r`def kW(v):
    T1 = 1200 - 0.4 * v * v
    return round(T1 * (1 - 1/3) * v / 1000, 1)
for v in (10, 20, 31.6, 45, 54.7):
    print(v, "m/s:", kW(v), "kW")`, lang: 'py', out: '10 m/s: 7.7 kW\n20 m/s: 13.9 kW\n31.6 m/s: 16.9 kW\n45 m/s: 11.7 kW\n54.7 m/s: 0.1 kW\n' },
    { h: 'Clutches', p: ['A clutch presses two discs together until both turn equally fast. During the slipping the torque on both is equal and opposite, so the angular momentum is kept: I₁ω₁ + I₂ω₂ = (I₁ + I₂)ω.', 'Example: a motor with I₁ = 3 kg m² at 100 rad/s is joined to a resting load with I₂ = 1 kg m². ω = 300/4 = 75 rad/s. The energy falls from 15,000 J to 11,250 J. The missing 3750 J become heat in the clutch. With a torque of 50 N m the slipping lasts 1 × 75/50 = 1.5 s, if the motor gives no torque of its own.'] },
    { h: 'Brakes', p: ['A block is pressed on a drum of the radius r by a lever. The braking torque is μNr. N follows from the moments about the pivot of the lever. Example: 200 N act at 600 mm from the pivot, and the block sits at 200 mm. N = 600 N. With μ = 0.3 and r = 150 mm the torque is 27 N m.', 'If the pivot does not lie in the line of the friction force, this force also has a moment. In one direction of turning it helps to press. The brake is then self-energising. If it is strong enough to press alone, the brake locks by itself. This is dangerous in a car, but wanted in a hoist.'] },
  ],
  words: [['L₁₀', 'the life that 90% of the bearings reach'], ['load rating C', 'the load for a life of one million turns'], ['oil film', 'the layer of oil that carries the shaft'], ['Sommerfeld number', '(r/c)²μN/p, describes a sliding bearing'], ['centrifugal pull T_c', 'mv², the pull that only bends the belt round'], ['clutch', 'joins two shafts by friction'], ['self-energising', 'friction helps to press the brake']],
  ask: [['C/P = 4 for a ball bearing. What is the life?', '64 million turns.'], ['T₁ = 900 N, T₂ = 400 N and v = 12 m/s. What is the power?', '6 kW.'], ['Two equal discs, one at 80 rad/s and one at rest, are joined. What is the common speed?', '40 rad/s.']],
},
};
