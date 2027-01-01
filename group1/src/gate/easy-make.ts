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
newprocesses: {
  parts: [
    { h: 'When a cutting tool does not help', p: ['A tool must be harder than the work. But how do you make a fine slot in hardened steel, a hole of 0.1 mm, or a curved channel inside a part? For such tasks metal is removed by sparks, by electric current, by grains or by light. And in 3D printing nothing is removed at all: the part is built up.'] },
    { h: 'Sparks: EDM', p: ['In electric discharge machining an electrode stands very close to the work in oil. A capacitor is charged, until the voltage breaks through the gap. The spark melts a tiny piece of metal, and the oil washes it away. Thousands of sparks per second copy the shape of the electrode. The work must conduct, but its hardness does not matter. The electrode wears too.', 'The energy of a spark is ½CV². Example: 20 µF and 80 V give 0.064 J. Larger sparks work faster but leave a rougher surface.', 'The capacitor is charged over a resistor: V = V_s(1 - e^(-t/RC)). If we wait long, each spark is strong, but there are few. The power is ½CV²/t. The program searches the best time in units of RC. So the spark should come at 72% of the supply voltage.'], code: r`from math import exp
best = (0, 0)
for i in range(1, 400):
    x = i / 100                 # t / RC
    power = (1 - exp(-x)) ** 2 / x
    best = max(best, (power, x))
x = best[1]
print("t =", x, "RC, V =", round(1 - exp(-x), 3), "Vs")`, lang: 'py', out: 't = 1.26 RC, V = 0.716 Vs\n' },
    { h: 'Dissolving: ECM', p: ['In electro-chemical machining the work is the positive pole in flowing salt water. Metal atoms leave it as ions. The tool is the negative pole and does not wear. There is no heat and no stress.', 'Faraday’s law gives the mass: each atom with the mass number A gives Z electrons, and one mole of electrons has the charge F = 96,500 C. So ṁ = IA/(ZF) in gram per second. Example: iron with A = 55.85 and Z = 2 at 500 A: 500 × 55.85/193,000 = 0.145 g/s. With 7.87 g/cm³ this is 18.4 mm³/s. On an area of 200 mm² the tool moves 0.092 mm/s, or 5.5 mm per minute.'], pic: r`      tool (-)
       |    |   feed
       |    |    v
       |____|
    ->  ~~~~  ->  salt water
     ____________
    |  work (+)  |
    |____________|` },
    { h: 'Grains, water and light', p: ['Ultrasonic machining: a tool vibrates about 20,000 times per second and hammers hard grains into the work. This is good for glass and ceramics, which are brittle and do not conduct.', 'Water jet: water under a pressure p leaves a fine hole with V = √(2p/ρ). At 300 MPa this is 775 m/s. With sand in it, it cuts even thick steel, without heat.', 'A laser melts very small holes in almost everything. An electron beam does this too, but it needs a vacuum.'] },
    { h: 'Building up: 3D printing', p: ['A computer divides the part into thin layers, and the machine makes one on top of the other. FDM lays down melted plastic wire. SLA hardens a liquid resin with light. SLS and SLM melt powder with a laser, and SLM makes solid metal parts.', 'The advantage is that complicated shapes cost nothing extra, and no mould is needed. But each part takes long. Example: 50 mm height with layers of 0.2 mm are 250 layers. With 40 s for each one it takes 2.8 hours.'] },
    { h: 'What to watch for', p: ['On a slanted wall the layers make small stairs. Thinner layers make them finer, but the time grows. A part that hangs over in the air needs a support, which is broken off later. And most prints are weaker between the layers than along them.', 'The shape is usually sent as an STL file. It describes the surface with many small triangles.'] },
  ],
  words: [['EDM', 'removes metal with electric sparks in oil'], ['ECM', 'dissolves metal with a current in salt water'], ['Faraday constant F', '96,500 C for one mole of electrons'], ['ultrasonic machining', 'hammers grains into brittle work'], ['FDM', '3D printing with melted plastic wire'], ['SLS, SLM', '3D printing with powder and a laser'], ['support', 'holds up parts of a print that hang in the air']],
  ask: [['Which process cuts a hole in glass: EDM or ultrasonic?', 'Ultrasonic, because glass does not conduct.'], ['A capacitor of 50 µF is charged to 60 V. What is the energy of a spark?', '½ × 50 × 10⁻⁶ × 3600 = 0.09 J.'], ['In ECM the current is doubled. What happens to the removed mass per second?', 'It doubles.']],
},
metrology: {
  parts: [
    { h: 'Nothing is exact', p: ['No machine makes a shaft of exactly 40 mm. And nobody needs this. What matters is that every shaft fits every hole, even if they come from two factories. So the drawing gives two limits, and every size between them is good. The difference between the limits is the tolerance. A smaller tolerance costs more.'] },
    { h: 'Three kinds of fit', p: ['Clearance fit: the hole is always larger, so the shaft turns freely. Interference fit: the shaft is always larger and must be pressed in. Transition fit: it can be either.', 'The extreme cases decide. Largest clearance = largest hole - smallest shaft. Smallest clearance = smallest hole - largest shaft. If the result is negative, it is an interference.', 'Example: hole 40.000 to 40.025, shaft 39.975 to 39.991. The clearance is between 0.009 and 0.050 mm.'], pic: r`   40.025 +------+
          | hole |
   40.000 +------+ - - - - - -  smallest hole
                     9 um
   39.991          +-------+    largest shaft
                   | shaft |
   39.975          +-------+` },
    { h: 'Letters and numbers', p: ['A fit is written like 40 H7/g6. The letter tells where the tolerance lies, large letters for holes and small ones for shafts. H means that the smallest hole is exactly the basic size. With H holes the shafts a to g give clearance, j to n transition, and p to z interference.', 'The number tells how wide it is. The unit is i = 0.45D^(1/3) + 0.001D in µm, with D in mm. Grade 7 is 16i, and grade 6 is 10i. Example: D = 25 mm gives i = 1.34 µm, so grade 7 is 21 µm wide.'] },
    { h: 'Testing many parts quickly', p: ['Nobody measures every hole. A gauge with two ends is enough. The go end has the size of the smallest hole and must enter. The no-go end has the size of the largest hole and must not enter. In general go checks the limit with the most metal, and no-go the one with the least metal. For a shaft go is the largest size.'] },
    { h: 'Adding up sizes', p: ['If several parts stand in a row, their tolerances add up in the worst case. Example: a housing of 60 ± 0.1 mm holds two rings of 29.8 ± 0.05 mm. The gap is 60 - 59.6 = 0.4 mm, and its tolerance is 0.1 + 0.05 + 0.05 = ± 0.2 mm. The program tests all combinations.'], code: r`from itertools import product
gaps = [60 + a * 0.1 - 2 * 29.8 - (b + c) * 0.05
        for a, b, c in product((-1, 1), repeat=3)]
print(round(min(gaps), 2), round(max(gaps), 2))`, lang: 'py', out: '0.2 0.6\n' },
    { h: 'Angles', p: ['A sine bar is a straight bar on two equal rollers with the distance L, for example 100 mm. Put gauge blocks of the height h under one of them. Then sin θ = h/L. For 25° h = 42.26 mm is needed.', 'The error of the angle is dθ = dh/(L cos θ). Near 90° the cosine is small and the error large. So a sine bar is used only up to about 45°.'] },
    { h: 'Measuring with light', p: ['Put a perfectly flat glass plate on a surface. Between them remains a very thin wedge of air. Light is reflected at both of its sides, and the two waves cancel where the gap has certain sizes. From one dark band to the next the gap grows by λ/2. With light of 0.6 µm each band means 0.3 µm. Straight, even bands show a flat surface.', 'The roughness R_a is the mean distance of the surface from its middle line.'] },
  ],
  words: [['tolerance', 'largest minus smallest allowed size'], ['clearance', 'hole larger than shaft'], ['interference', 'shaft larger than hole'], ['hole basis H', 'the smallest hole is the basic size'], ['go, no-go', 'the two ends of a gauge'], ['sine bar', 'sets an angle with sin θ = h/L'], ['R_a', 'mean roughness of a surface']],
  ask: [['Hole 20.00 to 20.02, shaft 19.97 to 19.99 mm. What is the largest clearance?', '0.05 mm.'], ['Which size has the go gauge for a hole of 30.00 to 30.03 mm?', '30.00 mm.'], ['A sine bar of 200 mm stands on 50 mm. What is sin θ?', '0.25, so 14.5°.']],
},
cncplc: {
  parts: [
    { h: 'Machines that read', p: ['In the past a worker turned the wheels of a lathe by hand. Today the machine reads a program. CAD is the program in which the part is drawn. CAM finds the way of the tool. CNC, computer numerical control, moves the axes of the machine along this way. A second kind of computer, the PLC, switches motors, valves and lamps in the whole factory.'] },
    { h: 'From a pulse to a movement', p: ['A table is moved by a screw. In one turn it moves by the lead p. A stepper motor turns by one small step for each pulse, often 200 steps in a turn. So the smallest movement is p/n, the basic length unit BLU. With p = 5 mm and n = 200 this is 0.025 mm. A gear with the ratio 2 between motor and screw halves it.', 'The speed follows from the number of pulses per second. 800 per second × 0.025 mm = 20 mm/s.', 'A stepper motor does not notice if it loses a step. This is an open loop. Large machines use a servo motor and an encoder that measures the real position. This is a closed loop.'] },
    { h: 'A G-code program', p: ['G means how to move, M switches something. G21: sizes in mm. G90: the numbers are places. G91: the numbers are ways from the last point. G00: move fast without cutting. G01: cut along a straight line. G02 and G03: cut an arc, clockwise and counterclockwise. F is the feed in mm per minute. For an arc I and J give the way from the start to the centre.', 'The program below cuts two sides and a quarter circle with the radius 10. The way is 30 + 20 + 15.7 = 65.7 mm. At 200 mm/min it takes 19.7 s.'], code: r`G21 G90
G00 X0 Y0
M03 S1000            (spindle on)
G01 X30 Y0 F200      (to the right)
G01 X30 Y20          (up)
G03 X20 Y30 I-10 J0  (arc, centre 20,20)
M05                  (spindle off)
M30                  (end)`, lang: 'text', pic: r`   Y
   30 |            20,30
      |              o<--.
   20 |              +     o 30,20
      |            20,20   ^
      |                    |
    0 o------------------->o 30,0
      +-----------------------> X` },
    { h: 'Places or ways?', p: ['The tool is at X = 10, and the program says G01 X30. With G90 it goes to 30. With G91 it goes 30 further, to 40. In absolute programs one wrong number spoils only one point. In incremental programs it moves all later points too.'] },
    { h: 'The PLC', p: ['A programmable logic controller does the same thing again and again, many times in a second: read all inputs, work out the logic, set all outputs. Its program is often drawn as a ladder. Contacts in a row mean AND, contacts side by side mean OR, and a closed contact means NOT.', 'Example: a motor shall start with a button and run on after the button is released, until stop is pressed. Motor = (start OR motor) AND NOT stop. The output holds itself.'], code: r`motor = 0
for start, stop in [(0,0), (1,0), (0,0), (0,1), (0,0)]:
    motor = int((start or motor) and not stop)
    print(start, stop, "->", motor)`, lang: 'py', out: '0 0 -> 0\n1 0 -> 1\n0 0 -> 1\n0 1 -> 0\n0 0 -> 0\n' },
    { h: 'The whole factory', p: ['A robot arm with 6 joints can bring its hand to any place at any angle within its reach. If several CNC machines, robots and carriers are led by one computer, this is a flexible manufacturing system. Group technology puts similar parts into families, so that one cell of machines can make a whole family.'] },
  ],
  words: [['CAD, CAM, CNC', 'drawing, planning the way, moving the machine'], ['BLU', 'the smallest movement, lead divided by steps'], ['open loop', 'nobody checks the real position'], ['closed loop', 'an encoder measures and the error is corrected'], ['G90, G91', 'numbers are places, or ways'], ['PLC', 'a computer that switches machines'], ['ladder diagram', 'a drawing of logic with contacts']],
  ask: [['The lead is 6 mm, and the motor has 400 steps. What is the BLU?', '0.015 mm.'], ['The tool is at Y = 5. After G91 G01 Y-8, where is it?', 'At Y = -3.'], ['How are two contacts drawn if either of them is enough?', 'Side by side.']],
},
forecasting: {
  parts: [
    { h: 'Deciding today for tomorrow', p: ['A factory must buy material and plan its workers before it knows what will be sold. So it needs an estimate of the demand, a forecast. Then it must decide who does what, and in which order. This lesson takes the three steps one after the other.'] },
    { h: 'Two ways to forecast', p: ['The moving average takes the mean of the last n values. With a large n it is calm, but it reacts slowly.', 'Exponential smoothing looks at the last error. If the demand D was higher than the forecast F, raise the next forecast by a part α of the difference: F_new = F + α(D - F) = αD + (1 - α)F. α lies between 0 and 1. All old values are contained in F, and their weight falls by the factor 1 - α in each step. This is where the word exponential comes from.'], code: r`demand = [100, 110, 105, 120]
F = 100
for D in demand:
    F = F + 0.3 * (D - F)
    print(D, "-> next", round(F, 2))
print("average of 3:", round(sum(demand[-3:]) / 3, 2))`, lang: 'py', out: '100 -> next 100.0\n110 -> next 103.0\n105 -> next 103.6\n120 -> next 108.52\naverage of 3: 111.67\n' },
    { h: 'How good is the forecast?', p: ['The mean of the errors D - F shows whether we are always too high or too low. This is the bias. But positive and negative errors cancel. So MAD takes the mean of the sizes |D - F|, and MSE the mean of the squares, which counts large errors more.'] },
    { h: 'Balancing a line', p: ['A line shall make 80 parts in a day of 480 minutes. So every 6 minutes a part must leave it. This is the cycle time. No station may need longer. If all tasks together take 24 minutes, at least 24/6 = 4 stations are necessary, always rounded up.', 'The tasks must be done in a certain order and cannot be divided, so often more stations are needed. With 5 stations the line pays for 30 minutes and uses 24. Its efficiency is 80%.'] },
    { h: 'Which job first?', p: ['Several jobs wait at one machine. The flow time of a job is the time until it is finished. The first job counts for all who wait behind it. So begin with the shortest one: this gives the smallest mean flow time. The rule is called SPT, shortest processing time. Proof: exchange two neighbours, the long one before the short one. Then only these two change, and the mean becomes smaller.', 'If delays matter, order the jobs by their due date (EDD). This makes the largest delay as small as possible.'] },
    { h: 'Two machines', p: ['Each job goes first through machine 1 and then through machine 2. Johnson’s rule finds the order that is finished first. Take the smallest of all times. If it belongs to machine 1, put the job as early as possible. If it belongs to machine 2, as late as possible. Cross it out and repeat.', 'Example, with times for machine 1 and 2: A 4, 5. B 2, 7. C 6, 3. D 5, 4. The smallest is 2, so B is first. Then 3, so C is last. Then 4 for A on machine 1, so A comes next. The order is B, A, D, C. In the picture machine 2 has no gap after it has started, and all is done after 21 hours.'], pic: r`   M1 BBAAAADDDDDCCCCCC
   M2   BBBBBBBAAAAADDDDCCC
      0 2      9    14  18 21` },
    { h: 'How many must be sold?', p: ['A new product has a fixed cost, paid in any case, and a variable cost for each piece. Each piece brings price - variable cost. So the break-even point is fixed cost/(price - variable cost). Example: 90,000/(80 - 50) = 3000 pieces.', 'From the plan for the product MRP works out what to order: needed amount - stock - already ordered, early enough for the delivery time.'] },
  ],
  words: [['forecast', 'an estimate of the future demand'], ['smoothing constant α', 'the part of the last error that is corrected'], ['MAD', 'mean size of the errors'], ['cycle time', 'time between two finished parts'], ['flow time', 'waiting and work of a job together'], ['SPT, EDD', 'shortest job first, earliest due date first'], ['break-even', 'the number at which costs are just covered']],
  ask: [['F = 200, D = 180 and α = 0.4. What is the next forecast?', '192.'], ['All tasks take 31 minutes, and the cycle time is 8 minutes. How many stations are needed at least?', '4.'], ['Jobs take 5, 1 and 3 hours. What is the smallest mean flow time?', '(1 + 4 + 9)/3 = 4.67 hours.']],
},
inventory: {
  parts: [
    { h: 'Too much or too little', p: ['A shop that orders rarely needs a large store, and much money lies in it. A shop that orders every day pays for many deliveries. Somewhere in between lies the cheapest way. This lesson calculates it, and also when to order.'] },
    { h: 'The two costs', p: ['Let D be the demand per year, Q the number of pieces in an order, C₀ the cost of one order, and C_h the cost of keeping one piece for a year.', 'There are D/Q orders per year, which cost C₀D/Q. The stock falls evenly from Q to 0 and then jumps up again. So its mean is Q/2, and it costs C_hQ/2. The price of the goods is paid in any case and does not depend on Q.'], pic: r`   stock
   Q |\      |\      |\
     | \     | \     | \
     |  \    |  \    |  \
     | - \ - | - \ - | - \ -  mean Q/2
     |    \  |    \  |    \
     |     \ |     \ |     \
     +------+-------+-------+--> time` },
    { h: 'The best order size', p: ['The sum is smallest where its derivative is zero: -C₀D/Q² + C_h/2 = 0. So Q* = √(2DC₀/C_h). This is the economic order quantity, EOQ. At this point both costs are equal, and the sum is √(2DC₀C_h).', 'Example: D = 1800, C₀ = 100, C_h = 4. Q* = √90,000 = 300, so 6 orders per year, and the cost is 1200.', 'The program shows that the minimum is flat. Half or double the best size costs only 25% more. In general K/K* = ½(Q/Q* + Q*/Q). So it does not matter if C₀ is known only roughly.'], code: r`def cost(Q):
    return 100 * 1800 / Q + 4 * Q / 2
for Q in (150, 250, 300, 360, 600):
    print(Q, cost(Q))`, lang: 'py', out: '150 1500.0\n250 1220.0\n300 1200.0\n360 1220.0\n600 1500.0\n' },
    { h: 'Changes of the model', p: ['If a factory makes the pieces itself with the rate p, while the rate d is used, the store fills only with p - d. So the highest stock is Q(1 - d/p), and keeping costs less. Then Q* becomes larger by the factor √(p/(p - d)).', 'If customers can wait, a shortage may be planned. It costs C_b for each missing piece and year. Then Q* grows by √((C_h + C_b)/C_b).', 'If there is a discount for large orders, compare the full cost with the price of the goods: for the EOQ and for the sizes at which the price changes.'] },
    { h: 'When to order?', p: ['The delivery takes the lead time L. So order when the stock is just enough for this time: reorder point = demand per day × L. Example: 6 pieces per day and 5 days give 30.', 'But the demand changes. So a safety stock is added. If the demand of one day has the standard deviation σ, then for L independent days it is σ√L. The safety stock is zσ√L. With z = 1.65 the stock lasts in 95% of the cases. Example: σ = 4 and L = 9 days give 1.65 × 4 × 3 = 20 pieces.'] },
    { h: 'Goods for one day', p: ['A newspaper is worth little tomorrow. Too few cost the lost gain C_u for each, and too many cost the loss C_o. Order more as long as the next piece is likely to bring gain. The best Q is where P(demand ≤ Q) = C_u/(C_u + C_o). Example: bought for 6, sold for 10, returned for 4. C_u = 4, C_o = 2, so Q should be enough in two thirds of the days.'] },
    { h: 'Not everything is equally important', p: ['In most stores 10 to 20% of the things make 70 to 80% of the money. These are class A, and they are watched closely. Class C are the many cheap things. For them a simple rule is enough. This is the ABC analysis.'] },
  ],
  words: [['EOQ', 'the cheapest order size, √(2DC₀/C_h)'], ['order cost C₀', 'paid for each order, whatever its size'], ['holding cost C_h', 'cost of keeping one piece for a year'], ['lead time', 'time between order and delivery'], ['reorder point', 'the stock at which a new order is sent'], ['safety stock', 'extra pieces for bad luck'], ['ABC analysis', 'sorts goods by their yearly value']],
  ask: [['D = 500, C₀ = 40 and C_h = 4. What is the EOQ?', '√10,000 = 100.'], ['The demand becomes 9 times as large. What happens to the EOQ?', 'It becomes 3 times as large.'], ['15 pieces per day, 4 days of delivery, 25 pieces for safety. What is the reorder point?', '85.']],
},
leanquality: {
  parts: [
    { h: 'Good parts, no waste', p: ['A factory wants to sell what it makes, and every mistake costs money. Lean production asks which steps the customer would pay for, and removes the rest. Quality control asks how large the chance of a mistake is. Reliability asks how long a product will work.'] },
    { h: 'Lean', p: ['Seven kinds of waste are named: making too much, waiting, transport, wrong ways of working, stock, needless movement, and faults. The worst is making too much, because it hides all others.', 'Just in time means that a part is made only when the next station needs it. The signal is a card, the kanban. So the work is pulled by the need and not pushed by a plan.'] },
    { h: 'Does the process fit the tolerance?', p: ['The sizes of parts are scattered, usually like a normal distribution with the standard deviation σ. Nearly all lie within ±3σ. The capability compares the width of the tolerance with this: C_p = (upper - lower limit)/(6σ).', 'But the mean may not stand in the middle. C_pk = the distance from the mean to the nearer limit, divided by 3σ. Example: limits 50 ± 0.09 mm, σ = 0.02. C_p = 0.18/0.12 = 1.5. If the mean is 50.03, C_pk = 0.06/0.06 = 1.0. Then about 0.13% are too large.', 'Six Sigma asks for limits that are 6σ away, so C_p = 2. Even if the mean moves by 1.5σ, only 3.4 of a million parts are bad.'] },
    { h: 'The control chart', p: ['Take samples of n parts all the time and draw their means. The mean of n parts is scattered only with σ/√n. So nearly all points lie within mean ± 3σ/√n. A point outside is a sign that something has changed, for example a worn tool. Example: σ = 0.02 and n = 4 give ± 0.03 mm.', 'These control limits come from the process. The tolerance comes from the drawing. Do not mix them up.'] },
    { h: 'Systems of several parts', p: ['Let R be the probability that a part works for the time in question. In a row every part is needed: R = R₁R₂. A long chain becomes weak quickly. Side by side one part is enough. The system fails only if all fail: R = 1 - (1 - R₁)(1 - R₂). Both formulas need independent failures.', 'For a mixed system solve the blocks side by side first. The program does the system in the picture, and then compares 10 and 100 good parts in a row.'], pic: r`              +--[0.8]--+
   --[0.9]----|         |------
              +--[0.8]--+

   block: 1 - 0.2 x 0.2 = 0.96`, code: r`def row(*r):
    p = 1
    for x in r: p *= x
    return p
def side(*r):
    return 1 - row(*[1 - x for x in r])
print(round(row(0.9, side(0.8, 0.8)), 3))
print(round(0.99**10, 3), round(0.99**100, 3))`, lang: 'py', out: '0.864\n0.904 0.366\n' },
    { h: 'Life and repair', p: ['If a part fails only by chance, its failure rate λ per hour is constant. Then R(t) = e^(-λt), and the mean time to failure is 1/λ. Example: λ = 0.001 per hour. After 1000 hours, the mean life, only e⁻¹ = 37% still work.', 'In reality λ is high at the beginning because of hidden faults, then low and constant, and high again when things wear out. The curve looks like a bath tub.', 'If a machine can be repaired, its availability is MTBF/(MTBF + MTTR), the mean time between failures and the mean time to repair. Example: 192/(192 + 8) = 96%.'] },
  ],
  words: [['kanban', 'a card that asks the station before for new parts'], ['C_p', 'width of the tolerance divided by 6σ'], ['C_pk', 'the same for the nearer limit, if the mean is off'], ['control limits', 'mean ± 3σ/√n'], ['reliability R', 'the probability to work for a given time'], ['failure rate λ', 'failures per hour'], ['availability', 'the part of the time in which a machine works']],
  ask: [['Three parts with 0.9 each stand side by side. What is R?', '1 - 0.001 = 0.999.'], ['The tolerance is 0.3 mm wide and σ = 0.05 mm. What is C_p?', '1.'], ['λ = 0.0005 per hour. What is the mean life?', '2000 hours.']],
},
linearprog: {
  parts: [
    { h: 'The best use of what you have', p: ['A workshop makes tables and chairs. Both need wood and hours, and both bring money. How many of each should it make? If all relations are linear, this is a linear program. Airlines, refineries and shops solve such problems with thousands of unknowns.'] },
    { h: 'Writing it down', p: ['Let x and y be the numbers of two products. Product 1 needs 1 hour of carpenter work and 3 hours of painting. Product 2 needs 2 and 2 hours. There are 16 and 24 hours. The gain is 3 and 4.', 'So: make z = 3x + 4y as large as possible, with x + 2y ≤ 16, 3x + 2y ≤ 24, x ≥ 0 and y ≥ 0. z is the objective, and the others are the constraints.'] },
    { h: 'The best point is a corner', p: ['Each constraint allows one side of a straight line. Together they leave a polygon, the feasible region. All points with the same z lie on a line 3x + 4y = z. Push this line outwards, parallel to itself, as long as it touches the region. The last contact is a corner, or a whole edge, and an edge has corners too.', 'So it is enough to test the corners. Here they are (0, 0), (8, 0), (0, 8), and the crossing point of both lines: subtract the equations, 2x = 8, so x = 4 and y = 6. z = 0, 24, 32 and 36. The best is 4 and 6 pieces.'], pic: r`   y
   8 o.
     |  ' .
   6 |     'o  (4,6)  z = 36
     |       \
     | allowed\
     |         \
     |          \
   0 o-----------o---> x
     0           8` },
    { h: 'The simplex method', p: ['With many unknowns nobody can draw. First turn each ≤ into an equation with a slack variable: x + 2y + s₁ = 16. s₁ ≥ 0 is what is left over. With n variables and m equations, n - m variables are 0 at a corner. So there are at most C(n, m) corners.', 'The simplex method does not test them all. It starts at one corner. It lets a variable enter that makes z larger, and follows the edge until another variable becomes 0. This one leaves. So it goes from corner to better corner, until no change helps.', 'The program tests all corners of the example with the four variables x, y, s₁, s₂.'], code: r`lines = [(1, 2, 16), (3, 2, 24), (1, 0, 0), (0, 1, 0)]
found = set()
for i in range(4):
    for a, b, c in lines[:i]:
        d, e, f = lines[i]
        det = a * e - b * d
        if det == 0: continue
        x, y = (c*e - b*f) / det, (a*f - c*d) / det
        ok = x >= 0 and y >= 0
        if ok and x + 2*y <= 16 and 3*x + 2*y <= 24:
            found.add((3*x + 4*y, x + 0, y + 0))
print(max(found), "of", len(found), "corners")`, lang: 'py', out: '(36.0, 4.0, 6.0) of 4 corners\n' },
    { h: 'Special cases', p: ['If the line of z is parallel to a border that is reached at the best point, a whole edge is best: many solutions. If the region is open in the direction of growth, z has no limit. If the constraints contradict each other, there is no solution. If three borders meet in one corner, a basic variable is 0. This is called degenerate.'] },
    { h: 'What is one more hour worth?', p: ['Give the carpenter 17 hours instead of 16. The corner moves to x = 3.5, y = 6.75, and z = 37.5. So one more hour is worth 1.5. This is the shadow price. For painting it is 0.5. If a constraint is not used up, its shadow price is 0.', 'These prices are the solution of a second problem, the dual: make 16a + 24b as small as possible with a + 3b ≥ 3 and 2a + 2b ≥ 4. Its solution is a = 1.5 and b = 0.5, with 24 + 12 = 36. Both problems always have the same best value.'] },
  ],
  words: [['objective', 'the quantity that shall become largest or smallest'], ['constraint', 'a limit, written as an inequality'], ['feasible region', 'all points that fulfil every constraint'], ['slack variable', 'what is left over of a limit'], ['simplex method', 'walks from corner to better corner'], ['shadow price', 'gain from one more unit of a limit'], ['dual', 'the partner problem with the same best value']],
  ask: [['Make x + y largest with x ≤ 3 and x + 2y ≤ 7, x, y ≥ 0. What is the result?', 'Corner (3, 2), so 5.'], ['A limit has 5 units left at the best point. What is its shadow price?', '0.'], ['A problem has 6 variables and 4 equations. How many basic solutions are there at most?', 'C(6, 4) = 15.']],
},
shipping: {
  parts: [
    { h: 'From factories to shops', p: ['Two factories have goods, and three shops need them. Each way has its own price per piece. How much goes along which way, so that the whole cost is smallest? This is the transport problem. It is a linear program, but its form is so regular that a table is enough to solve it.'] },
    { h: 'The table', p: ['A row stands for a factory, a column for a shop. The sums of the rows and of the columns are given. If more is offered than needed, add a dummy shop with the cost 0, so that both sums are equal.', 'With m rows and n columns there are m + n conditions, but one follows from the others, because the whole sum is the same. So a corner of the problem has m + n - 1 used cells.'], pic: r`   cost     shop 1  shop 2  shop 3  | has
   fact. 1     4       6       8    | 30
   fact. 2     5       3       7    | 40
   ---------------------------------+----
   needs      20      25      25    | 70` },
    { h: 'A first plan', p: ['North-west corner: begin at the top left, and put in as much as possible. Then go right or down. Here 20 and 10 in the first row, 15 and 25 in the second. The cost is 20 × 4 + 10 × 6 + 15 × 3 + 25 × 7 = 360. This method does not look at the costs, so it is only a start.', 'Least cost: always fill the cheapest free cell. Vogel: for each row and column take the difference of its two smallest costs. It says what it costs to miss the best one. Serve the largest difference first. This is usually close to the best plan.'] },
    { h: 'Testing and improving', p: ['Give each row a number u and each column a number v, so that u + v = c in every used cell. Begin with u₁ = 0: v₁ = 4, v₂ = 6, u₂ = -3, v₃ = 10. Now work out c - u - v for each empty cell. It is the change of the cost if one piece goes there.', 'Factory 1, shop 3: 8 - 0 - 10 = -2. So each piece there saves 2. To keep the sums, go round a loop: +1 there, -1 in (1,2), +1 in (2,2), -1 in (2,3). At most 10 pieces can move, until (1,2) is empty. The cost becomes 360 - 20 = 340. A new test gives no negative value, so this plan is the best. The program checks it by trying all plans.'], code: r`best = None
for a in range(21):              # fact. 1 to shop 1
    for b in range(26):          # fact. 1 to shop 2
        c = 30 - a - b           # fact. 1 to shop 3
        if 0 <= c <= 25:
            cost = (4*a + 6*b + 8*c + 5*(20 - a)
                    + 3*(25 - b) + 7*(25 - c))
            if best is None or cost < best[0]:
                best = (cost, a, b, c)
print(best)`, lang: 'py', out: '(340, 20, 0, 10)\n' },
    { h: 'One person, one job', p: ['In the assignment problem each worker gets exactly one job. For n workers there are n! ways, for 10 already 3.6 million. The Hungarian method is much faster. Its idea: if a number is subtracted from a whole row, every plan becomes cheaper by this number, so the best plan stays the best.', 'Example with the rows 8 4 7, 5 2 3 and 9 4 8. Subtract the smallest of each row: 4 0 3, 3 0 1, 5 0 4. Then of each column: 1 0 2, 0 0 0, 2 0 3.', 'Cover all zeros with as few lines as possible. Here two lines are enough, the second row and the second column. But three are needed for a full plan. So take the smallest uncovered number, 1. Subtract it from all uncovered numbers, and add it where the lines cross: 0 0 1, 0 1 0, 1 0 2.', 'Now choose one zero in each row and column: worker 3 job 2, worker 1 job 1, worker 2 job 3. The cost is 8 + 3 + 4 = 15.'] },
    { h: 'Tricks', p: ['If the numbers are gains and the largest sum is wanted, subtract each of them from the largest one, and then look for the smallest sum. If a worker cannot do a job, write a very large cost there. If there are fewer jobs than workers, add a dummy job with the cost 0.'] },
  ],
  words: [['dummy', 'an extra row or column that makes the sums equal'], ['north-west corner', 'a simple first plan that ignores the costs'], ['Vogel', 'a first plan that looks at the cost of missing the best cell'], ['degenerate', 'fewer than m + n - 1 used cells'], ['loop', 'the cells in which pieces are moved'], ['assignment', 'each worker gets one job'], ['Hungarian method', 'makes zeros and covers them with lines']],
  ask: [['How many cells does a plan for 5 factories and 6 shops use?', '10.'], ['An empty cell has c = 9, u = 2 and v = 5. Does it help to use it?', 'No, 9 - 7 = 2 makes the plan dearer.'], ['Costs: A 2, 6 and B 3, 9 for the jobs 1 and 2. What is the best sum?', 'A job 2 and B job 1: 9, instead of 11.']],
},
queueing: {
  parts: [
    { h: 'Why are there queues at all?', p: ['A counter can serve 12 people per hour, and only 9 come. So why must people wait? Because they do not come evenly. Sometimes three come at once, and sometimes nobody. Lost minutes cannot be saved for later. This lesson calculates how long the queue becomes.'] },
    { h: 'The simplest model', p: ['λ is the arrival rate, the mean number of people who come per hour. μ is the service rate, the number that one counter can serve per hour if it always has work. If the mean service takes 5 minutes, μ = 12 per hour.', 'The ratio ρ = λ/μ is the part of the time in which the counter is busy. It must be below 1, otherwise the queue grows without end.', 'In the model M/M/1 arrivals and service times are random, without memory, and there is one counter.'] },
    { h: 'How many people are there?', p: ['Let P_n be the probability that n people are in the system. In the steady state changes from n to n + 1 are as frequent as changes back: λP_n = μP_{n+1}. So P_{n+1} = ρP_n, and P_n = ρⁿP₀. All probabilities add up to 1. The sum of the geometric series gives P₀ = 1 - ρ.', 'The mean number is L = ΣnP_n = ρ/(1 - ρ). In the example ρ = 0.75, so L = 3. The counter is free in 25% of the time.'], pic: r`      lambda     lambda     lambda
    +------->  +------->  +------->
   (0)        (1)        (2)        (3) ...
    <-------+  <-------+  <-------+
        mu         mu         mu` },
    { h: 'Little’s law', p: ['L = λW, where W is the mean time that a person stays. Reason: when a person leaves, those who came during his stay are behind him, on average λW. This law holds for every queue in a steady state, also for water in a tank or cars on a road.', 'So W = L/λ = 1/(μ - λ). In the example W = 1/3 hour = 20 minutes. 5 minutes of them are service, so the waiting time is W_q = 15 minutes. In the queue alone stand L_q = λW_q = 9 × 0.25 = 2.25 people. Note that L_q = L - ρ, and not L - 1.'] },
    { h: 'The price of being busy', p: ['The program lists L for several ρ. A counter that is busy 95% of the time has 19 people in front of it. So a system that reacts quickly must have free time. This holds for hospitals, computers and roads.'], code: r`for rho in (0.5, 0.75, 0.9, 0.95):
    print(rho, round(rho / (1 - rho), 2))`, lang: 'py', out: '0.5 1.0\n0.75 3.0\n0.9 9.0\n0.95 19.0\n' },
    { h: 'Other questions', p: ['The probability that n or more are in the system is ρⁿ. For ρ = 0.75 and n = 4 it is 32%.', 'If each service takes exactly the same time, M/D/1, one source of chance is gone, and L_q is only half as long. In general L_q = (λ²σ² + ρ²)/(2(1 - ρ)), where σ is the standard deviation of the service time.', 'If a faster counter costs more, add both costs: the wage for μ and the waiting L. The best μ is where the sum is smallest.'] },
  ],
  words: [['arrival rate λ', 'people who come per hour'], ['service rate μ', 'people one counter can serve per hour'], ['ρ', 'λ/μ, the part of the time in which the counter is busy'], ['steady state', 'the probabilities do not change any more'], ['L, L_q', 'mean number in the system, and in the queue'], ['W, W_q', 'mean time in the system, and in the queue'], ['Little’s law', 'L = λW']],
  ask: [['λ = 6 and μ = 8 per hour. How long does a person stay?', '1/2 hour.'], ['20 people come per hour, and each stays 15 minutes. How many are inside on average?', '5.'], ['ρ = 0.6. What is the probability that the counter is free?', '0.4.']],
},
pertcpm: {
  parts: [
    { h: 'When will the house be ready?', p: ['Building a house has many jobs. The roof must wait for the walls, but windows and electricity can be done at the same time. So the time of the project is not the sum of all jobs. The critical path method, CPM, finds it, and it shows which jobs must not be late.'] },
    { h: 'The network', p: ['Write down for each job its time and the jobs before it. Example in days: A 3. B 4 and C 6 after A. D 5 after B. E 2 after C. F 3 after D and E.', 'Each way from the start to the end is a path. All jobs on it must be done one after the other. So the project takes as long as its longest path: A-B-D-F = 15, A-C-E-F = 14. It needs 15 days. The longest path is the critical path.'], pic: r`             +--> B 4 --> D 5 --+
   start --> A 3                +--> F 3 --> end
             +--> C 6 --> E 2 --+

   A-B-D-F = 15  critical
   A-C-E-F = 14` },
    { h: 'Forward and backward', p: ['Large networks have too many paths to list. So go through the network once forward. The earliest start of a job is the largest of the earliest ends before it, because it must wait for all.', 'Then go backward from the end. The latest end of a job is the smallest of the latest starts after it, otherwise somebody would be late. The difference latest start - earliest start is the total float: so much may the job be late without moving the end. On the critical path it is 0.'], code: r`jobs = {"A": (3, ""), "B": (4, "A"), "C": (6, "A"),
        "D": (5, "B"), "E": (2, "C"), "F": (3, "DE")}
start = {}
for j, (t, before) in jobs.items():
    start[j] = max([start[b] + jobs[b][0]
                    for b in before], default=0)
end = max(start[j] + jobs[j][0] for j in jobs)
late = {}
for j in reversed(jobs):
    after = [late[k] for k in jobs if j in jobs[k][1]]
    late[j] = min(after, default=end) - jobs[j][0]
print(end, {j: late[j] - start[j] for j in jobs})`, lang: 'py', out: "15 {'A': 0, 'B': 0, 'C': 1, 'D': 0, 'E': 1, 'F': 0}\n" },
    { h: 'Times that nobody knows exactly', p: ['For a new kind of work PERT asks for three times: a if all goes well, m as usual, b if much goes wrong. The mean is t = (a + 4m + b)/6, and the standard deviation (b - a)/6.', 'Example: a = 2, m = 5, b = 14 days. t = 36/6 = 6, and σ = 2. The mean is larger than m, because bad luck costs more than good luck saves.'] },
    { h: 'Will we be ready in time?', p: ['Add the means along the critical path. For independent jobs the variances σ² also add up, but not the standard deviations. With several jobs the sum is nearly normally distributed.', 'Example: the mean is 15 days, and the variances add up to 4, so σ = 2. What is the chance to be ready within 17 days? z = (17 - 15)/2 = 1, and the table gives 84%. For 19 days z = 2 and 97.7%.'] },
    { h: 'Saving days', p: ['With more workers a job can be shortened, but this costs money. The cost slope = (crash cost - normal cost)/(normal time - crash time) is the price of one day. Shorten only critical jobs, the cheapest first.', 'After each step look at the paths again. In the example D may be shortened by one day. Then both paths have 14 days and both are critical. A second day in D alone would not help. Now A or F must become shorter, or one job on each path.', 'Each day less also saves fixed costs such as rent. The best time is where the sum of both is smallest.'] },
  ],
  words: [['critical path', 'the longest path, it gives the project time'], ['earliest start', 'the largest of the earliest ends before'], ['total float', 'how much a job may be late without moving the end'], ['PERT', 'planning with three guessed times'], ['crashing', 'shortening a job for more money'], ['cost slope', 'the price of one day less'], ['dummy job', 'takes no time and only shows the order']],
  ask: [['Three paths take 20, 17 and 22 days. How long does the project take?', '22 days.'], ['a = 4, m = 7 and b = 16. What are the mean and the variance?', '8 and 4.'], ['A job costs 800 for 8 days or 1100 for 6 days. What is the cost slope?', '150 per day.']],
},
};
