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
pipeflow: {
  parts: [
    { h: 'What does it cost to push water through a pipe?', p: ['A long water pipe needs a pump, even if it lies level. The water rubs on the wall, and energy becomes heat. The pressure falls along the pipe. This lesson finds how much. The answer depends on whether the flow is calm or wild.'] },
    { h: 'The Reynolds number', p: ['In laminar flow the water moves in smooth layers. In turbulent flow eddies mix it. The inertia of the water keeps eddies alive, and the viscosity stops them. Their ratio is the Reynolds number Re = ρVd/μ, without a unit. V is the mean speed, d the diameter, μ the viscosity.', 'In a pipe the flow is laminar below about 2300 and turbulent above about 4000. Water with 1 m/s in a pipe of 50 mm has Re = 1000 × 1 × 0.05/0.001 = 50,000. So water in houses is nearly always turbulent, and thick oil is often laminar.'] },
    { h: 'The laminar case can be calculated', p: ['Take a cylinder of fluid with the radius r and the length L inside the pipe. The pressure pushes with Δp πr², and the friction holds with τ2πrL. So τ = Δp r/(2L): zero in the middle and largest at the wall. This is true for every steady flow.', 'In laminar flow τ = -μ du/dr. Integrate with u = 0 at the wall: u = Δp(R² - r²)/(4μL). This is a parabola, and its mean is half of the largest speed. So V = ΔpR²/(8μL), or Δp = 32μVL/d².', 'With the flow Q = Vπd²/4 this is Δp = 128μQL/(πd⁴). At the same Q half the diameter needs 16 times the pressure.'], pic: r`   laminar             turbulent
   ==========          ==========
   --.                 ------.
   -----.              --------.
   -------> 2V         ---------> 1.2V
   -----'              --------'
   --'                 ------'
   ==========          ==========` },
    { h: 'One formula for both', p: ['Engineers write the loss as a height: h_f = f(L/d)V²/(2g), the formula of Darcy and Weisbach. f is the friction factor. Compare it with the laminar result, and f = 64/Re follows.', 'In turbulent flow f comes from measurements, collected in the Moody chart. It depends on Re and on the relative roughness of the wall, ε/d. For a very rough flow only ε/d counts.', 'The program takes oil with μ = 0.08 Pa s and ρ = 850 kg/m³ in 10 m of a 25 mm pipe and uses both ways. Some books use the Fanning factor, which is a quarter of f.'], code: r`mu, rho, d, V, L = 0.08, 850, 0.025, 1.2, 10
Re = rho * V * d / mu
f = 64 / Re
print("Re", round(Re), " f", round(f, 3))
print(round(32 * mu * V * L / d**2), "Pa")
print(round(f * L / d * rho * V**2 / 2), "Pa")`, lang: 'py', out: 'Re 319  f 0.201\n49152 Pa\n49152 Pa\n' },
    { h: 'A turbulent example', p: ['Water flows with 1.5 m/s through 200 m of a 100 mm pipe, f = 0.02. h_f = 0.02 × 2000 × 2.25/19.62 = 4.59 m. The flow is 0.0118 m³/s, so the pump needs ρgQh_f = 530 W only for the friction.', 'At a given Q, V goes with 1/d², so h_f goes with Q²/d⁵ if f stays the same. A pipe that is 10% wider has 38% less loss. So a slightly larger pipe often pays.'] },
    { h: 'Valves, bends and several pipes', p: ['A valve or a bend makes eddies. Its loss is KV²/(2g), with K from a table. It equals the loss of a straight pipe of the length Kd/f.', 'Pipes in a row: the same Q flows through all, and the losses add. Pipes side by side: they begin and end at the same points, so the loss is the same in each, and the flows add. Example: two equal pipes side by side carry Q/2 each. Each loses only a quarter of what one pipe with the whole Q would lose.'] },
  ],
  words: [['laminar', 'flow in smooth layers'], ['turbulent', 'flow mixed by eddies'], ['Reynolds number', 'ρVd/μ, inertia compared with viscosity'], ['friction factor f', 'number in the formula of Darcy and Weisbach'], ['head loss h_f', 'lost energy as a height in metres'], ['relative roughness', 'height of the bumps divided by d'], ['loss coefficient K', 'loss of a valve or bend in units of V²/(2g)']],
  ask: [['Re = 1600. What is f?', '64/1600 = 0.04.'], ['f = 0.02, L = 50 m, d = 0.05 m, V = 2 m/s and g = 10 m/s². What is the loss?', '0.02 × 1000 × 0.2 = 4 m.'], ['Two pipes lie side by side. What is equal in both?', 'The head loss.']],
},
boundarylayer: {
  parts: [
    { h: 'The slow layer at the wall', p: ['Air flows over a car. Right at the surface it does not move at all, because it sticks to the metal. A little further out it has the full speed U. The thin layer in between is the boundary layer. Outside it friction hardly matters. Inside it everything happens that makes drag.'] },
    { h: 'How thick is it?', p: ['The slowness spreads from the wall into the flow like heat. In the time t it reaches a distance of about √(νt), with the kinematic viscosity ν. Up to the place x, counted from the front edge, the fluid needs about t = x/U. So δ is proportional to √(νx/U) = x/√Re_x, with Re_x = Ux/ν. The exact calculation for a flat plate gives δ = 5x/√Re_x in laminar flow.', 'Example: air with ν = 1.5 × 10⁻⁵ m²/s and U = 2 m/s. At x = 0.3 m Re_x = 40,000, so δ = 1.5/200 m = 7.5 mm. Four times further back the layer is only twice as thick.', 'Above Re_x of about 5 × 10⁵ the layer becomes turbulent. It is then thicker and rubs more.'], pic: r`   U ->  ------------------------------
   U ->  ---------------------- _ . - '
   U ->  ------------- _ . - '
   U ->  ------ . - '     slow layer
   U ->  - '              delta
         ==============================
         x = 0       plate` },
    { h: 'Two other thicknesses', p: ['The edge of the layer is not sharp. Two exact measures help. The displacement thickness δ* = ∫(1 - u/U)dy says how far the slow layer pushes the outer flow away. The momentum thickness θ = ∫(u/U)(1 - u/U)dy measures the lost momentum, and this is the drag.', 'Their ratio H = δ*/θ is the shape factor. The program takes u/U = 2η - η² with η = y/δ and adds small slices. The exact values are 1/3, 2/15 and 2.5.'], code: r`n = 10000
d1 = d2 = 0
for i in range(n):
    e = (i + 0.5) / n
    u = 2 * e - e * e
    d1 += (1 - u) / n
    d2 += u * (1 - u) / n
print(round(d1, 4), round(d2, 4), round(d1/d2, 2))`, lang: 'py', out: '0.3333 0.1333 2.5\n' },
    { h: 'Drag', p: ['The force on a body is written as F = C_D × ½ρU²A. ½ρU² is the pressure of the stopped flow, and A is the area seen from the front, for a flat plate the wetted area. C_D has no unit and contains the shape. For one side of a laminar plate C_D = 1.328/√Re_L.', 'Example: a car with C_D = 0.3 and A = 2.2 m² at 25 m/s, ρ = 1.2 kg/m³. F = 0.3 × 375 × 2.2 = 248 N, and the power Fv is 6.2 kW. At twice the speed the force is 4 times as large and the power 8 times.'] },
    { h: 'When the flow leaves the surface', p: ['Behind the widest part of a ball the outer flow slows down, so the pressure rises towards the back. The slow fluid at the wall has little momentum and cannot run against it. It stops and turns back. The flow leaves the surface: this is separation. At this point ∂u/∂y = 0 at the wall.', 'Behind it is a wide wake with low pressure, which pulls the body back. For a ball this pressure drag is much larger than the friction.', 'A turbulent layer brings fast fluid to the wall and separates later. So the wake is smaller. The dimples of a golf ball make the layer turbulent for this reason.'] },
    { h: 'Very slow motion', p: ['For Re below 1 inertia does not matter. Stokes found for a ball F = 3πμdV. A falling ball gets a steady speed when F equals its weight minus the lift: V = (ρ_b - ρ)gd²/(18μ).', 'Example: a grain of sand of 0.1 mm with 2650 kg/m³ sinks in water with 1650 × 9.81 × 10⁻⁸/0.018 = 0.009 m/s. Re is 0.9, so the formula is just allowed.'] },
  ],
  words: [['boundary layer', 'the thin slow layer at a wall'], ['δ', 'its thickness up to 99% of U'], ['displacement thickness δ*', 'how far the outer flow is pushed away'], ['momentum thickness θ', 'measures the lost momentum'], ['drag coefficient C_D', 'drag divided by ½ρU²A'], ['separation', 'the flow leaves the surface'], ['wake', 'the region of eddies behind a body']],
  ask: [['δ is 3 mm at x = 0.1 m in laminar flow. How thick is it at 0.9 m?', '√9 = 3 times, so 9 mm.'], ['The speed of a car is made 3 times larger. What happens to the power against the drag?', '27 times.'], ['Where does the flow not move at all?', 'Directly at the wall.']],
},
similarity: {
  parts: [
    { h: 'Testing a ship in a small tank', p: ['Nobody builds a ship only to see if it works. A small model is tested first. But how fast must the model go, and how do we get the real force from the small one? The answer comes from the units alone.'] },
    { h: 'Groups without a unit', p: ['Nature does not know metres or seconds. So a true law can always be written with quantities that have no unit. Example: on which quantities can the time T of a pendulum depend? On its length l, on g, and perhaps on its mass m. Kilograms appear only in m, so nothing can cancel them, and m drops out. T√(g/l) has no unit. So it must be a fixed number. An experiment or a calculation gives 2π.', 'The theorem of Buckingham counts such groups. With n quantities and m base units, usually kg, m and s, there are n - m groups. For the pendulum 4 - 3 = 1.'] },
    { h: 'The drag of a ball', p: ['The force F depends on the speed V, the diameter d, the density ρ and the viscosity μ. These are 5 quantities with 3 base units, so 2 groups. To find them, choose three quantities that contain all units and make no group by themselves, here ρ, V and d. Then combine each other quantity with them.', 'F/(ρV²d²) has no unit: N divided by (kg/m³)(m²/s²)(m²) = N. And ρVd/μ, the Reynolds number. So F/(ρV²d²) depends only on Re. Instead of a table with four columns, one single curve is enough, for every ball in every fluid.'] },
    { h: 'Which group counts?', p: ['Each group compares two forces. Reynolds ρVL/μ: inertia to viscosity. Froude V/√(gL): inertia to weight. Mach V/a: speed to speed of sound. Weber ρV²L/σ: inertia to surface tension.', 'Model and reality behave alike if they have the same shape and the same value of the important group. For pipes, cars and submarines this is Reynolds. Where the water has a free surface with waves, as with ships, dams and rivers, it is Froude.'] },
    { h: 'A Reynolds model', p: ['A submarine makes 4 m/s. Its model is 10 times smaller and is tested in the same water. VL must be equal, so the model needs 40 m/s. The smaller the model, the faster the flow. This is often not possible, and then air under pressure or another fluid is used.', 'The force goes with ρV²L². V is 10 times larger and L 10 times smaller. So in the same fluid both forces are equal.'] },
    { h: 'A Froude model', p: ['Let λ be the length of the real thing divided by the length of the model. From the same V/√(gL) follows that speeds go with √λ. Time = length/speed, so it also goes with √λ. A flow is speed × area, so λ^2.5. A force is ρV²L², so λ³ in the same liquid.', 'Example: λ = 25. A ship that makes 10 m/s needs a model speed of 2 m/s. If the model feels 2 N, the real force is 2 × 15,625 = 31 kN. The program lists the factors.'], code: r`lam = 25
for name, power in [("length", 1), ("speed", 0.5),
        ("time", 0.5), ("flow", 2.5),
        ("force", 3), ("power", 3.5)]:
    print(name, round(lam ** power))`, lang: 'py', out: 'length 25\nspeed 5\ntime 5\nflow 3125\nforce 15625\npower 78125\n' },
    { h: 'Both at the same time?', p: ['A ship has waves and friction. Froude wants a slow model, and Reynolds a fast one. In the same water both are not possible. So the test is made with the right Froude number. The friction is calculated for the model and subtracted, the rest is scaled with λ³, and then the calculated friction of the real ship is added.'], pic: r`   model 1/25 in the same water

   Froude    wants  V / 5
   Reynolds  wants  V x 25
                      |
   test with Froude, calculate the friction` },
  ],
  words: [['group without unit', 'quantities combined so that all units cancel'], ['Buckingham', 'n quantities and m base units give n - m groups'], ['Reynolds number', 'inertia compared with viscosity'], ['Froude number', 'inertia compared with weight'], ['λ', 'real length divided by model length'], ['similar', 'same shape, and forces in the same ratio']],
  ask: [['A problem has 7 quantities and 3 base units. How many groups are there?', '4.'], ['λ = 16 with the same Froude number. How many times faster is the real ship?', '4 times.'], ['Which number is used for a car in a wind tunnel?', 'Reynolds.']],
},
compressible: {
  parts: [
    { h: 'When air is no longer like water', p: ['Water keeps its density. Air does too, as long as it moves slowly. But near the speed of sound its density changes strongly, and things happen that seem upside down. A fast gas gets faster where the channel becomes wider.'] },
    { h: 'The speed of sound', p: ['A small change of pressure travels through a gas with a = √(γRT). T is in kelvin, R = 287 J/(kg K) for air, and γ = c_p/c_v = 1.4. At 288 K, or 15 °C, a = 340 m/s. In cold air sound is slower.', 'The Mach number is M = V/a. For M < 1 the gas in front gets a message that something is coming, and moves aside. For M > 1 it does not. Below about 0.3 the density changes by less than 5%, and the formulas for liquids are good enough.'] },
    { h: 'Stopping the gas', p: ['If a gas is stopped without losing heat, its energy of motion warms it: c_pT₀ = c_pT + V²/2. T₀ is the stagnation temperature. With c_p = γR/(γ - 1) this becomes T₀/T = 1 + (γ - 1)M²/2.', 'Example: an aircraft flies with 250 m/s in air of 223 K. T₀ = 223 + 62,500/2010 = 254 K at its nose. If nothing is lost, the pressures follow p₀/p = (T₀/T)^(γ/(γ-1)). For air the power is 3.5.'] },
    { h: 'Why a fast gas needs more room', p: ['The same mass ρAV passes every cut. So dρ/ρ + dV/V + dA/A = 0. Newton gives dp = -ρV dV, and for sound dp = a²dρ. Together dρ/ρ = -M² dV/V. So dA/A = (M² - 1)dV/V.', 'For M < 1 the bracket is negative: a narrower channel makes the gas faster, as with water. For M > 1 it is positive. The density now falls faster than the speed grows, so the gas needs a wider channel to become faster. M = 1 is possible only where dA = 0, in the throat.', 'So a rocket nozzle first becomes narrow and then wide.'], pic: r`   \__                    __/
      \__             ___/
   M<1   \___________/   M>1 -->
   -->       M = 1       faster and
          ___________    faster
       __/           \___
   ___/                  \__
   /    throat = smallest   \ ` },
    { h: 'Choking', p: ['A tank with the pressure p₀ empties through a nozzle that only narrows. Lower the outside pressure, and the flow grows, until M = 1 at the exit. There p* = p₀ × (2/(γ + 1))^(γ/(γ-1)) = 0.528p₀ for air, and T* = T₀/1.2. A still lower outside pressure changes nothing, because its message cannot run against the gas. The nozzle is choked.', 'Example: p₀ = 6 bar, outside 1 bar. 0.528 × 6 = 3.17 bar is more than 1 bar. So it is choked, and the gas leaves with 3.17 bar.'] },
    { h: 'Area and Mach number', p: ['For flow without losses each M belongs to one ratio A/A*, where A* is the area at which M = 1. For air A/A* = (1/M)((1 + 0.2M²)/1.2)³. The program shows that two Mach numbers can have the same area, one below and one above 1.'], code: r`def area(M):
    return ((1 + 0.2 * M * M) / 1.2) ** 3 / M
for M in (0.5, 1, 1.5, 2, 3):
    print(M, round(area(M), 3))`, lang: 'py', out: '0.5 1.34\n1 1.0\n1.5 1.176\n2 1.688\n3 4.235\n' },
    { h: 'The normal shock', p: ['A gas with M > 1 that meets an obstacle cannot prepare for it. It changes suddenly in a layer thinner than a hair: the normal shock. Behind it M is always below 1. Pressure, density, temperature and entropy are higher. T₀ stays, because no heat is added, but p₀ falls, because energy is wasted.', 'For air M₂² = (1 + 0.2M₁²)/(1.4M₁² - 0.2). Example: M₁ = 2 gives M₂² = 1.8/5.4 = 1/3, so M₂ = 0.577. The pressure becomes 1 + 2.8(M₁² - 1)/2.4 = 4.5 times larger.'] },
  ],
  words: [['Mach number M', 'speed divided by the speed of sound'], ['stagnation temperature T₀', 'the temperature of the stopped gas'], ['throat', 'the narrowest place of a nozzle'], ['choked', 'M = 1 in the throat, the flow cannot grow any more'], ['A*', 'the area at which M would be 1'], ['normal shock', 'a sudden change from M > 1 to M < 1']],
  ask: [['Air flows with M = 3. What is T₀/T?', '1 + 0.2 × 9 = 2.8.'], ['A tank has 10 bar, outside are 8 bar. Is a narrowing nozzle choked?', 'No, because 8 bar is more than 5.28 bar.'], ['What does not change across a normal shock?', 'The stagnation temperature T₀.']],
},
conduction: {
  parts: [
    { h: 'How heat passes through a wall', p: ['In winter heat leaves a room through the wall. No air passes. The atoms on the warm side shake more and push their neighbours, and so the energy is handed on. This is conduction. We want to know how much heat is lost and how to reduce it.'] },
    { h: 'Fourier’s law', p: ['The heat flow through each square metre is q = -k dT/dx. The minus sign says that heat flows towards the colder side. k is the thermal conductivity in W/(m K): about 400 for copper, 1 for glass, 0.04 for foam.', 'In steady state the same q passes every layer of a flat wall. So the slope is constant, and the temperature falls in a straight line: Q = kAΔT/L, with the area A and the thickness L.'] },
    { h: 'Walls are like resistors', p: ['Compare Q = ΔT/(L/(kA)) with Ohm’s law I = V/R. So R = L/(kA) is a thermal resistance. Layers behind each other carry the same Q, so their resistances add.', 'There is also a thin layer of air at each surface. It gives 1/(hA), where h is the surface coefficient. Example for 1 m²: inside 1/8 = 0.125, brick 0.2 m with k = 0.8 gives 0.25, outside 1/25 = 0.04. Together 0.415 m²K/W. At a difference of 30 K 72 W are lost. With 5 cm of foam, 0.05/0.04 = 1.25, only 30/1.665 = 18 W.', 'The value U = 1/ΣR per square metre is called the overall coefficient.'], pic: r`   warm |  brick   | foam | cold air
   20 --.          |      |
        | ' - .    |      |
        |       ' -.      |
        |          |\     |
        |          | \    |
        |          |  \   |
        |          |   \  |
        |          |    \ |
        |          |     '.___ -10
   the largest drop is in the foam` },
    { h: 'Pipes', p: ['In a pipe wall the heat spreads over a growing area 2πrL. So Q = -k2πrL dT/dr. Separate and integrate: R = ln(r₂/r₁)/(2πkL). The temperature follows a logarithm, steep inside and flatter outside. For a hollow ball R = (1/r₁ - 1/r₂)/(4πk).'] },
    { h: 'When insulation makes it worse', p: ['A thicker cover on a wire has two effects. Its own resistance grows, but so does the outer area, and this lowers the resistance 1/(h2πrL) of the surface. The sum is ln(r/r₁)/(2πk) + 1/(2πrh) for one metre. Its derivative is zero at r = k/h, the critical radius. Up to there more insulation loses more heat.', 'The program takes a wire with r₁ = 1 mm, k = 0.15, h = 10 and ΔT = 40 K. So the critical radius is 15 mm. For electric cables this is welcome. Steam pipes are usually thicker than this radius, so there insulation always helps.'], code: r`from math import log, pi
for mm in (1, 5, 15, 40):
    r = mm / 1000
    R = log(r / 0.001) / (2 * pi * 0.15)
    R += 1 / (10 * 2 * pi * r)
    print(mm, "mm:", round(40 / R, 1), "W per m")`, lang: 'py', out: '1 mm: 2.5 W per m\n5 mm: 8.2 W per m\n15 mm: 10.2 W per m\n40 mm: 9.3 W per m\n' },
    { h: 'Heat made inside', p: ['A current in a plate makes the heat q̇ in each cubic metre. In steady state all of it must leave. For a plate of the thickness 2L, cooled equally on both sides, k d²T/dx² = -q̇. So the temperature is a parabola, hottest in the middle: T_max = T_s + q̇L²/(2k), where T_s is the temperature of the surface.', 'Example: q̇ = 2 × 10⁶ W/m³, thickness 20 mm, k = 20 W/(m K). L is 10 mm, so the middle is 2 × 10⁶ × 10⁻⁴/40 = 5 K hotter.'] },
  ],
  words: [['conductivity k', 'heat flow per area for a slope of 1 K per metre'], ['thermal resistance', 'temperature difference divided by heat flow'], ['surface coefficient h', 'heat flow per area and kelvin into the air'], ['U', 'overall coefficient, 1/ΣR for one square metre'], ['critical radius', 'k/h, where a covered wire loses most heat'], ['q̇', 'heat made in each cubic metre']],
  ask: [['A wall of 0.3 m with k = 0.6 W/(m K) has a difference of 20 K between its faces. What is q?', '0.6 × 20/0.3 = 40 W/m².'], ['Three layers have R = 0.1, 0.5 and 0.4 m²K/W. What is q at 25 K?', '25 W/m².'], ['k = 0.2 and h = 8. What is the critical radius of a cable?', '0.025 m = 25 mm.']],
},
finslumped: {
  parts: [
    { h: 'Two questions about metal parts', p: ['Why does a motorcycle engine have thin ribs? And how long does a hot screw need to cool down? The first question is about steady heat along a thin piece of metal. The second one is about time. Both have an exponential function as the answer.'] },
    { h: 'The fin', p: ['Air takes heat badly, its h is small. So we give it more area. Ribs, called fins, stick out from the hot surface.', 'Take a slice dx of a fin with the cross-section A and the outline P. Heat flows in by conduction, and a part leaves through the surface P dx to the air. With θ = T - T_air the balance is kA d²θ/dx² = hPθ. So θ″ = m²θ with m = √(hP/(kA)).', 'For a very long fin θ = θ_b e^(-mx), where θ_b is the value at the base. The heat that enters at the base is kAmθ_b = √(hPkA) θ_b. For a fin of the length L whose tip loses nothing, this is multiplied by tanh(mL).'], pic: r`   hot  |====================  tip
   base |   -->   -->  -> >
        |====================
            ^   ^   ^   ^  to the air

   temperature above the air:
   |.
   | ' .
   |     ' - . _
   |              ' ' - - -
   +-----------------------> x` },
    { h: 'Is it a good fin?', p: ['The fin efficiency compares the real heat with the heat of a fin that is as hot as its base everywhere: η = tanh(mL)/(mL). The effectiveness compares the heat with the fin to the heat of the same spot without it.', 'The program takes an aluminium rod: 10 mm thick, 100 mm long, k = 200, h = 25 W/(m² K), base 80 K above the air. The rod gives 34 times more than the bare spot. It follows that fins should be thin and made of a good conductor. They belong on the side with the small h, usually the air side.'], code: r`from math import pi, sqrt, tanh
d, L, k, h, tb = 0.01, 0.1, 200, 25, 80
P, A = pi * d, pi * d * d / 4
m = sqrt(h * P / (k * A))
Q = sqrt(h * P * k * A) * tb * tanh(m * L)
print("efficiency", round(tanh(m*L) / (m*L), 2))
print("with", round(Q, 2), "W")
print("without", round(h * A * tb, 2), "W")`, lang: 'py', out: 'efficiency 0.86\nwith 5.41 W\nwithout 0.16 W\n' },
    { h: 'One temperature or many?', p: ['A hot body loses heat at its surface. If heat flows easily inside, the whole body has almost one temperature. The Biot number compares both resistances: Bi = hL_c/k, with the k of the solid and L_c = volume/surface. Below 0.1 one temperature is a good model.', 'L_c is half the thickness for a plate that is cooled on both sides, r/2 for a long rod and r/3 for a ball.'] },
    { h: 'Cooling down', p: ['For Bi < 0.1 the energy balance is -ρcV dθ/dt = hAθ. θ falls in proportion to itself, so θ = θ₀e^(-t/τ) with the time constant τ = ρcV/(hA) = ρcL_c/h.', 'Example: a steel ball of 12 mm with ρ = 7800 kg/m³, c = 460 J/(kg K), k = 45, h = 60. L_c = 2 mm and Bi = 0.0027, so the model is good. τ = 7800 × 460 × 0.002/60 = 120 s.', 'How long from 500 °C to 100 °C in air of 30 °C? The differences are 470 and 70. t = 120 × ln(470/70) = 228 s. Always use differences to the air, and never the °C values themselves.'] },
    { h: 'A fast thermometer', p: ['A thermocouple shows its own temperature, not that of the gas. After one τ it has covered 63% of the way, after 3τ 95%. For a fast answer τ must be small, so the wire must be thin.', 'In a thick body the change first reaches only a layer near the surface. Its depth is about √(αt), where α = k/(ρc) is the thermal diffusivity. The Fourier number Fo = αt/L_c² measures how far the change has come.'] },
  ],
  words: [['fin', 'a thin piece of metal that gives more area'], ['m', '√(hP/(kA)), how quickly the fin gets colder'], ['fin efficiency', 'real heat compared with a fin as hot as its base'], ['effectiveness', 'heat with the fin divided by heat without it'], ['Biot number', 'hL_c/k, resistance inside compared with outside'], ['L_c', 'volume divided by surface'], ['time constant τ', 'after it 37% of the difference are left']],
  ask: [['h = 100, L_c = 3 mm and k = 30. Is one temperature a good model?', 'Bi = 0.01, so yes.'], ['τ = 40 s. A part is 200 K hotter than the air. How much is it after 80 s?', '200/e² = 27 K.'], ['On which side of a car radiator are the fins, and why?', 'On the air side, because its h is small.']],
},
convection: {
  parts: [
    { h: 'Why blowing cools the soup', p: ['At the surface of a hot body the fluid sticks to it. So the heat must cross the first layer by conduction, as in a wall. If the fluid moves, it carries the heat away and keeps this layer thin. This is convection. Newton’s formula is Q = hA(T_wall - T_fluid). The whole difficulty is hidden in h.', 'In forced convection a fan or a pump moves the fluid. In natural convection it moves by itself, because warm fluid is lighter and rises.'] },
    { h: 'The Nusselt number', p: ['At the wall q = -k dT/dy and also q = hΔT. So h = k/δ_T, if the temperature falls over a layer of about δ_T. The Nusselt number Nu = hL/k says how many times more heat passes than through a resting layer of the thickness L. k belongs to the fluid here, and L is the pipe diameter or the plate length.', 'Experiments give Nu as a function of two other numbers, and from it h = Nu k/L.'] },
    { h: 'Reynolds and Prandtl', p: ['The Reynolds number says whether the flow is calm or turbulent. The Prandtl number Pr = ν/α = μc/k compares how quickly slowness and heat spread in the fluid. Air has 0.7, water about 7, oil some hundreds or more, liquid metals about 0.01.', 'So Pr compares the two boundary layers: δ/δ_T ≈ Pr^(1/3) in laminar flow. In oil the heat stays in a much thinner layer than the slowness.'] },
    { h: 'Flow in a pipe', p: ['Laminar and fully formed: Nu is a constant, 3.66 for a fixed wall temperature and 4.36 for a fixed heat flow. The speed does not matter.', 'Turbulent: Nu = 0.023 Re^0.8 Pr^n, with n = 0.4 if the fluid is heated and 0.3 if it is cooled. This is the formula of Dittus and Boelter. So twice the speed gives 2^0.8 = 1.74 times the h.', 'Along the pipe the fluid approaches the wall temperature: ṁc dT = hπd(T_w - T)dx. So the difference falls by the factor e^(-hπdL/(ṁc)). The program heats water from 20 °C in 3 m of a 25 mm pipe with a wall of 80 °C.'], code: r`from math import pi, exp
d, V, k = 0.025, 1.2, 0.61
Re, Pr = V * d / 0.8e-6, 5.5
Nu = 0.023 * Re**0.8 * Pr**0.4
h = Nu * k / d
m = 1000 * V * pi * d * d / 4
out = 80 - 60 * exp(-h * pi * d * 3 / (m * 4180))
print(round(Re), round(Nu), round(h))
print("leaves with", round(out, 1), "C")`, lang: 'py', out: '37500 208 5064\nleaves with 43.0 C\n' },
    { h: 'Natural convection', p: ['Without a fan the lift of warm fluid drives the flow. The Grashof number Gr = gβΔTL³/ν² compares this lift with the viscosity. β says how much the volume grows per kelvin. For a gas β = 1/T with T in kelvin.', 'Ra = Gr × Pr takes the place of Re: Nu goes with Ra^(1/4) in laminar and with Ra^(1/3) in turbulent flow. The h of resting air is only about 5 W/(m² K), and that of flowing water some thousands.'] },
    { h: 'Boiling', p: ['Heat a surface under water more and more. First the water only moves. Then bubbles rise and stir it, and the heat flow grows very fast. This is nucleate boiling. At the critical heat flux there are so many bubbles that they join to a layer of steam. Steam conducts badly, so the heat flow falls, although the surface is hotter. Later the whole surface is covered: film boiling.', 'If a given power must leave, as from a nuclear fuel rod, passing this point makes the metal suddenly very hot. So machines stay safely below it. A water drop that dances on a very hot pan rides on such a film.'], pic: r`   log q
     |         critical
     |            .               .
     |          .'  '.          .'
     |        .'      '.      .'
     |      .' bubbles  '. _ .'  film
     |   _.'               lowest point
     | .'  no bubbles      (Leidenfrost)
     +----------------------------------->
            wall temperature - 100 C` },
    { h: 'Condensation', p: ['Steam on a cold wall becomes water. Usually the water forms a film that runs down. The heat must pass through this film, so a thin film is good, and short walls are better than high ones. If the water forms single drops, parts of the wall stay free, and h is 5 to 10 times larger. But this is hard to keep up.'] },
  ],
  words: [['convection', 'heat carried by a moving fluid'], ['h', 'heat transfer coefficient, W/(m² K)'], ['Nusselt number Nu', 'hL/k with the k of the fluid'], ['Prandtl number Pr', 'μc/k, compares the spread of slowness and heat'], ['Grashof number Gr', 'lift of warm fluid compared with viscosity'], ['nucleate boiling', 'boiling with single bubbles'], ['critical heat flux', 'the largest heat flow of bubble boiling']],
  ask: [['Nu = 80, k = 0.6 W/(m K) and d = 40 mm. What is h?', '80 × 0.6/0.04 = 1200 W/(m² K).'], ['Laminar flow in a pipe gets twice as fast. What happens to h far from the inlet?', 'Nothing, Nu stays constant.'], ['Why does film boiling carry little heat?', 'The layer of steam is a bad conductor.']],
},
heatexchangers: {
  parts: [
    { h: 'Giving heat, but not mixing', p: ['In a car the hot cooling water must give its heat to the air, but the two must not mix. So they flow on two sides of a thin wall. Such a device is a heat exchanger. Usually two things are asked: how large must the wall be, or how warm do the fluids leave?'] },
    { h: 'The balance', p: ['What the hot side loses, the cold side gains: Q = ṁ_hc_h(T_h1 - T_h2) = ṁ_cc_c(T_c2 - T_c1). The product C = ṁc is the heat that the stream takes per kelvin.', 'Example: oil with C = 2 kW/K cools from 90 to 60 °C, so Q = 60 kW. Water with C = 3 kW/K warms from 20 °C by 20 K to 40 °C.'] },
    { h: 'Parallel flow and counter flow', p: ['In parallel flow both streams enter at the same end. The difference is large there and becomes small. The cold stream can never leave warmer than the hot one. In counter flow they enter at opposite ends. The difference is more even, and the cold stream may leave warmer than the hot one leaves.'], pic: r`   parallel              counter flow

   90 .                  90 .
       ' - . _  60            ' - . _  60
             _  40       40 .
         _ .                   ' - . _
   20 .                                20

   differences 70, 20    differences 50, 40` },
    { h: 'The mean difference', p: ['On a small piece of wall dQ = UΔT dA, with the overall coefficient U. The change of ΔT along the wall is proportional to dQ, so it is proportional to ΔT itself. So ΔT falls like an exponential. Its mean is the logarithmic mean ΔT_lm = (ΔT₁ - ΔT₂)/ln(ΔT₁/ΔT₂), where ΔT₁ and ΔT₂ are the differences at the two ends. Then Q = UA ΔT_lm.', 'If both ends have the same difference, the mean is this difference. The program finds the area for the example above with U = 0.4 kW/(m² K). Counter flow needs less.'], code: r`from math import log
def lm(a, b):
    return (a - b) / log(a / b)
for name, a, b in [("parallel", 90-20, 60-40),
                   ("counter", 90-40, 60-20)]:
    t = lm(a, b)
    print(name, round(t, 1), "K,",
          round(60 / (0.4 * t), 2), "m2")`, lang: 'py', out: 'parallel 39.9 K, 3.76 m2\ncounter 44.8 K, 3.35 m2\n' },
    { h: 'The overall coefficient', p: ['The heat passes three resistances in a row: the layer inside, the wall, and the layer outside. For a thin metal wall 1/U = 1/h_i + 1/h_o. With h = 2000 and 500 W/(m² K) U = 1/(0.0005 + 0.002) = 400. So the worse side decides, and improving the better side brings little.', 'After some time dirt covers the wall and adds one more resistance.'] },
    { h: 'If the outlet temperatures are not known', p: ['Then ΔT_lm cannot be written down. A second method helps. The largest possible heat is Q_max = C_min(T_h1 - T_c1), because the stream with the smaller C could at most reach the inlet temperature of the other one. The effectiveness is ε = Q/Q_max.', 'ε depends only on two numbers: NTU = UA/C_min, the size, and r = C_min/C_max. For counter flow ε = (1 - e^(-NTU(1-r)))/(1 - r e^(-NTU(1-r))). In the example NTU = 0.4 × 3.35/2 = 0.67 and r = 2/3. This gives ε = 0.43, and 0.43 × 2 × 70 = 60 kW, as it must be.'] },
    { h: 'One side boils or condenses', p: ['While steam condenses, its temperature stays the same. It behaves like a stream with an infinite C, so r = 0. Then ε = 1 - e^(-NTU), and the direction of the flow does not matter. Example: NTU = 1 gives 63%.'] },
  ],
  words: [['parallel flow', 'both streams enter at the same end'], ['counter flow', 'the streams run against each other'], ['ΔT_lm', 'logarithmic mean of the differences at the two ends'], ['U', 'overall coefficient for wall and both layers'], ['C', 'mass per second times specific heat'], ['effectiveness ε', 'heat divided by the largest possible heat'], ['NTU', 'UA/C_min, the size of the exchanger']],
  ask: [['Counter flow: hot 100 to 70 °C, cold 30 to 60 °C. What is ΔT_lm?', 'Both ends have 40 K, so 40 K.'], ['C_h = 5 and C_c = 2 kW/K, inlets 110 and 10 °C. What is Q_max?', '2 × 100 = 200 kW.'], ['Can the cold stream leave warmer than the hot one leaves?', 'Yes, but only in counter flow.']],
},
radiation: {
  parts: [
    { h: 'Heat without a carrier', p: ['Between the sun and the earth there is empty space. Conduction and convection are not possible there, and still we feel the heat. It comes as electromagnetic waves. Every body sends them out because its charges move with the heat, and it also takes in the waves of others.'] },
    { h: 'How much is sent out?', p: ['A black body takes in all rays that hit it. It is also the strongest sender: E = σT⁴, with σ = 5.67 × 10⁻⁸ W/(m² K⁴) and T in kelvin. This is the law of Stefan and Boltzmann. Twice the temperature gives 16 times the heat.', 'Real surfaces send only the share ε, the emissivity: E = εσT⁴. Black paint has about 0.95, polished metal about 0.05.', 'Kirchhoff’s law says that the share α that a surface takes in equals ε at the same temperature. Otherwise a body could warm up by itself in a room where everything has the same temperature.'] },
    { h: 'Which waves?', p: ['The hotter a body is, the shorter are its strongest waves: λ_max T = 2898 µm K, the law of Wien. The sun with 5800 K has its maximum at 0.5 µm, which is visible light. A body at 300 K has it at 9.7 µm, far infrared. So we do not see a warm wall, but a thermal camera does.'] },
    { h: 'Who sees whom?', p: ['The view factor F₁₂ is the share of the rays from surface 1 that reach surface 2 directly. Two rules are enough for many tasks. All factors from one surface add up to 1, if it is surrounded completely. And A₁F₁₂ = A₂F₂₁.', 'Example: a half ball (1) closed by a flat disc (2). The disc is flat and sees only the half ball, so F₂₁ = 1. F₁₂ = A₂/A₁ = πr²/(2πr²) = 0.5. The other half of its rays falls on the half ball itself: F₁₁ = 0.5.'], pic: r`          . - ~ - .
       .      1      .
      /   \   |   /   \
     /     \  |  /     \
    +-------------------+
              2
    F21 = 1    F12 = 1/2    F11 = 1/2` },
    { h: 'The exchange', p: ['A small body in a large room gets almost nothing of its own rays back. So Q = εAσ(T₁⁴ - T₂⁴). Example: a person with a surface of 1.5 m², 306 K, ε = 0.95, in a room of 293 K loses 0.95 × 1.5 × 5.67 × (3.06⁴ - 2.93⁴) = 113 W by radiation.', 'Between two surfaces rays go to and fro. Here resistances help again: each surface has (1 - ε)/(εA), and the space between them 1/(A₁F₁₂). For two large plates this gives q = σ(T₁⁴ - T₂⁴)/(1/ε₁ + 1/ε₂ - 1).'] },
    { h: 'Shields', p: ['Put a thin shiny sheet between two plates. It is not connected to anything. Now the heat must cross two gaps, and each has shiny surfaces with a large resistance. The program uses plates of 600 and 400 K with ε = 0.8 and 0.4, and a shield with ε = 0.05 on both sides.', 'The heat flow falls to less than a tenth. Many such layers protect satellites. If all surfaces have the same ε, n shields reduce the flow to 1/(n + 1).'], code: r`def gap(e1, e2):
    return 1/e1 + 1/e2 - 1
E = 5.67 * (6**4 - 4**4)        # W/m2
print(round(E / gap(0.8, 0.4)))
print(round(E / (gap(0.8, 0.05) + gap(0.05, 0.4))))`, lang: 'py', out: '2144\n141\n' },
  ],
  words: [['black body', 'takes in all rays and sends the most'], ['emissivity ε', 'radiation compared with a black body'], ['Stefan-Boltzmann', 'E = εσT⁴'], ['Wien', 'λ_max T = 2898 µm K'], ['view factor F₁₂', 'the share of the rays from 1 that reach 2'], ['radiation shield', 'a shiny sheet between two surfaces']],
  ask: [['A surface goes from 300 K to 600 K. How many times more does it send out?', '16 times.'], ['A₁ = 2 m², A₂ = 4 m² and F₁₂ = 0.6. What is F₂₁?', '2 × 0.6/4 = 0.3.'], ['Two plates exchange 900 W/m². Two shields with the same ε are put between them. What is left?', '900/3 = 300 W/m².']],
},
};
