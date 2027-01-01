import type { Easy } from './easy';
const r = String.raw;
export const EASY_MAKE: Record<string, Easy> = {
metals: {
  parts: [
    { h: 'Why do metals bend and glass break?', p: ['The behaviour of a material comes from the order of its atoms. An engineer who knows this order can make a metal soft for shaping and hard for use. This lesson looks at the atoms, at mixtures, and at the tests that give the numbers.'] },
    { h: 'Atoms in rows', p: ['In a metal the atoms stand in a regular pattern, a crystal. Its smallest repeated box is the unit cell. In the body-centred cell (BCC) an atom stands at each of the 8 corners and one in the middle. A corner belongs to 8 cells, so the cell has 8/8 + 1 = 2 atoms. Iron at room temperature is like this. In the face-centred cell (FCC), as in copper and aluminium, atoms stand at the corners and in the middle of the 6 faces: 1 + 6/2 = 4 atoms.', 'In FCC the atoms touch along the diagonal of a face: 4r = a√2. So 74% of the space is filled. In BCC they touch along the diagonal through the cell: 4r = a√3, and 68% is filled. The program finds the density of copper only from the size of its atoms, 0.128 nm. The measured value is 8.9 g/cm³.'], code: r`from math import sqrt, pi
r = 0.128e-7                   # cm
a = 4 * r / sqrt(2)
mass = 4 * 63.55 / 6.022e23    # g, 4 atoms
print("density", round(mass / a**3, 2))
print("filled", round(4 * 4/3*pi * r**3 / a**3, 2))
print("BCC", round(pi * sqrt(3) / 8, 2))`, lang: 'py', out: 'density 8.9\nfilled 0.74\nBCC 0.68\n' },
    { h: 'How a metal bends', p: ['If a metal is bent for good, layers of atoms slide over each other. This does not happen everywhere at once. A fault in the pattern, a dislocation, moves through the crystal step by step, as one moves a carpet by pushing a fold through it.', 'Everything that stops dislocations makes the metal stronger: foreign atoms, small particles, many other dislocations from cold working, and the borders between grains. So a metal with small grains is stronger.'] },
    { h: 'Mixtures and the lever rule', p: ['Steel is iron with a little carbon. Such a mixture is called an alloy. A phase diagram shows which phases exist at each temperature and composition. Between two phases with the compositions C₁ and C₂ an alloy with C₀ splits into both.', 'Let f₂ be the share of phase 2. The mean must be C₀ = (1 - f₂)C₁ + f₂C₂, so f₂ = (C₀ - C₁)/(C₂ - C₁). It is the arm on the other side divided by the whole length. Example: C₀ = 46%, liquid with 40% and solid with 55%. The solid part is 6/15 = 0.4.'], pic: r`   liquid        alloy             solid
     40 ---------- 46 ---------------- 55
      |<--- 6 --->|<------- 9 ------->|

   solid part  =  6 / 15  = 0.4
   liquid part =  9 / 15  = 0.6` },
    { h: 'Iron and carbon', p: ['Hot iron is FCC and can dissolve up to about 2% of carbon. This phase is austenite. When it cools below 727 °C it becomes BCC iron, ferrite, which dissolves almost none (0.02%). The carbon must go somewhere: it forms the hard compound Fe₃C, cementite.', 'At 0.8% carbon the whole austenite turns into thin layers of ferrite and cementite, called pearlite. A steel with 0.4% becomes partly ferrite. Its share of pearlite is (0.4 - 0.02)/0.78 = 49%. More pearlite means a stronger but less ductile steel.'] },
    { h: 'The pull test', p: ['A bar is pulled until it breaks. The engineering stress s = F/A₀ and strain e = ΔL/L₀ use the first sizes. But the bar becomes thinner. The true values are σ = s(1 + e) and ε = ln(1 + e), until a neck forms at one place.', 'In the plastic range many metals follow σ = Kεⁿ. The neck begins at ε = n. Example: K = 600 MPa and n = 0.2. Then σ = 600 × 0.2^0.2 = 435 MPa, and the tensile strength on the first area is 435 × e^(-0.2) = 356 MPa.'] },
    { h: 'Hardness and hidden cracks', p: ['Hardness is the resistance against a dent. Brinell presses a ball into the metal and divides the force by the area of the dent. Vickers uses a diamond pyramid, and Rockwell measures the depth.', 'Some tests do not hurt the part. Coloured liquid shows cracks that are open to the surface, magnetic powder shows cracks near the surface of iron, and ultrasound and X-rays find faults deep inside.'] },
  ],
  words: [['unit cell', 'the smallest repeated box of a crystal'], ['BCC, FCC', 'cells with an extra atom in the middle, or on each face'], ['dislocation', 'a line fault that moves when metal bends'], ['alloy', 'a metal mixed with other elements'], ['phase', 'a part with one structure and one composition'], ['pearlite', 'thin layers of ferrite and cementite, 0.8% carbon'], ['true strain', 'ln(1 + e)'], ['hardness', 'resistance against a dent']],
  ask: [['C₀ = 30%, and the phases have 20% and 60%. What is the share of the second one?', '10/40 = 0.25.'], ['How many atoms belong to a BCC cell?', '2.'], ['e = 0.2 and s = 250 MPa before the neck. What is the true stress?', '300 MPa.']],
},
heattreatment: {
  parts: [
    { h: 'One steel, many properties', p: ['A file must be very hard. A spring must be strong but may not break. A wire must be soft to be bent. All three can be made of nearly the same steel. The difference is only how it was heated and cooled. So heat treatment is a way to choose the arrangement of iron and carbon.'] },
    { h: 'Slow cooling', p: ['First the steel is heated above 727 °C until it is austenite and the carbon is dissolved evenly. Then it cools. To form ferrite and cementite, the carbon atoms must walk through the metal. This needs time.', 'Annealing: cool in the closed oven, very slowly. The atoms walk far, the layers of the pearlite become thick, and the steel is soft. Normalising: cool in still air. The layers and grains are finer, and the steel is a little stronger.'] },
    { h: 'Quenching', p: ['Throw the hot steel into water. Now the carbon has no time to walk away. Below about 200 to 300 °C the crystal flips into a new form without any walking: martensite. The carbon is caught in it and stretches the cells. So dislocations can hardly move, and the steel is very hard. But it is also brittle like glass and under high inner stress.', 'So it must be warmed again, for example to 200 to 600 °C, always below 727 °C. This is tempering. A part of the carbon leaves the cells and forms tiny particles. The steel loses a little hardness and becomes much tougher.'] },
    { h: 'The TTT diagram', p: ['TTT means time, temperature, transformation. Hold austenite at a fixed temperature, and note when the change begins and ends. Just below 727 °C it is slow, because there is little reason to change. At low temperature it is also slow, because atoms hardly walk. In between, near 550 °C, it is fastest. So the curve has a nose.', 'Cool so quickly that the line passes left of the nose, and you get martensite. The slowest rate for which this works is the critical cooling rate. If the steel is held below the nose, a fine mixture forms, bainite, which is strong and still tough.'], pic: r`   T
   727 - - - - - - - - - - - - - - -
     |  austenite      .    '
     |            .  '   coarse pearlite
     |  |      (        fine pearlite
     |  | 550 (  nose
     |  |      ' .
     |   \         ' .   bainite
   Ms|----\--------------------------
     |     \  martensite
     +--------------------------> log t
      fast cooling: left of the nose` },
    { h: 'Hard to which depth?', p: ['In a thick part the inside cools slowly, so only the outside becomes martensite. Hardenability says how deep the hardening reaches. It is measured with the Jominy test: a hot bar is cooled with water at one end only, and the hardness is measured along it.', 'Chromium, molybdenum and nickel make the walking of atoms slower. They move the nose to the right, so a slow cooling in oil is enough. The hardness itself depends mainly on the carbon. Do not mix up these two words.'] },
    { h: 'Hard outside, tough inside', p: ['A gear needs a hard surface, but its core must bear blows. In carburising a soft steel lies in a hot gas with much carbon, and carbon walks into the surface. Atoms move at random, so the depth grows only with √(Dt). Twice the depth needs four times the time.', 'D grows strongly with the temperature: D = D₀e^(-Q/(RT)). The program uses D₀ = 2.3 × 10⁻⁵ m²/s and Q = 148 kJ/mol for carbon in austenite. 100 degrees more save two thirds of the time.'], code: r`from math import exp, sqrt
def depth(celsius, hours):
    D = 2.3e-5 * exp(-148000 / (8.314 * (celsius + 273)))
    return round(1000 * sqrt(D * 3600 * hours), 2)
print(depth(900, 4), depth(900, 16), depth(1000, 4))`, lang: 'py', out: '0.29 0.58 0.53\n' },
    { h: 'Aluminium is different', p: ['Aluminium with a little copper does not form martensite. It is heated until the copper is dissolved, and then quenched. At first it is soft. During the next hours or days tiny particles with copper form and stop the dislocations. The metal becomes strong by itself. This is age hardening, and it is used for aircraft.'] },
  ],
  words: [['austenite', 'hot FCC iron that dissolves much carbon'], ['annealing', 'very slow cooling, makes soft'], ['quenching', 'very fast cooling'], ['martensite', 'hard and brittle, made without walking of atoms'], ['tempering', 'warming after quenching, makes tougher'], ['bainite', 'a fine, strong and tough mixture'], ['hardenability', 'how deep the hardening reaches'], ['carburising', 'bringing carbon into the surface']],
  ask: [['A depth of 0.5 mm needs 2 hours. How long does 1.5 mm need at the same temperature?', '9 × 2 = 18 hours.'], ['Why is a quenched knife tempered?', 'It is too brittle and could break.'], ['Which structure is the hardest?', 'Martensite.']],
},
casting: {
  parts: [
    { h: 'Pouring a shape', p: ['Some parts, such as an engine block, have shapes that no one can cut out of a full piece cheaply. So metal is melted and poured into a hollow of the right shape. The idea is easy. The difficulties come from three facts: metal shrinks, it takes in gas, and it may freeze before the hollow is full.'] },
    { h: 'The mould', p: ['A model of the part, the pattern, is pressed into sand and taken out again. What remains is the hollow. The pattern is a little larger than the part, because the metal shrinks while it cools, steel by about 2% in length. Its sides are slightly slanted, so that it can be pulled out. Holes inside the part are made with pieces of hard sand, the cores.', 'The metal flows down through the sprue and then through the gate into the hollow. A falling stream becomes faster and thinner. So the sprue also gets narrower downwards, otherwise it would suck in air.'], pic: r`     pour              riser
    \    /            |    |
     |  |             |    |
     |  | sprue   ____|    |____
     |  |        |              |
     |  '--------'   casting    |
     '-----------.              |
         gate    |______________|

          sand all round` },
    { h: 'How long until it is solid?', p: ['The heat in the metal goes with its volume V. It leaves through the surface A into the sand. The sand becomes warm, so the heat flow falls like 1/√t, and the heat that has left up to the time t goes with A√t. Both are equal at the end: V goes with A√t. So t = B(V/A)². This is Chvorinov’s rule. V/A is called the modulus M.', 'The program compares three bodies with the same volume of 1000 cm³ and B = 2 min/cm². The ball is liquid longest, because it has the smallest surface.'], code: r`from math import pi
ball = 4 * pi * (3000 / (4 * pi)) ** (2/3)
cube = 6 * 10 * 10
plate = 2 * (40*25 + 40*1 + 25*1)
for name, A in [("ball", ball), ("cube", cube),
                ("plate", plate)]:
    M = 1000 / A
    print(name, round(M, 2), round(2 * M * M, 1), "min")`, lang: 'py', out: 'ball 2.07 8.6 min\ncube 1.67 5.6 min\nplate 0.47 0.4 min\n' },
    { h: 'The riser', p: ['When metal becomes solid it needs less space, and a hole remains in the place that freezes last. So a store of liquid metal is added, the riser. It feeds the casting and is cut off later. It works only if it is the last part to freeze. So M_riser should be about 1.2 × M_casting.', 'Example: a cylinder beside the casting with the height equal to its diameter d has V = πd³/4 and A = πd² + 2 × πd²/4 = 1.5πd². So M = d/6. A large plate of 20 mm has M = 10 mm. The riser needs 12 mm, so d = 72 mm.', 'Shrinking after freezing cannot be fed. The larger pattern takes care of it.'] },
    { h: 'Filling time', p: ['The metal leaves the gate like water from a tank: V = √(2gh), with the height h of metal above the gate. For h = 20 cm this is 198 cm/s. A gate of 4 cm² fills 4000 cm³ in 4000/(4 × 198) = 5 s.', 'If the gate is at the bottom, the metal in the mould presses against the flow, which becomes slower and slower. This takes longer, but it is calmer.'] },
    { h: 'Other ways and typical faults', p: ['Die casting presses aluminium or zinc into a steel mould that is used again and again. Lost wax: a wax model is covered with ceramic and melted out. This is exact enough for turbine blades. Centrifugal casting turns the mould and makes pipes.', 'Faults: gas makes round blow holes. A missing riser makes shrinkage holes. If two streams meet when they are too cold, they do not join, and this is a cold shut. If the metal freezes before the mould is full, it is a misrun.'] },
  ],
  words: [['pattern', 'the model that makes the hollow'], ['core', 'a piece of sand that makes a hole in the part'], ['sprue, gate', 'the channel down, and the entrance to the hollow'], ['riser', 'a store of liquid metal that freezes last'], ['modulus M', 'volume divided by cooling surface'], ['cold shut', 'two cold streams that did not join'], ['misrun', 'the mould was not filled']],
  ask: [['A cube has edges of 12 cm. What is its modulus?', 'a/6 = 2 cm.'], ['M is made 3 times larger. What happens to the freezing time?', 'It is 9 times as long.'], ['Why is the pattern larger than the part?', 'Because the solid metal shrinks while it cools.']],
},
forming: {
  parts: [
    { h: 'Shaping without cutting', p: ['A wire, a rail and a car door are not cut out of a block. The metal is pressed or pulled into its shape. Nothing is wasted, and the metal often becomes stronger. In all these processes one rule helps: the volume stays the same. What becomes thinner must become longer or wider.'] },
    { h: 'Hot or cold', p: ['Cold metal becomes harder when it is shaped, because dislocations block each other. This is work hardening. Above a certain temperature, about 0.4 to 0.5 of the melting point in kelvin, new grains without faults grow all the time. This is recrystallisation.', 'Above this border we speak of hot working: small forces, large changes, but a rough surface with scale. Below it is cold working: large forces, but exact sizes, a smooth surface and a stronger metal.'] },
    { h: 'True strain', p: ['A bar of the height h₀ is pressed to h. Each small step adds dh/h, so the sum is ε = ln(h₀/h). Because the volume stays, h₀/h = A/A₀ in pressing, and for pulling ε = ln(A₀/A). These true strains can simply be added over several steps. Engineering strains cannot.', 'The stress that the metal needs to flow grows with the strain: σ = Kεⁿ. Its mean over the process is Ȳ = Kεⁿ/(1 + n).'] },
    { h: 'Rolling', p: ['Two rolls pull a plate into a gap and make it thinner. At the entrance the roll presses in the direction of its radius, so a part of this pushes the plate back. Friction pulls it in. It works only if μ ≥ tan α, where α is the angle of the contact. For small angles α = √(Δh/R). So the largest step is Δh = μ²R.', 'Example: R = 300 mm and μ = 0.1 give 3 mm. From 30 to 20 mm four passes are needed.', 'The contact has the length L = √(RΔh) = 30 mm. With a width of 200 mm and a flow stress of 150 MPa the force is 900 kN. It acts about in the middle of the contact, so each roll needs the torque FL/2. At 30 turns per minute both together need 2πFLN/60 = 85 kW.'], pic: r`             ( roll )
   h0         \    /
   ============\__/
   ------>       ________  h
   ============/  \======
              /    \
             ( roll )
   slow in      fast out` },
    { h: 'Drawing a wire', p: ['A wire is pulled through a hole that is smaller than the wire. Without friction the work per volume is ∫σ dε, and it comes only from the pull. So the drawing stress is σ_d = Ȳ ln(A₀/A).', 'The pull must not break the wire that is already thin. For a metal that does not harden this means σ_d ≤ Y, so ln(A₀/A) ≤ 1. Then at most 1 - 1/e = 63% of the area can be removed in one step, in practice less. The program draws from 10 to 8 mm with K = 500 MPa and n = 0.25.'], code: r`from math import log, pi
K, n, d0, d1 = 500, 0.25, 10, 8
e = 2 * log(d0 / d1)
Y = K * e**n / (1 + n)
s = Y * e
print("strain", round(e, 3), " stress", round(s), "MPa")
print("force", round(s * pi * d1**2 / 4 / 1000, 1), "kN")
print("limit", round(K * e**n), "MPa")`, lang: 'py', out: 'strain 0.446  stress 146 MPa\nforce 7.3 kN\nlimit 409 MPa\n' },
    { h: 'Extrusion and forging', p: ['In extrusion a block is pushed through a hole, as toothpaste out of a tube. The pressure without friction is again Ȳ ln(A₀/A). Since the metal is pressed and not pulled, much larger changes are possible in one step.', 'In forging a hammer or a press shapes the block. When a flat disc is pressed, its surface rubs on the tools. The middle cannot move outwards easily, so the pressure is largest there. This is called the friction hill. The mean pressure on a disc with the radius r and the height h is about Y(1 + 2μr/(3h)).'] },
  ],
  words: [['work hardening', 'cold shaping makes the metal harder'], ['recrystallisation', 'new grains grow and the metal becomes soft again'], ['true strain', 'ln(A₀/A) or ln(h₀/h), can be added'], ['flow stress', 'the stress needed to keep the metal flowing'], ['draft Δh', 'how much thinner the plate becomes in one pass'], ['drawing', 'pulling through a hole'], ['extrusion', 'pushing through a hole'], ['friction hill', 'the high pressure in the middle of a pressed disc']],
  ask: [['R = 400 mm and μ = 0.15. What is the largest draft?', '0.0225 × 400 = 9 mm.'], ['A bar goes from 100 to 50 mm². What is the true strain?', 'ln 2 = 0.693.'], ['Is the metal harder after hot working?', 'Usually no, because new grains form at once.']],
},
sheetmetal: {
  parts: [
    { h: 'From a flat sheet to a pot', p: ['Car doors, cans and pots begin as a flat sheet. Three steps are enough for most parts: cut it, bend it, or draw it to a hollow shape. A press does each step in less than a second, so even a small saving of force or material counts.'] },
    { h: 'Cutting with punch and die', p: ['A punch pushes the sheet through a hole in the die. The metal is sheared along the edge of the punch. The cut area is the length of the line L × the thickness t. So F = Ltτ, with the shear strength τ.', 'Example: a disc of 60 mm from a sheet of 2 mm with τ = 300 MPa. F = π × 60 × 2 × 300 = 113 kN. The metal breaks before the punch has gone through, for example after 40% of t. So the work is only 113 kN × 0.8 mm = 90 J.', 'If the punch is ground at a slant, it does not cut the whole line at once. The force becomes Fpt/(pt + s), where p is the share of t before breaking, and s is the height of the slant. The work stays the same.'] },
    { h: 'Which tool gets the size?', p: ['Between punch and die there must be a small gap, the clearance c on each side. Is the disc the part, or the hole?', 'Blanking: the piece that falls out is the part. Its size is that of the die. So make the die with the size of the part and the punch smaller by 2c. Piercing: the hole is wanted, and its size is that of the punch. So make the punch right and the die larger by 2c. For a hole of 60 mm with c = 0.1 mm: punch 60.0, die 60.2.'], pic: r`             | punch |
             |       |
   ==========|=======|==========  sheet
             |       |
   ######## c|       |c #########
   #  die  #           #  die   #
   #########           ##########
              falls out` },
    { h: 'Bending', p: ['In a bend the outer side gets longer and the inner side shorter. Somewhere in between lies the neutral line, at the distance kt from the inner side, with k between 0.33 and 0.5. The flat sheet needs the length of this line: L = α(R + kt), with the angle α in radians and the inner radius R.', 'Example: 90°, R = 4 mm, t = 2 mm, k = 0.4. L = 1.571 × 4.8 = 7.5 mm.'] },
    { h: 'Spring back', p: ['When the tool opens, the elastic part of the strain goes back, and the bend opens a little. The radius grows from R_i to R_f: R_i/R_f = 4x³ - 3x + 1, with x = R_iY/(Et). Y is the yield stress. The program shows t = 1 mm, Y = 300 and E = 210,000 MPa. A sharp bend keeps its shape, and a wide one springs back much. So the tool must bend more than the drawing says.'], code: r`for Ri in (5, 20, 50):
    x = Ri * 300 / 210000
    Rf = Ri / (4 * x**3 - 3 * x + 1)
    print(Ri, "->", round(Rf, 2), "mm")`, lang: 'py', out: '5 -> 5.11 mm\n20 -> 21.87 mm\n50 -> 63.52 mm\n' },
    { h: 'Deep drawing', p: ['A punch pushes a flat disc through a ring, and a cup is made. How large must the disc be? The thickness stays nearly the same, so the area stays: πD²/4 = πd²/4 + πdh. So D = √(d² + 4dh). Example: d = 50 mm and h = 40 mm give D = 102 mm.', 'The wall of the cup must pull the outer ring inwards. If D/d is more than about 2, the wall tears. Here it is 2.05, so two draws are safer.', 'The ring gets smaller and tends to form wrinkles. A blank holder presses it flat. If it presses too little, wrinkles appear. If it presses too much, the cup tears.'] },
  ],
  words: [['punch, die', 'the moving tool, and the fixed tool with the hole'], ['clearance c', 'the gap between punch and die on each side'], ['blanking', 'the piece that falls out is the part'], ['piercing', 'the hole is what is wanted'], ['spring back', 'the bend opens when the tool is removed'], ['blank', 'the flat disc before drawing'], ['drawing ratio', 'D/d, at most about 2 in one step']],
  ask: [['A square hole of 30 mm is cut in a sheet of 1 mm with τ = 250 MPa. What is the force?', '120 × 1 × 250 = 30 kN.'], ['A disc of 40 mm is the part, c = 0.05 mm. How large are die and punch?', 'Die 40.0, punch 39.9 mm.'], ['d = 30 mm and h = 20 mm. How large is the blank?', '√(900 + 2400) = 57.4 mm.']],
},
welding: {
  parts: [
    { h: 'Making one piece out of two', p: ['Two pieces of steel do not stick together, because their surfaces touch only at some points and are covered with oxide. Welding melts the edges so that they flow into each other, or it presses them together very strongly. After this the atoms form one metal.', 'In brazing and soldering the parts do not melt. Only a filler metal flows into the gap. Above 450 °C it is called brazing, below it soldering.'] },
    { h: 'The electric arc', p: ['Between an electrode and the work a current can flow through hot gas. This arc is a small steady lightning of more than 5000 °C. Its power is VI. A part is lost to the air, and the share η reaches the work.', 'If the torch moves with the speed v, each millimetre gets H = ηVI/v. Example: 24 V, 200 A, η = 0.8 and 5 mm/s give 768 J/mm. Too little heat does not melt deep enough, and too much makes a wide soft zone.'] },
    { h: 'Working point', p: ['The power source cannot give any voltage at any current. Its line is often V = V₀ - (V₀/I_s)I, with the open voltage V₀ and the short-circuit current I_s. The arc needs V = a + bL, more for a longer arc L. The real current is where both agree.', 'The power VI of such a source is largest at half of V₀ and half of I_s. The program uses V₀ = 70 V, I_s = 350 A and an arc with V = 15 + 3L. When the hand moves from 3 to 5 mm, the current changes only a little. So a falling line is good for welding by hand.'], code: r`V0, Is = 70, 350
for L in (3, 4, 5):            # mm
    V = 15 + 3 * L
    I = (V0 - V) * Is / V0
    print(L, "mm:", V, "V", round(I), "A", round(V * I), "W")
print("largest", V0 / 2 * Is / 2, "W")`, lang: 'py', out: '3 mm: 24 V 230 A 5520 W\n4 mm: 27 V 215 A 5805 W\n5 mm: 30 V 200 A 6000 W\nlargest 6125.0 W\n' },
    { h: 'Keeping the air away', p: ['Hot iron takes oxygen and nitrogen from the air and becomes brittle. So each process has a way to protect the metal. Hand welding: the cover of the electrode burns and gives gas and slag. TIG: a tungsten electrode that does not melt, in argon. MIG and MAG: a wire that melts and is fed all the time, in argon or in CO₂. Submerged arc: under a layer of powder, for thick plates.'], pic: r`        electrode
           | |
    gas ~  | |  ~ gas
     ~    \|_|/    ~
        ~  /|\  ~   arc
   ======./   \.=======
   work    pool   heat zone
   ====================` },
    { h: 'Spot welding', p: ['Car bodies are joined with spots. Two copper electrodes press the sheets together, and a large current flows for a short time. The heat is Q = I²Rt. The resistance is largest where the sheets touch, so they melt there.', 'Example: 10,000 A, 150 µΩ, 0.2 s. Q = 10⁸ × 1.5 × 10⁻⁴ × 0.2 = 3000 J. If the melted spot has 80 mm³ and needs 10 J/mm³, only 800 J are used. The rest flows into the copper and the sheets.'] },
    { h: 'How long may the machine work?', p: ['The source becomes hot with I². The duty cycle D is the part of 10 minutes in which the arc may burn. For the same heating I²D stays constant. Example: 300 A at 40%. For 200 A D = 0.4 × 9/4 = 90%.'] },
    { h: 'Beside the weld', p: ['The metal next to the weld did not melt, but it was very hot. This is the heat affected zone. In steel with much carbon it may cool so quickly that martensite forms, and cracks follow. So thick parts are warmed before welding.', 'Some processes do not melt at all. In friction welding one part turns and is pressed on the other. In friction stir welding a turning pin mixes the edges of aluminium sheets. Laser and electron beams make very narrow, deep welds.'] },
  ],
  words: [['arc', 'a current through hot gas'], ['heat input H', 'ηVI/v, heat for each millimetre'], ['filler', 'extra metal for the joint'], ['brazing', 'only the filler melts, above 450 °C'], ['TIG, MIG', 'arc welding in a gas, with a lasting or a melting electrode'], ['duty cycle', 'part of 10 minutes with the arc burning'], ['heat affected zone', 'metal beside the weld, changed but not melted']],
  ask: [['25 V, 160 A, η = 0.75 and 6 mm/s. What is the heat per millimetre?', '3000/6 = 500 J/mm.'], ['The current of a spot weld is doubled for the same time. What happens to the heat?', 'It is 4 times as large.'], ['A source has 80 V open and 400 A in short circuit. What is its largest power?', '40 × 200 = 8 kW.']],
},
machining: {
  parts: [
    { h: 'Taking away what is not wanted', p: ['A shaft must fit its bearing to a hundredth of a millimetre. Casting and forging are not that exact. So the last layer is cut away as chips. In turning the work turns and the tool moves along it. In milling and drilling the tool turns.'] },
    { h: 'Speed, feed and depth', p: ['Cutting speed V: how fast the metal passes the edge. For a diameter D in mm and N turns per minute V = πDN/1000 in m/min. Feed f: how far the tool moves in one turn. Depth d: the thickness of the layer.', 'In one minute the tool moves fN. So the length L takes t = L/(fN). Example: D = 60 mm, N = 400, f = 0.25 mm, L = 240 mm. V = 75.4 m/min and t = 240/100 = 2.4 minutes. The metal removed per minute is Vfd.'] },
    { h: 'How a chip is made', p: ['The tool does not split the metal like an axe. It presses the layer until this slides along a plane in front of the edge, the shear plane. The chip is always thicker than the layer before. The chip ratio r = t₁/t₂ is below 1, with t₁ the thickness before and t₂ after.', 'The rake angle α is the slant of the tool face. Let s be the length of the shear plane and φ its angle. Then t₁ = s sin φ and t₂ = s cos(φ - α). Divide both and solve: tan φ = r cos α/(1 - r sin α). A large φ means a short shear plane and a small force.'], pic: r`                     /  /
              chip  /  /|  tool
                   /  / |
   t1  -----------/--/  |
    |            /  \___|
    v ----------/--------------
        shear plane at angle phi
   <--- work moves against the tool` },
    { h: 'Forces', p: ['On the tool act the cutting force F_c, in the direction of the speed, and the thrust force F_t, at a right angle to it. Both can be measured. The chip rubs on the tool face. Turning the two forces by α gives the friction there: μ = tan β = (F_c tan α + F_t)/(F_c - F_t tan α).', 'In the shear plane the force is F_s = F_c cos φ - F_t sin φ. Its area is bt₁/sin φ, with b the width of the cut. Merchant assumed that the metal chooses the angle with the least work: 2φ + β - α = 90°. So less friction gives a larger φ.'] },
    { h: 'A full example', p: ['t₁ = 0.25 mm, t₂ = 0.6 mm, b = 2 mm, α = 10°, F_c = 800 N, F_t = 400 N. The program works out the shear angle, the friction and the shear stress.'], code: r`from math import *
t1, t2, b, Fc, Ft = 0.25, 0.6, 2, 800, 400
a = radians(10)
r = t1 / t2
phi = atan(r * cos(a) / (1 - r * sin(a)))
mu = (Fc * tan(a) + Ft) / (Fc - Ft * tan(a))
Fs = Fc * cos(phi) - Ft * sin(phi)
tau = Fs * sin(phi) / (b * t1)
print("phi", round(degrees(phi), 1))
print("mu", round(mu, 2), " tau", round(tau), "MPa")`, lang: 'py', out: 'phi 23.9\nmu 0.74  tau 461 MPa\n' },
    { h: 'Power and heat', p: ['Only F_c acts in the direction of the motion. So the power is F_cV. With V = 75.4 m/min = 1.26 m/s it is 800 × 1.26 = 1005 W. Do not forget to change minutes to seconds.', 'The energy for each cubic millimetre is F_c/(bt₁) = 800/0.5 = 1600 N/mm² = 1.6 J/mm³. Nearly all of it becomes heat. At usual speeds most of this heat leaves with the chip, and this protects the work.'] },
    { h: 'Kinds of chips', p: ['Soft metals at high speed give long smooth chips. At low speed small bits of metal may stick to the edge. This built-up edge breaks off again and again and makes the surface rough. Brittle metals such as cast iron give short broken chips.'] },
  ],
  words: [['cutting speed V', 'how fast the metal passes the edge'], ['feed f', 'movement of the tool in one turn'], ['rake angle α', 'the slant of the tool face'], ['shear plane', 'the plane in which the metal slides and becomes a chip'], ['chip ratio r', 't₁/t₂, below 1'], ['F_c, F_t', 'cutting force and thrust force'], ['built-up edge', 'metal that sticks to the edge of the tool']],
  ask: [['D = 100 mm and N = 300. What is the cutting speed?', '94.2 m/min.'], ['α = 0 and r = 0.5. What is tan φ?', '0.5.'], ['F_c = 600 N and V = 120 m/min. What is the power?', '600 × 2 = 1200 W.']],
},
toollife: {
  parts: [
    { h: 'Every edge becomes blunt', p: ['A cutting edge works under high pressure and heat. After some minutes or hours it is worn and must be changed. If we cut slowly, the edge lasts long, but each part takes much time. If we cut fast, we change tools all the time. Somewhere in between lies the best speed, and we can calculate it.'] },
    { h: 'Two kinds of wear', p: ['Crater wear is a hollow in the rake face. The hot chip slides there, and atoms of the tool walk into it. Flank wear is below the edge, where the tool rubs on the finished surface. It decides the size and the surface of the part. So the life often ends at a fixed flank wear, for example 0.3 mm.'], pic: r`             chip slides here
                 v
   crater wear  __.____________
               /   '            |
              /       tool      |
        edge <                  |
              |                 |
   flank wear |   ______________|
   ___________|  /
   finished surface of the work` },
    { h: 'Taylor’s law', p: ['Measure the life T at several speeds V and draw both on logarithmic scales. The points lie on a straight line: log V = log C - n log T, or VTⁿ = C. V is in m/min and T in minutes. C is the speed for a life of one minute. n depends on the tool: about 0.1 for high speed steel, 0.25 for carbide, 0.5 for ceramics.', 'Example: a carbide tool lives 20 minutes at 120 m/min. C = 120 × 20^0.25 = 254. At 150 m/min T = (254/150)⁴ = 8.2 minutes. Only 25% more speed costs 59% of the life.', 'From two tests n follows: n = ln(V₂/V₁)/ln(T₁/T₂).'] },
    { h: 'The cheapest speed', p: ['The cost of a part has two portions that change with the speed. The machine time falls like 1/V. The cost of tool changes for each part grows with V. The sum has a minimum. Taking the derivative gives the life T = (1/n - 1)(T_c + C_t/C_m). T_c is the time for a change, C_t the cost of one edge, and C_m the cost of the machine per minute.', 'If only the number of parts per hour counts, leave out the price of the edge: T = (1/n - 1)T_c. This life is shorter, so the speed is higher.', 'The program uses n = 0.25, C = 254, T_c = 3 minutes, C_m = 10 and C_t = 60 rupees, and a part with V × time = 785 m. The best lives are 27 and 9 minutes, so 111 and 147 m/min.'], code: r`for V in (80, 111, 147, 180):
    T = (254 / V) ** 4
    cut = 785 / V                 # min per part
    time = cut + cut / T * 3
    cost = 10 * time + cut / T * 60
    print(V, round(time, 2), "min", round(cost, 1), "Rs")`, lang: 'py', out: '80 10.1 min 106.8 Rs\n111 7.85 min 93.9 Rs\n147 7.14 min 107.3 Rs\n180 7.66 min 142.6 Rs\n' },
    { h: 'How smooth is the surface?', p: ['The tool moves by f in each turn and leaves a fine thread on the surface. With a round tip of the radius R the height of this thread is about h = f²/(8R). Example: f = 0.2 mm and R = 0.8 mm give 0.04/6.4 = 0.00625 mm = 6.25 µm. So half the feed gives a four times smoother surface, and a larger tip radius helps too.', 'With a sharp tip h = f/(tan C_s + cot C_e), where C_s and C_e are the angles of the side edge and the end edge.'] },
    { h: 'What matters most', p: ['Taylor’s law can be extended: VTⁿf^a d^b = C. Since 1/n is large, the speed has the strongest influence on the life, then the feed, and the depth has the least. So for rough cutting first take a large depth, then a large feed, and only then choose the speed.', 'Tools with a thin hard layer, such as titanium nitride, last much longer.'] },
  ],
  words: [['tool life T', 'cutting time until the edge must be changed'], ['crater wear', 'a hollow in the face where the chip slides'], ['flank wear', 'wear below the edge, on the side of the work'], ['Taylor’s law', 'VTⁿ = C'], ['C', 'the speed for a life of one minute'], ['T_c', 'time to change the tool'], ['roughness h', 'height of the marks on the surface']],
  ask: [['n = 0.25. The speed is made 2 times larger. What happens to the life?', 'It falls to 1/16.'], ['V = 90 m/min, T = 16 minutes and n = 0.5. What is C?', '360.'], ['n = 0.2 and a change takes 2 minutes. Which life gives the most parts per hour?', '4 × 2 = 8 minutes.']],
},
};
