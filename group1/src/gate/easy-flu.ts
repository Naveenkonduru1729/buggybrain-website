import type { Easy } from './easy';
const r = String.raw;
export const EASY_FLU: Record<string, Easy> = {
fluidstatics: {
  parts: [
    { h: 'What is a fluid?', p: ['Push a book sideways on a table, and it holds against you. Push the surface of water sideways, and it starts to flow, however weak the push is. A fluid is a material that cannot rest under a shear stress. Liquids and gases are fluids.', 'So in a fluid at rest there is no shear at all, only pressure. This makes fluids at rest easy to treat. When the fluid moves, its viscosity appears.'] },
    { h: 'Viscosity', p: ['A plate slides with the speed V over a film of oil of the thickness h. The oil at the plate moves with it, and the oil at the ground stands still. In between the speed grows evenly. So each layer slides on the next one. Newton’s law says that the shear stress is τ = μ du/dy, here τ = μV/h. μ is the viscosity, in Pa s.', 'Example: a plate of 0.3 m² moves with 1.5 m/s on 0.2 mm of oil with μ = 0.08 Pa s. τ = 0.08 × 1.5/0.0002 = 600 Pa, and the force is 180 N.', 'ν = μ/ρ is the kinematic viscosity, with the density ρ. Warm oil is thinner. In gases it is the other way round, because there the quick molecules carry the momentum from layer to layer.'], pic: r`   ==================== --> V   (plate)
     ------------------>
     ------------->           h
     -------->
     --->
   ////////////////////   ground, speed 0` },
    { h: 'Pressure grows with depth', p: ['Cut out a column of water with the area A and the depth h. Its weight ρghA and the force p₀A on its top must be carried from below. So p = p₀ + ρgh. The shape of the vessel does not matter.', 'If p₀ is the pressure of the air, ρgh alone is the gauge pressure. Layers of different liquids add: 3 m of oil with 800 kg/m³ on 2 m of water give 24 + 20 = 44 kPa at the bottom, with g = 10 m/s².'] },
    { h: 'The manometer', p: ['Walk through the tube from one end to the other. Add ρgh when you go down, and subtract it when you go up. At the same height in the same connected liquid the pressure is equal.', 'Two water pipes at the same height are joined by a U-tube with mercury, and the mercury levels differ by h. On one side there is mercury over this height, on the other side water. So p₁ - p₂ = (ρ_m - ρ_w)gh. Example: h = 200 mm gives 12,600 × 9.81 × 0.2 = 24.7 kPa. Forgetting the water is the usual mistake.'] },
    { h: 'Surface tension', p: ['Molecules of a liquid attract each other. Those at the surface are pulled inwards, so the surface behaves like a stretched skin. σ is its force for each metre of a cut, for water about 0.073 N/m.', 'Cut a drop of the diameter d into two halves. The skin holds with σπd, and the extra pressure pushes with Δpπd²/4. So Δp = 4σ/d. A soap bubble has an inner and an outer surface, so 8σ/d.'] },
    { h: 'Rising in a thin tube', p: ['In a thin glass tube water climbs, because it is attracted by the glass. The skin pulls up with σπd cos θ, where θ is the angle between water and glass, and carries the weight ρg(πd²/4)h. So h = 4σ cos θ/(ρgd).', 'The program takes clean glass with θ = 0. Mercury has θ above 90°, so cos θ is negative, and it goes down.'], code: r`for mm in (0.1, 0.5, 2, 10):
    h = 4 * 0.073 / (1000 * 9.81 * mm / 1000)
    print(mm, "mm tube:", round(h * 1000, 1), "mm")`, lang: 'py', out: '0.1 mm tube: 297.7 mm\n0.5 mm tube: 59.5 mm\n2 mm tube: 14.9 mm\n10 mm tube: 3.0 mm\n' },
    { h: 'Liquids in a moving tank', p: ['If a tank speeds up with a, the surface tilts until it stands at a right angle to the sum of g and the push backwards: tan θ = a/g. In a tank that turns with ω the surface is hollow. Its height above the lowest point is ω²r²/(2g).'] },
  ],
  words: [['fluid', 'a material that cannot rest under shear'], ['viscosity μ', 'shear stress divided by the change of speed across'], ['kinematic viscosity ν', 'μ divided by the density'], ['gauge pressure', 'pressure above that of the air'], ['manometer', 'a tube with liquid that measures pressure'], ['surface tension σ', 'the pull of the surface for each metre'], ['contact angle θ', 'the angle between liquid and wall']],
  ask: [['How large is the gauge pressure 7 m deep in water, with g = 10 m/s²?', '70 kPa.'], ['The oil film under a plate is made half as thick. What happens to the force?', 'It doubles.'], ['A soap bubble and a drop have the same d and σ. Which one has more extra pressure?', 'The bubble, twice as much.']],
},
submerged: {
  parts: [
    { h: 'The push on a dam', p: ['Water presses on a wall, a little near the surface and much at the bottom. An engineer needs two things: the total force, and the place where it seems to act. With them he can find the moment that wants to tip the wall over.'] },
    { h: 'The total force', p: ['On a small strip dA at the depth h the force is ρgh dA. Add all strips: F = ρg∫h dA. By definition ∫h dA = h̄A, where h̄ is the depth of the centroid, the centre of the area. So F = ρgh̄A: the pressure at the centroid times the area. This holds for every shape and every slope.', 'Example: a gate 1.5 m wide and 2 m high, with its top 1 m below the surface. h̄ = 2 m, A = 3 m². With g = 10 m/s² F = 10 × 2 × 3 = 60 kN.'] },
    { h: 'The place of the force', p: ['The lower strips are pressed more. So the force acts deeper than the centroid, at the centre of pressure. Take moments about the surface line: F h_cp = ρg∫h² dA. With the shift rule for second moments ∫h² dA = I + h̄²A. So for a vertical area h_cp = h̄ + I/(h̄A). For a plate that makes the angle θ with the surface, the last part gets the factor sin²θ.', 'For the gate above I = 1.5 × 2³/12 = 1 m⁴, so h_cp = 2 + 1/6 = 2.167 m. The program adds 1000 strips and finds the same.', 'For a wall that begins at the surface the result is always 2/3 of its height.'], code: r`force = moment = 0
n = 1000
for i in range(n):
    h = 1 + 2 * (i + 0.5) / n    # depth of strip
    dF = 10 * h * 1.5 * 2 / n    # kN
    force += dF
    moment += dF * h
print(round(force, 2), "kN at", round(moment / force, 3), "m")`, lang: 'py', out: '60.0 kN at 2.167 m\n' },
    { h: 'Curved walls', p: ['On a curved wall the pressure has another direction at each place. So treat the two directions alone. The horizontal part is the force on the shadow of the wall on a vertical plane. The vertical part is the weight of the water that stands above the wall up to the surface. If the water is on the other side, this weight is only imagined, and the force points up.'] },
    { h: 'Floating', p: ['The lower side of a body is deeper than its upper side, so it is pressed more. The difference is the lift. It equals the weight of the liquid pushed aside. Reason: if the body were replaced by the same volume of water, this water would be at rest, so the pressure around must carry exactly its weight.', 'A floating body pushes aside as much water as it weighs. Wood with 700 kg/m³ has 70% of its volume under water.'] },
    { h: 'Why ships do not tip over', p: ['The weight acts in the centre of weight G, and the lift in the centre of the pushed-aside water B. In a ship G usually lies above B, and it is stable all the same. When the ship leans to one side, more of that side goes under water, and B moves there. The line of the lift then crosses the middle line of the ship at the metacentre M.', 'If M lies above G, weight and lift turn the ship back. So GM must be positive. BM = I/V, where I is the second moment of the area cut by the water surface about the long axis, and V is the volume under water. For a box of the width b and the draught T, the depth under water, BM = b²/(12T).', 'Example: b = 4 m, T = 1 m, G 1.2 m above the bottom. BM = 16/12 = 1.33 m, and B lies at 0.5 m. So M is at 1.83 m, and GM = 0.63 m. The box is stable. A body that is completely under water has no such help. It is stable only if B lies above G.'], pic: r`   height above the bottom

   1.83 m  M  metacentre
           |
           |  GM = 0.63 m
           |
   1.20 m  G  centre of weight
           |
   0.50 m  B  centre of lift
           |
   0       =  bottom` },
  ],
  words: [['centroid', 'the centre of an area'], ['centre of pressure', 'the place where the total force acts'], ['draught T', 'how deep a ship is under water'], ['centre of lift B', 'the centre of the volume under water'], ['metacentre M', 'where the lift line crosses the middle line'], ['GM', 'height of M above G, must be positive']],
  ask: [['A wall is 6 m high with water up to its top. How deep does the force act?', 'At 4 m.'], ['A body has 250 kg/m³ and floats in water. Which part is under water?', 'A quarter.'], ['A box is 3 m wide and 0.5 m deep in the water. What is BM?', '9/(12 × 0.5) = 1.5 m.']],
},
fluidmotion: {
  parts: [
    { h: 'Describing a flow', p: ['In a river each drop has its own way. We do not follow single drops, but ask for the speed at each place: u(x, y, t) along x and v(x, y, t) along y. If nothing changes with time at any place, the flow is steady. A streamline is a line that follows the direction of the flow at each of its points.'] },
    { h: 'What goes in must come out', p: ['In a pipe with a liquid of constant density the same volume passes each cut in a second: Q = A₁V₁ = A₂V₂. Half the diameter means a quarter of the area, so four times the speed.', 'For a flow in a plane take a small square dx by dy. What enters more on the left than leaves on the right must leave through top and bottom. This gives ∂u/∂x + ∂v/∂y = 0. Example: u = 3x²y. Then ∂v/∂y = -6xy, so v = -3xy² is possible.'] },
    { h: 'Bernoulli’s equation', p: ['Follow a small piece of fluid along a streamline. Before a narrow place the pressure behind it is higher than in front, so it is pushed and becomes faster. The work of the pressure and of the weight becomes energy of motion. So p + ½ρV² + ρgz = constant, where z is the height.', 'This holds for steady flow with constant density and without friction, along one streamline. Divided by ρg every part is a height in metres, called a head.'] },
    { h: 'Three uses', p: ['A hole in a tank, h below the surface: both places have the pressure of the air, and the surface hardly moves. So V = √(2gh), the same speed as after a free fall.', 'A Pitot tube stops the flow at its tip. There the pressure is higher by ½ρV². So V = √(2Δp/ρ).', 'A venturi is a narrow place in a pipe. Continuity and Bernoulli together give V₂ = √(2Δp/ρ)/√(1 - (A₂/A₁)²), and Q = C_dA₂V₂. C_d corrects for friction. In the program a pipe of 100 mm narrows to 50 mm, and C_d = 0.98.'], code: r`from math import pi, sqrt
A1, A2 = pi * 0.1**2 / 4, pi * 0.05**2 / 4
for dp in (15000, 60000):
    V2 = sqrt(2*dp/1000 / (1 - (A2/A1)**2))
    Q = 0.98 * A2 * V2 * 1000
    print(dp, "Pa:", round(V2, 2), "m/s,", round(Q, 1), "l/s")`, lang: 'py', out: '15000 Pa: 5.66 m/s, 10.9 l/s\n60000 Pa: 11.31 m/s, 21.8 l/s\n' },
    { h: 'Steady, and yet faster and faster', p: ['In a steady flow nothing changes at a fixed place. But a piece of water that moves into a narrow part becomes faster, so it has an acceleration. In dt it moves by u dt along x and v dt along y. So a_x = ∂u/∂t + u ∂u/∂x + v ∂u/∂y. The first part is zero in steady flow, the others are not.', 'Example: u = 2x and v = -2y. At x = 3: a_x = 6 × 2 = 12 m/s².'], pic: r`   ______________
                 \____________
   -> -> ->        --> --> -->
   slow, p high      fast, p low
                  ____________
   ______________/
         accelerates here` },
    { h: 'Does the fluid turn?', p: ['Put a tiny cross into the flow. It turns if the speeds on its arms are different. The vorticity is ζ = ∂v/∂x - ∂u/∂y, and the cross turns with ζ/2. If ζ = 0 everywhere, the flow is called irrotational, and Bernoulli then holds between any two points.', 'Example: u = -3y, v = 3x. ζ = 3 - (-3) = 6. The whole fluid turns like a wheel with 3 rad/s.'] },
    { h: 'Two helpful functions', p: ['The stream function ψ is defined by u = ∂ψ/∂y and v = -∂ψ/∂x. Then the equation of continuity holds by itself. Lines with constant ψ are streamlines, and the difference between two values is the flow between them, for a depth of 1 m.', 'For irrotational flow there is also a potential φ with u = ∂φ/∂x and v = ∂φ/∂y. Its lines cross the streamlines at right angles. Example: ψ = 3xy gives u = 3x and v = -3y. At the point (1, 2) the speed is √(9 + 36) = 6.7.'] },
  ],
  words: [['steady flow', 'nothing changes with time at a fixed place'], ['streamline', 'a line along the direction of the flow'], ['continuity', 'the same mass goes in and out'], ['head', 'energy given as a height in metres'], ['vorticity ζ', 'twice the turning speed of the fluid'], ['stream function ψ', 'constant along a streamline'], ['discharge coefficient C_d', 'real flow divided by ideal flow']],
  ask: [['Water flows with 1.5 m/s in a pipe of 60 mm. How fast is it where the pipe has 30 mm?', '6 m/s.'], ['u = 4x and v = ay shall be a flow of water. What is a?', '-4.'], ['How fast does water leave a hole 1.8 m below the surface, with g = 10 m/s²?', '√36 = 6 m/s.']],
},
momentumflow: {
  parts: [
    { h: 'The force of moving water', p: ['A jet from a fire hose can throw a person over. Bernoulli tells us pressures, but not this force. For it we use Newton’s law in the form: force = change of momentum per second. We do not need to know what happens inside. Only what goes in and what comes out counts.'] },
    { h: 'The momentum equation', p: ['Draw a closed line round the place of interest. In dt the mass ṁ dt enters with the velocity V_in and leaves with V_out. ṁ = ρAV is the mass per second. Its momentum changes by ṁ(V_out - V_in)dt. So the force on the fluid is ΣF = ṁ(V_out - V_in), for each direction alone. The fluid pushes back with the same force in the opposite direction.'] },
    { h: 'A jet on a plate', p: ['The jet hits a fixed plate at a right angle and flows off to the sides. Its speed along the old direction falls from V to 0. So F = ρAV × V = ρAV². If a cup turns the jet back by 180°, V becomes -V, and the force is 2ρAV².', 'If the plate moves away with u, the water arrives with V - u only: F = ρA(V - u)². Example: A = 0.003 m², V = 20 m/s. At rest 1200 N, with u = 5 m/s 675 N.'], pic: r`                 |  ^
                 | /
   =====> V      |/         F = rho A V^2
   =====>        |\
                 | \
                 |  v
               plate` },
    { h: 'A water wheel', p: ['A wheel has many blades. When one moves away, the next one already stands in the jet. So all the water is used, and its mass per second is ρAV and not ρA(V - u). The force is F = ρAV(V - u), and the power is Fu.', 'The jet brings ½ρAV³ per second. So the efficiency is 2(V - u)u/V². It is largest at u = V/2, with 50%. Cups that turn the water back double the force and reach nearly 100%. This is the Pelton wheel. The program lets you check the best speed.'], code: r`def eff(ratio, cups):
    return 2 * (1 - ratio) * ratio * (2 if cups else 1)
for ratio in (0.25, 0.5, 0.75):
    print(ratio, eff(ratio, False), eff(ratio, True))`, lang: 'py', out: '0.25 0.375 0.75\n0.5 0.5 1.0\n0.75 0.375 0.75\n' },
    { h: 'A pipe bend', p: ['In a closed pipe the pressure at the cuts also pushes on the fluid. Example: a level pipe of 0.01 m² turns by 90°. V = 4 m/s, gauge pressure 50 kPa before and after.', 'In the first direction the fluid loses ρAV² = 160 N of momentum per second, and the pressure pushes with pA = 500 N. So the bend must hold 660 N. In the second direction it is the same. Together 660√2 = 933 N. So large pipes need a block of concrete at each bend.'] },
    { h: 'Energy with pumps and losses', p: ['Bernoulli’s equation is a balance of energy. A pump adds the head h_p, a turbine takes out h_t, and friction loses h_L. All are heights in metres: p₁/(ρg) + V₁²/(2g) + z₁ + h_p = p₂/(ρg) + V₂²/(2g) + z₂ + h_t + h_L.', 'Q cubic metres per second weigh ρgQ, so the power is P = ρgQh. Example: a pump lifts 0.04 m³/s by 12 m, and the pipes lose 3 m. It must give 15 m: 1000 × 9.81 × 0.04 × 15 = 5.9 kW. With an efficiency of 75% it needs 7.8 kW. For a pump divide by the efficiency, for a turbine multiply.'] },
    { h: 'Losses at a sudden widening', p: ['Where a pipe suddenly becomes wide, the fast water runs into slow water, and whirls appear. Momentum and energy together give the loss h = (V₁ - V₂)²/(2g). If a pipe ends in a large tank, V₂ = 0, and the whole V²/(2g) is lost.', 'In a real pipe the water is fast in the middle and slow at the wall. The mean of V³ is then larger than the cube of the mean. So the energy of motion gets the factor α, which is 2 for laminar and about 1.05 for turbulent flow.'] },
  ],
  words: [['ṁ', 'mass per second, ρAV'], ['momentum equation', 'force = mass per second × change of velocity'], ['jet', 'a free beam of water'], ['head', 'energy per weight, a height in metres'], ['efficiency', 'useful power divided by the power put in'], ['Pelton wheel', 'a turbine with cups that turn a jet back'], ['α', 'corrects the energy for uneven speeds in the pipe']],
  ask: [['A jet of 0.002 m² with 15 m/s hits a fixed plate. What is the force?', '1000 × 0.002 × 225 = 450 N.'], ['A turbine uses 3 m³/s and a head of 20 m with 90% efficiency. What is its power, with g = 10 m/s²?', '600 × 0.9 = 540 kW.'], ['The speed falls suddenly from 5 to 1 m/s. What head is lost, with g = 10 m/s²?', '16/20 = 0.8 m.']],
},
};
