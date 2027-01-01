import type { Easy } from './easy';
const r = String.raw;
export const EASY_THERMO: Record<string, Easy> = {
firstlaw: {
  parts: [
    { h: 'The account book of energy', p: ['An engine gets heat and gives work. Thermodynamics asks how much work is possible. It does not look at single molecules. It draws a border round a part of the world, the system, and counts what crosses this border.', 'In a closed system no mass crosses it, for example gas in a cylinder with a piston. In an open system mass flows through, as in a turbine. What crosses is either heat, because of a difference of temperature, or work, because something is moved.'] },
    { h: 'The first law', p: ['The internal energy U is the energy of the molecules in the system. Energy cannot appear or vanish, so Q = ΔU + W. Q is the heat that goes in, and W is the work that the system does. Example: a gas takes 50 kJ of heat and does 15 kJ of work. Its U grows by 35 kJ.', 'U depends only on the present state. Heat and work do not: they belong to the way. After a full cycle the system is as before, so ΔU = 0, and the whole work equals the whole heat.'] },
    { h: 'The work of a gas', p: ['A piston with the area A feels the force pA. If it moves by dx, the work is pA dx = p dV. So W = ∫p dV, the area under the curve in the p-V picture.', 'Fixed pressure: p(V₂ - V₁). Fixed volume: 0. For a gas at a fixed temperature p = p₁V₁/V, so W = p₁V₁ ln(V₂/V₁). The program adds up small steps for 200 kPa and 0.1 m³ that grow to 0.3 m³.'], code: r`from math import log
n, W = 100000, 0
dV = 0.2 / n
for i in range(n):
    V = 0.1 + (i + 0.5) * dV
    W += 200 * 0.1 / V * dV     # kJ
print(round(W, 3), round(20 * log(3), 3))`, lang: 'py', out: '21.972 21.972\n' },
    { h: 'Enthalpy and the two specific heats', p: ['Heat a gas at a fixed pressure. It expands and does work, so Q = ΔU + pΔV = Δ(U + pV). This sum is so useful that it has its own name: enthalpy, H = U + pV.', 'For an ideal gas u and h depend only on T: du = c_v dT at any change, and dh = c_p dT. With pv = RT we get c_p - c_v = R. More heat is needed at a fixed pressure, because a part of it leaves as work. For air c_v = 0.718 and c_p = 1.005 kJ/(kg K).'] },
    { h: 'Without heat', p: ['If a gas is pressed quickly or is well insulated, no heat crosses the border. This is called adiabatic. Then c_v dT = -p dv. With the gas law and without losses this gives pV^γ = constant and TV^(γ-1) = constant, where γ = c_p/c_v = 1.4 for air.', 'Example: air of 300 K is pressed to a tenth of its volume. T = 300 × 10^0.4 = 754 K. So a diesel engine needs no spark.'], pic: r`   p |  .
     |  ..
     |   ..
     |    : .
     |     :  ' .   fixed T
     |      ' .    ' - . _
     | no heat   ' - . _
     +-----------------------> V
   without heat the gas cools, so p falls faster` },
    { h: 'Machines with a flow', p: ['In an open system each kilogram that enters is pushed in with the work pv, and one that leaves must be pushed out. So not u but u + pv = h enters the balance. For steady flow per kilogram: q - w = (h₂ - h₁) + (V₂² - V₁²)/2 + g(z₂ - z₁).', 'Turbine: w = h₁ - h₂. Nozzle: V₂ = √(2(h₁ - h₂)). Valve: no heat and no work, so h₂ = h₁.', 'Example: steam enters a turbine with 3200 kJ/kg and 50 m/s and leaves with 2500 kJ/kg and 150 m/s. The energy of motion grows by (22,500 - 2500)/2 = 10,000 J = 10 kJ. So w = 690 kJ/kg, and 4 kg/s give 2760 kW. Do not mix J and kJ.'] },
  ],
  words: [['system', 'the part of the world that we look at'], ['internal energy U', 'the energy of the molecules'], ['enthalpy H', 'U + pV'], ['adiabatic', 'no heat crosses the border'], ['c_v, c_p', 'specific heat at fixed volume and at fixed pressure'], ['steady flow', 'nothing changes with time at any place'], ['throttle', 'a narrow valve, the enthalpy stays']],
  ask: [['A gas is pressed with 30 kJ of work and gives away 10 kJ of heat. What is ΔU?', 'Q = -10 and W = -30, so ΔU = +20 kJ.'], ['A gas grows from 0.2 to 0.5 m³ at 100 kPa. What work does it do?', '30 kJ.'], ['Steam with 2900 kJ/kg passes a valve. What is its enthalpy afterwards?', '2900 kJ/kg.']],
},
secondlaw: {
  parts: [
    { h: 'What the first law does not forbid', p: ['A cup of hot tea becomes cold. The energy is then in the room. Why does it never come back and heat the tea again? The first law would allow it, because no energy is lost. So there must be a second law that gives a direction.', 'It can be said in two ways. Heat does not go from cold to hot by itself. And no engine that works in a cycle can turn all its heat into work. Each statement follows from the other.'] },
    { h: 'Engines and fridges', p: ['An engine takes Q_h from a hot place, does the work W, and gives Q_c to a cold place. Its efficiency is η = W/Q_h = 1 - Q_c/Q_h.', 'A fridge runs the other way: work is paid, and heat is lifted from cold to hot. Its value is the coefficient of performance COP = Q_c/W. A heat pump warms with Q_h, so its COP is Q_h/W, one more than that of the fridge.'], pic: r`     hot T_h              hot T_h
       | Q_h                ^ Q_h
       v                    |
   ( engine )--> W      ( fridge )<-- W
       | Q_c                ^ Q_c
       v                    |
     cold T_c             cold T_c` },
    { h: 'Entropy', p: ['If a body takes the small heat δQ at the temperature T, without losses, its entropy S grows by dS = δQ/T. The same heat counts more at a low temperature. The second law now has a short form: the entropy of everything together never falls. It stays the same only if there are no losses.', 'Example: 1000 kJ flow from a large body at 500 K to one at 250 K. The hot one loses 1000/500 = 2 kJ/K, and the cold one gains 4 kJ/K. So 2 kJ/K are made. The other way round would give -2, and this never happens.'] },
    { h: 'The best engine', p: ['The hot place loses the entropy Q_h/T_h, and the cold place gains Q_c/T_c. Together this must not be negative, so Q_c/Q_h ≥ T_c/T_h. So η ≤ 1 - T_c/T_h. This is the efficiency of Carnot. It does not depend on the machine, only on the two temperatures in kelvin.', 'Example: between 800 K and 320 K no engine is better than 60%. If an inventor promises 70%, the second law is enough to answer him. In the same way the best COP of a fridge is T_c/(T_h - T_c).'] },
    { h: 'Entropy of gases and liquids', p: ['If T changes, add up small steps. For a liquid or a solid δQ = mc dT, so ΔS = mc ln(T₂/T₁). For one kilogram of an ideal gas Δs = c_p ln(T₂/T₁) - R ln(p₂/p₁).', 'The program mixes 2 kg of water at 80 °C with 2 kg at 20 °C. The end temperature is 50 °C. The hot water loses less entropy than the cold water gains.'], code: r`from math import log
c, m = 4.18, 2                  # kJ/(kg K), kg
hot = m * c * log(323 / 353)
cold = m * c * log(323 / 293)
print(round(hot, 3), round(cold, 3))
print("made:", round(hot + cold, 3), "kJ/K")`, lang: 'py', out: '-0.742 0.815\nmade: 0.072 kJ/K\n' },
    { h: 'Isentropic', p: ['If no heat crosses the border and there are no losses, the entropy stays the same. This is called isentropic. It is the best that a turbine or a compressor can reach, and real machines are compared with it.', 'Without heat alone is not enough. A gas that streams into an empty space gets no heat and does no work. Its T stays, but its volume grows, and so does its entropy, by R ln(V₂/V₁).'] },
  ],
  words: [['efficiency η', 'work divided by the heat taken in'], ['COP', 'heat moved divided by the work paid'], ['entropy S', 'dS = δQ/T for heat without losses'], ['reservoir', 'a body so large that its temperature stays'], ['Carnot efficiency', '1 - T_c/T_h, the best possible'], ['isentropic', 'the entropy stays the same'], ['reversible', 'without losses, could run backwards']],
  ask: [['What is the best efficiency between 1000 K and 300 K?', '70%.'], ['A body at 400 K gives 800 kJ to one at 320 K. How much entropy is made?', '2.5 - 2 = 0.5 kJ/K.'], ['May the entropy of a single body fall?', 'Yes, if another one gains at least as much.']],
},
puresubstances: {
  parts: [
    { h: 'Water that boils', p: ['Put water under a piston with a fixed load and heat it. It becomes warmer up to 100 °C, if the pressure is about 1 bar. Then the temperature stops, although heat still flows in, and more and more water becomes steam. Only when the last drop is gone, the temperature rises again.', 'So during boiling pressure and temperature belong together. At 2 bar water boils at 120 °C. A pressure cooker uses this: the food is hotter and is ready sooner.'] },
    { h: 'The names of the states', p: ['Water that is just about to boil is saturated liquid, index f. Steam that has just lost its last drop is saturated steam, index g. In between we have wet steam, a mixture of both. Colder water is called subcooled, and hotter steam superheated.', 'In the T-v picture the points f form the left side of a dome and the points g the right side. At the top, the critical point, liquid and steam are no longer different. For water this is at 374 °C and 221 bar.'], pic: r`   T |          critical point
     |              .
     |            .   .        superheated
     |   liquid  .     .         steam
     |          f-------g   same T, same p
     |         .  wet    .
     |        .   steam    ' .
     |       .                 ' .
     +---------------------------------> v` },
    { h: 'Dryness', p: ['The dryness x is the share of the mass that is steam. One kilogram of wet steam contains x kg of steam and 1 - x kg of water. So its volume is v = (1 - x)v_f + xv_g = v_f + x(v_g - v_f). The same holds for h and s. The difference h_g - h_f is called h_fg, the heat of evaporation.', 'Example at 1 bar: h_f = 417 and h_fg = 2258 kJ/kg, v_f = 0.00104 and v_g = 1.694 m³/kg. For x = 0.9: h = 417 + 2032 = 2449 kJ/kg and v = 1.525 m³/kg. Nearly the whole volume is steam.'] },
    { h: 'How to use the steam table', p: ['First find out in which region you are. Compare the known value with f and g at the given pressure: between them it is wet steam, and x follows. Above g look in the table for superheated steam.', 'A rigid tank keeps its v = V/m. A valve keeps h. An ideal turbine keeps s. Example: steam with s = 6.6 enters an ideal turbine, and at the end s_f = 0.6 and s_fg = 7.5. So x = 6.0/7.5 = 0.8. The program solves the task of a tank of 0.5 m³ with 2 kg at 1 bar.'], code: r`vf, vg, hf, hfg = 0.00104, 1.694, 417, 2258
v = 0.5 / 2
x = (v - vf) / (vg - vf)
print("x =", round(x, 3))
print("steam:", round(2 * x, 2), "kg")
print("h =", round(hf + x * hfg), "kJ/kg")`, lang: 'py', out: 'x = 0.147\nsteam: 0.29 kg\nh = 749 kJ/kg\n' },
    { h: 'Gases', p: ['Far from the dome the molecules hardly feel each other, and pV = mRT holds. R = 8.314/M in kJ/(kg K), with the molar mass M. For air it is 0.287. Example: 0.5 m³ at 200 kPa and 300 K contain 100/86.1 = 1.16 kg.', 'At high pressure this is not exact. The factor Z = pv/(RT) shows the error and is 1 for an ideal gas. The equation of van der Waals, (p + a/v²)(v - b) = RT, corrects for the attraction of the molecules with a and for their own volume with b.'] },
    { h: 'Two useful relations', p: ['Clapeyron connects the boiling line with the heat of evaporation: dp/dT = h_fg/(Tv_fg). For water at 100 °C it is 2258/(373 × 1.693) = 3.6 kPa for each degree.', 'A gas that is throttled keeps its h. An ideal gas then also keeps its T. Real gases usually get colder at room temperature. This is the Joule-Thomson effect, and it is used to make liquid air.'] },
  ],
  words: [['saturated', 'exactly at the boiling temperature'], ['dryness x', 'the share of the mass that is steam'], ['superheated', 'steam hotter than its boiling temperature'], ['subcooled', 'liquid colder than its boiling temperature'], ['h_fg', 'the heat that turns 1 kg of liquid into steam'], ['critical point', 'liquid and steam are the same there'], ['Z', 'pv/(RT), 1 for an ideal gas']],
  ask: [['A tank holds 6 kg of water and 2 kg of steam. What is x?', '2/8 = 0.25.'], ['h_f = 600, h_fg = 2100 kJ/kg and x = 0.5. What is h?', '1650 kJ/kg.'], ['Steam is hotter than the boiling temperature at its pressure. What is it called?', 'Superheated.']],
},
exergy: {
  parts: [
    { h: 'Is every kilojoule worth the same?', p: ['The sea contains a huge amount of energy, but no ship can use it. A battery contains little, but all of it can do work. So energy has a quality too. The largest work that can be taken from something until it is like its surroundings is called its exergy, or availability.', 'The surroundings have the temperature T₀, often 300 K, and the pressure p₀. Something that is equal to them has no exergy. This is the dead state.'] },
    { h: 'The exergy of heat', p: ['The best engine between T and T₀ has the efficiency 1 - T₀/T. So the heat Q at T contains the exergy Q(1 - T₀/T). Work and electricity are pure exergy. The program shows what 1000 kJ are worth for T₀ = 300 K.'], code: r`for T in (320, 400, 600, 1200):
    print(T, "K:", 1000 * (1 - 300 / T), "kJ")`, lang: 'py', out: '320 K: 62.5 kJ\n400 K: 250.0 kJ\n600 K: 500.0 kJ\n1200 K: 750.0 kJ\n' },
    { h: 'Losses destroy exergy', p: ['Let 1000 kJ flow from 1200 K to 600 K. Not one kilojoule of energy is lost. But the exergy falls from 750 to 500 kJ. So 250 kJ of possible work are gone for ever.', 'Now look at the entropy: 1000/600 - 1000/1200 = 0.833 kJ/K are made. Multiply by T₀: 300 × 0.833 = 250 kJ. This is the rule of Gouy and Stodola: lost work I = T₀S_gen.', 'The reason is simple to see. The new entropy must leave to the surroundings in the end, and this needs the heat T₀S_gen. This heat can do no work any more.'], pic: r`   exergy in
   ==========================>  exergy out
        \\      useful work and flows
         \\
          \\
           vv
      lost: I = T0 x entropy made` },
    { h: 'Exergy of a stream', p: ['A stream can give work when it is brought to the surroundings. Without losses each kilogram gives ψ = (h - h₀) - T₀(s - s₀) + V²/2 + gz. The second part is the heat that must be given away to get rid of the entropy.', 'Example: h - h₀ = 900 kJ/kg, s - s₀ = 2 kJ/(kg K) and T₀ = 300 K. ψ = 900 - 600 = 300 kJ/kg. Of 900 kJ only a third can become work.', 'For a closed box the formula is φ = (u - u₀) + p₀(v - v₀) - T₀(s - s₀). The part with p₀ is there because pushing the air away is not useful work.'] },
    { h: 'A fair efficiency', p: ['An engine with 30% may be better than one with 40%, if it gets its heat at a lower temperature. So compare with what was possible. The second-law efficiency is η/η_Carnot. Example: 30% between 500 K and 300 K. Carnot allows 40%, so the value is 75%.', 'For a turbine it is the real work divided by the fall of ψ, and for a pump the rise of ψ divided by the work.'] },
    { h: 'Where is the exergy lost?', p: ['Three places are typical: heat that crosses a large difference of temperature, friction and throttling, and mixing. An ideal gas in a throttle keeps its T and h, but its entropy grows by R ln(p₁/p₂), so T₀R ln(p₁/p₂) is lost.', 'An electric heater is the worst case. It turns 1000 kJ of pure exergy into heat for a room at 300 K, when it is 270 K outside. This heat has the exergy 1000 × (1 - 270/300) = 100 kJ. Nine tenths are destroyed. A heat pump does the same with much less electricity.'] },
  ],
  words: [['exergy', 'the largest possible work until all is like the surroundings'], ['dead state', 'same temperature and pressure as the surroundings'], ['T₀', 'temperature of the surroundings in kelvin'], ['S_gen', 'entropy made by losses'], ['lost work I', 'T₀S_gen'], ['second-law efficiency', 'compares with the best that was possible']],
  ask: [['What is the exergy of 600 kJ at 900 K with T₀ = 300 K?', '400 kJ.'], ['A process makes 0.4 kJ/K of entropy, T₀ = 300 K. How much work is lost?', '120 kJ.'], ['Is exergy kept like energy?', 'No. Every loss destroys some of it.']],
},
steamcycles: {
  parts: [
    { h: 'From coal to current', p: ['Most power stations boil water and let the steam push a turbine. Why go round with water at all? Because a liquid is very easy to pump, and steam gives much work. The difference drives the generator. This cycle is named after Rankine.'] },
    { h: 'Four machines', p: ['1 to 2, pump: water is brought to a high pressure. Water hardly changes its volume, so the work is only w_p = v(p₂ - p₁). 2 to 3, boiler: the heat q_in = h₃ - h₂ makes superheated steam. 3 to 4, turbine: w_t = h₃ - h₄. 4 to 1, condenser: cooling water takes q_out = h₄ - h₁, and the steam becomes water again.', 'The efficiency is η = (w_t - w_p)/q_in.'], pic: r`            boiler
        +---[ fire ]---+
      2 |              | 3
      [pump]       [turbine]==> generator
      1 |              | 4
        +--[condenser]-+
          cooling water` },
    { h: 'A full example', p: ['The steam enters the turbine with 40 bar and 400 °C: h₃ = 3214 kJ/kg, s₃ = 6.77 kJ/(kg K). The condenser works at 0.1 bar: h_f = 192, h_fg = 2393, s_f = 0.649, s_fg = 7.501, v_f = 0.00101.', 'An ideal turbine keeps s. So x₄ = (6.77 - 0.649)/7.501 = 0.816, and h₄ = 192 + 0.816 × 2393 = 2145. The pump needs only 0.00101 × 3990 = 4 kJ/kg. The program gives the rest.'], code: r`h3, s3 = 3214, 6.77
hf, hfg, sf, sfg = 192, 2393, 0.649, 7.501
x = (s3 - sf) / sfg
h4 = hf + x * hfg
wp = 0.00101 * (4000 - 10)
net = h3 - h4 - wp
q = h3 - (hf + wp)
print("x", round(x, 3), " net", round(net))
print("efficiency", round(100 * net / q, 1), "%")`, lang: 'py', out: 'x 0.816  net 1065\nefficiency 35.3 %\n' },
    { h: 'How to make it better', p: ['Think of the mean temperature T_m at which the heat is taken in. η = 1 - T_c/T_m, with T_c in the condenser. So raise T_m or lower T_c.', 'A lower pressure in the condenser lowers T_c. Hotter steam raises T_m, but the metal allows only about 600 °C. A higher boiler pressure raises T_m too, but it has a side effect: the steam at the end of the turbine becomes wetter. Drops hit the blades like sand. So x₄ should stay above about 0.88. The value 0.816 above is too low for practice.'] },
    { h: 'Reheat', p: ['So let the steam work in a first turbine, send it back to the boiler, and then let it work in a second one. The second expansion begins further to the right in the T-s picture and ends dryer. The heat of the second pass must be added to q_in.', 'Example: turbines 400 and 1000, boiler 3000, reheater 500 kJ/kg, pump work left out. η = 1400/3500 = 40%.'] },
    { h: 'Regeneration', p: ['The water enters the boiler cold, and this pulls T_m down. So take a little steam out of the turbine and warm the feed water with it. This steam does less work, but it saves more heat, and η grows.', 'In an open heater steam and water mix. If the share y of the steam is taken out with h_x, the balance is y h_x + (1 - y)h_in = h_out. Example: h_x = 2700, h_in = 200, h_out = 700. y = 500/2500 = 0.2. After this place only 1 - y of the steam works in the turbine.'] },
    { h: 'Numbers used in power stations', p: ['The steam rate says how many kilograms of steam make one kilowatt-hour: 3600/w_net, in the example 3.4 kg. The heat rate is 3600/η in kJ for each kilowatt-hour. A station with 500 MW and 40% needs 1250 MW of heat. With coal of 25 MJ/kg this is 50 kg in every second.'] },
  ],
  words: [['Rankine cycle', 'pump, boiler, turbine, condenser'], ['condenser', 'cools the steam until it is water'], ['dryness x₄', 'quality of the steam at the end of the turbine'], ['reheat', 'the steam goes back to the boiler between two turbines'], ['regeneration', 'steam from the turbine warms the feed water'], ['steam rate', 'kg of steam for 1 kWh'], ['mean temperature T_m', 'q_in divided by the change of entropy']],
  ask: [['Turbine 1100, pump 20, boiler 3000 kJ/kg. What is η?', '1080/3000 = 36%.'], ['Why does the pump need so little work?', 'Because water has a very small volume.'], ['What does reheat do to the steam at the end?', 'It is dryer.']],
},
gasturbines: {
  parts: [
    { h: 'The engine of an aircraft', p: ['An aircraft cannot carry a boiler and a condenser. Its engine works with air directly. A compressor presses the air, fuel burns in it, and the hot gas drives a turbine. The turbine drives the compressor, and the rest is useful. The ideal form is the cycle of Brayton.'] },
    { h: 'Why is anything left over?', p: ['Compressor and turbine work between the same two pressures. But the gas in the turbine is hot and has a much larger volume. The work of a flow is ∫v dp, so the turbine gives more than the compressor needs.', 'All the same the compressor takes a large part, often half. The back work ratio = compressor work/turbine work is 0.4 to 0.7. In a steam plant it is below 0.01. So a gas turbine needs very good machines.'], pic: r`   fuel
     |
   +-v------+
   | burner |
   +--------+
   2 ^    | 3
     |    v
   [comp]===shaft===[turbine]===> work
   1 ^                  | 4
     air                v exhaust` },
    { h: 'The ideal efficiency', p: ['Without losses T₂/T₁ = r^((γ-1)/γ), where r = p₂/p₁ is the pressure ratio. For air the power is 0.286. The turbine has the same ratio, so T₃/T₄ = T₂/T₁.', 'Heat in: c_p(T₃ - T₂). Heat out: c_p(T₄ - T₁). Because of the equal ratios (T₄ - T₁)/(T₃ - T₂) = T₁/T₂. So η = 1 - T₁/T₂ = 1 - 1/r^((γ-1)/γ). It depends only on r.', 'For r = 10 T₂/T₁ = 1.93 and η = 48%.'] },
    { h: 'Real machines', p: ['A real compressor needs more work than the ideal one, so its efficiency η_c stands below: T₂ - T₁ = (T₂s - T₁)/η_c. A real turbine gives less: T₃ - T₄ = η_t(T₃ - T₄s). The index s means the ideal end point.', 'The program compares r = 10, T₁ = 300 K, T₃ = 1400 K with η_c = 0.85 and η_t = 0.88. The net work falls by a third. So small losses in the machines cost very much.'], code: r`def cycle(ec, et, T1=300, T3=1400, r=10):
    k = r ** (0.4 / 1.4)
    T2 = T1 + T1 * (k - 1) / ec
    T4 = T3 - et * T3 * (1 - 1 / k)
    net = 1.005 * ((T3 - T4) - (T2 - T1))
    q = 1.005 * (T3 - T2)
    print(round(T2), round(T4), round(net),
          round(100 * net / q, 1), "%")
cycle(1, 1)
cycle(0.85, 0.88)`, lang: 'py', out: '579 725 398 48.2 %\n628 806 267 34.4 %\n' },
    { h: 'The best pressure ratio', p: ['T₃ is limited by the metal of the blades. With T₁ and T₃ fixed, a very small r gives no work, and for a very large r the compressor alone heats the air to T₃, so again there is none. In between lies the best value. In the ideal cycle it is at T₂ = √(T₁T₃), and then T₂ = T₄.', 'Example: 300 K and 1200 K give T₂ = 600 K. The net work is c_p(600 - 300), about 300 kJ/kg.'] },
    { h: 'Using the hot exhaust', p: ['The exhaust is still hot, here 806 K, and the pressed air has only 628 K. A heat exchanger, the regenerator, warms the air with it and saves fuel. This works only if T₄ > T₂, so at a low pressure ratio. Its effectiveness is ε = (T₅ - T₂)/(T₄ - T₂), where T₅ is the temperature of the air after it.', 'The exhaust can also boil water for a steam plant. In this combined cycle η = η_g + (1 - η_g)η_s. With 38% and 35% this is 60%, the best of all heat engines today.', 'In a jet engine the turbine drives only the compressor. The rest of the energy makes a fast jet. Thrust = ṁ(V_jet - V_flight).'] },
  ],
  words: [['Brayton cycle', 'compressor, burner, turbine'], ['pressure ratio r', 'pressure after and before the compressor'], ['back work ratio', 'compressor work divided by turbine work'], ['isentropic efficiency', 'compares a machine with one without losses'], ['regenerator', 'the exhaust warms the pressed air'], ['combined cycle', 'gas turbine with a steam plant behind it'], ['thrust', 'the force of the jet']],
  ask: [['T₁ = 300 K and T₂ = 500 K in an ideal cycle. What is η?', '1 - 0.6 = 40%.'], ['The ideal compressor needs 240 kJ/kg, and η_c = 0.8. What does the real one need?', '300 kJ/kg.'], ['When does a regenerator not help?', 'If T₄ is not higher than T₂.']],
},
enginecycles: {
  parts: [
    { h: 'An engine that burns inside', p: ['In a car engine the fuel burns directly in the cylinder. The hot gas pushes a piston, and the crank turns this into rotation. Most engines need four strokes: take in, press, burn and push, blow out. So there is one push in every two turns.', 'To calculate this we use a simple model: the cylinder always contains the same air, and the burning is replaced by heat from outside. The result is too high, but it shows what is important.'] },
    { h: 'The Otto cycle', p: ['In a petrol engine a spark lights the mixture, and it burns very quickly, while the piston hardly moves. So the heat comes in at a fixed volume. The compression ratio is r = largest volume/smallest volume. It is not swept volume/clearance, but one more than this.', 'Without heat and losses T₂/T₁ = r^(γ-1), and the same ratio holds on the way back. So η = 1 - T₁/T₂ = 1 - 1/r^(γ-1). For r = 10 and γ = 1.4 this is 60%.', 'So r should be large. But if petrol and air are pressed too much, a part burns too early, like a small explosion. This is knocking. So petrol engines stay at about 10.'], pic: r`   p |      3
     |      |\
     |      | \
     |      |  ' .
     |    2 |     ' - . _  4
     |       \            |
     |         ' - . _    |
     |                 ' -| 1
     +--------------------------> V
           heat in 2-3, heat out 4-1` },
    { h: 'The Diesel cycle', p: ['A diesel engine presses only air, so nothing can knock. r is 15 to 22, and the air becomes so hot that the fuel burns as soon as it is sprayed in. This takes some time, while the piston already moves back. So the model takes in the heat at a fixed pressure, until the volume has grown by the cut-off ratio ρ.', 'η = 1 - (1/r^(γ-1)) × (ρ^γ - 1)/(γ(ρ - 1)). The last factor is above 1. So at the same r the Diesel cycle is worse. But its r is much larger, and so the real diesel engine is better.'], code: r`def otto(r):
    return 1 - r ** -0.4
def diesel(r, rho):
    f = (rho ** 1.4 - 1) / (1.4 * (rho - 1))
    return 1 - f * r ** -0.4
print(round(otto(10), 3))
print(round(diesel(10, 2), 3), round(diesel(18, 2), 3))`, lang: 'py', out: '0.602\n0.534 0.632\n' },
    { h: 'Temperatures and pressures', p: ['Example for Otto: r = 10, T₁ = 300 K, p₁ = 100 kPa, T₃ = 2200 K. T₂ = 300 × 10^0.4 = 754 K. At a fixed volume p goes with T. Since pV/T is constant from 1 to 3, p₃ = 100 × 10 × 2200/300 = 7333 kPa. T₄ = 2200/10^0.4 = 876 K.', 'Check: η = 1 - (876 - 300)/(2200 - 754) = 0.60. Correct.'] },
    { h: 'From the cycle to the power', p: ['The mean effective pressure p_m is the work of one cycle divided by the swept volume V_s. It is the constant pressure that would give the same work in one push. So engines of different size can be compared.', 'P = p_mV_s × cycles per second. For four strokes this is N/2, with N in turns per second. Example: 1.6 litres, 900 kPa, 4000 per minute. P = 900 × 0.0016 × 66.7/2 = 48 kW.'] },
    { h: 'Losses and efficiencies', p: ['The power of the gas on the piston is the indicated power. Friction takes a part, and the brake power arrives at the shaft. Their ratio is the mechanical efficiency.', 'The brake thermal efficiency compares the brake power with the fuel. Example: 48 kW with 12 kg of fuel per hour and 44 MJ/kg. The fuel brings 12 × 44,000/3600 = 147 kW, so it is 33%. The rest leaves with the exhaust and the cooling water. The volumetric efficiency says how well the cylinder is filled with fresh air.'] },
  ],
  words: [['compression ratio r', 'largest volume divided by smallest volume'], ['clearance', 'the smallest volume, above the piston'], ['swept volume V_s', 'the volume that the piston moves through'], ['cut-off ratio ρ', 'volume after and before burning in a Diesel cycle'], ['knocking', 'the mixture burns too early or too suddenly'], ['mean effective pressure', 'work of a cycle divided by swept volume'], ['brake power', 'the power at the shaft']],
  ask: [['V_s = 720 cm³ and the clearance is 90 cm³. What is r?', '810/90 = 9.'], ['How many pushes per second has a one-cylinder four-stroke engine at 3000 turns per minute?', '25.'], ['Indicated power 60 kW, friction 12 kW. What is the mechanical efficiency?', '48/60 = 80%.']],
},
refrigeration: {
  parts: [
    { h: 'Carrying heat uphill', p: ['Heat goes by itself from warm to cold. A fridge must do the opposite: take it from the cold inside and give it to the warm kitchen. The second law allows this only if work is paid.', 'The trick is a fluid that boils at a low temperature. Boiling takes much heat, and the boiling temperature depends on the pressure. So let it boil inside at a low pressure, where it is cold. Then press it, so that it condenses outside at a higher temperature.'] },
    { h: 'The four steps', p: ['1 to 2, compressor: the vapour is pressed. Ideally its entropy stays. 2 to 3, condenser: it gives heat to the kitchen and becomes liquid. 3 to 4, throttle: a thin tube lets the pressure fall. No heat and no work, so h₄ = h₃. A part of the liquid boils at once and cools the rest. 4 to 1, evaporator: the cold liquid boils and takes heat from the food.'], pic: r`            warm kitchen
           ^ heat h2 - h3
       3 +-[condenser]--+ 2
         |              |
   throttle         compressor <= work
         |              |
       4 +-[evaporator]-+ 1
           ^ heat h1 - h4
            cold inside` },
    { h: 'The coefficient of performance', p: ['What we want is the cooling h₁ - h₄ = h₁ - h₃. What we pay is the work h₂ - h₁. So COP = (h₁ - h₃)/(h₂ - h₁).', 'Example: h₁ = 400, h₂ = 435, h₃ = 245 kJ/kg. Cooling 155, work 35, so COP = 4.4. One kilojoule of work moves 4.4 kJ of heat. This does not break the first law, because the heat is only moved, not made.', 'Used as a heat pump, the same machine delivers h₂ - h₃ = 190 kJ/kg. Its COP is 190/35 = 5.4, exactly 1 more.'] },
    { h: 'The limit', p: ['Between T_c inside and T_h outside no fridge is better than T_c/(T_h - T_c). The smaller the difference, the better. The program shows it for a kitchen of 30 °C = 303 K. So do not make the fridge colder than necessary, and keep air round the condenser. In reality the difference is even larger, because the fluid must be colder than the food and warmer than the kitchen.'], code: r`for inside in (5, -5, -20):
    Tc = inside + 273
    print(inside, "C:", round(Tc / (303 - Tc), 1))`, lang: 'py', out: '5 C: 11.1\n-5 C: 7.7\n-20 C: 5.1\n' },
    { h: 'Size of the machine', p: ['Cooling power is often given in tons of refrigeration. One ton is 3.5 kW. It comes from the time when rooms were cooled with ice: one ton of ice that melts in a day takes about this power.', 'Example: 2 tons with the values above. 7 kW need 7/155 = 0.045 kg/s of fluid. The compressor needs 0.045 × 35 = 1.6 kW. If its efficiency is 80%, it needs 2 kW.'] },
    { h: 'Changes and other machines', p: ['Cool the liquid a little more before the throttle: h₃ falls, so there is more cooling for the same work. A lower pressure in the evaporator makes it colder, but the COP falls.', 'In aircraft air itself is used, with a compressor and a turbine. This is the reversed Brayton cycle: COP = 1/(r^((γ-1)/γ) - 1), with the pressure ratio r. It is poor, but light.', 'An absorption machine replaces the compressor by a source of heat, for example waste heat. Its best COP is (1 - T₀/T_g) × T_e/(T₀ - T_e): an engine between the source T_g and the outside T₀ that drives a fridge for T_e.'] },
  ],
  words: [['refrigerant', 'the fluid that boils and condenses in the machine'], ['evaporator', 'here it boils and takes heat from the cold room'], ['condenser', 'here it becomes liquid and gives heat away'], ['throttle', 'a narrow tube, the pressure falls and h stays'], ['COP', 'heat moved divided by the work paid'], ['ton of refrigeration', '3.5 kW of cooling'], ['heat pump', 'the same machine, used for heating']],
  ask: [['h₁ = 390, h₂ = 430, h₃ = 230 kJ/kg. What is the COP of the fridge?', '160/40 = 4.'], ['A heat pump has a COP of 3.5. What would it have as a fridge?', '2.5.'], ['Which quantity stays the same in the throttle?', 'The enthalpy h.']],
},
moistair: {
  parts: [
    { h: 'Why a cold bottle gets wet', p: ['Take a bottle out of the fridge, and drops form on it. The water was in the air before, as an invisible gas. An air conditioner must handle this water too: it does not only cool the air but also dries it. So we need numbers for the water in the air.'] },
    { h: 'Two ways to say how humid it is', p: ['The air pressure p is the sum of the pressure of dry air p_a and of the water vapour p_v. At each temperature p_v has an upper limit p_s, the saturation pressure. It grows quickly with T: 2.3 kPa at 20 °C and 4.2 kPa at 30 °C.', 'The relative humidity φ = p_v/p_s says how close the air is to this limit. The humidity ratio ω is the mass of water for each kilogram of dry air. Both gases fill the same volume, so their masses go with pressure × molar mass: ω = (18/29) × p_v/p_a = 0.622 p_v/(p - p_v).'] },
    { h: 'φ and ω behave differently', p: ['Heat a room in winter. No water is added, so p_v and ω stay. But p_s grows, so φ falls, and the air feels dry. Example: outside air of 5 °C with φ = 80% has p_v = 0.8 × 0.87 = 0.70 kPa. At 22 °C the limit is 2.64 kPa, so φ = 26%.', 'Now cool air down. φ rises until it is 100%. This temperature is the dew point. Below it water drops out, as on the bottle.'] },
    { h: 'Calculating the dew point', p: ['The saturation pressure can be found in a table or from a formula that was fitted to measurements, such as p_s = 0.6112 e^(17.62T/(243.12 + T)) in kPa, with T in °C. The program uses it for air of 30 °C with φ = 50%. Solving the formula for T gives the dew point.'], code: r`from math import exp, log
def ps(T):
    return 0.6112 * exp(17.62 * T / (243.12 + T))
pv = 0.5 * ps(30)
w = 0.622 * pv / (101.3 - pv)
a = log(pv / 0.6112)
print(round(pv, 2), "kPa", round(1000 * w, 1), "g/kg")
print("dew point", round(243.12 * a / (17.62 - a), 1))`, lang: 'py', out: '2.12 kPa 13.3 g/kg\ndew point 18.4\n' },
    { h: 'The energy of moist air', p: ['For each kilogram of dry air h = 1.005T + ω(2500 + 1.88T) in kJ, with T in °C. The first part is the dry air. The second part is the vapour, and 2500 kJ/kg is the heat that was needed to evaporate the water. In the example h = 30.2 + 0.0133 × 2556 = 64 kJ/kg. More than half of it belongs to 13 grams of water.', 'Changing T without water is called sensible heat, and changing the water is called latent heat. The sensible heat factor is sensible/(sensible + latent).'] },
    { h: 'The wet-bulb thermometer', p: ['Put a wet cloth round a thermometer and blow air over it. Water evaporates and takes heat, so the thermometer shows less. The dryer the air, the larger the difference. In sweat and in a desert cooler the same happens: T falls, ω grows, and h hardly changes.', 'In normal air dry-bulb > wet-bulb > dew point. At φ = 100% nothing evaporates, and all three are equal.'] },
    { h: 'Mixing and cooling', p: ['Two streams mix: T, ω and h are means weighted with the masses of dry air. 2 kg of 30 °C and 1 kg of 15 °C give 25 °C.', 'At a cooling coil not all the air touches the metal. The share that passes untouched is the bypass factor (T_out - T_coil)/(T_in - T_coil). Example: 30 °C in, coil 10 °C, 14 °C out: 4/20 = 0.2. If the coil is below the dew point, the water that drops out is ṁ(ω₁ - ω₂).'], pic: r`   w |                         . 100%
     |                      .
     |                   .
     |    dew point    .
     |       o<------o----------o
     |     .   cooling   heating
     |  . '
     +---------------------------> T
      sideways: w stays the same` },
  ],
  words: [['relative humidity φ', 'vapour pressure divided by its limit'], ['humidity ratio ω', 'kg of water for 1 kg of dry air'], ['saturation pressure p_s', 'the largest vapour pressure at a temperature'], ['dew point', 'below it water drops out'], ['wet-bulb temperature', 'shown by a thermometer with a wet cloth'], ['latent heat', 'heat that evaporates or condenses water'], ['bypass factor', 'the share of the air that the coil does not touch']],
  ask: [['p_s = 3 kPa and p_v = 1.8 kPa. What is φ?', '60%.'], ['Air is heated without adding water. What happens to φ and ω?', 'φ falls, ω stays.'], ['0.8 kg/s of dry air goes from 15 to 9 g/kg. How much water drops out?', '4.8 g/s.']],
},
hydroturbines: {
  parts: [
    { h: 'Power from falling water', p: ['Water behind a dam has energy because of its height. Q cubic metres per second with the head H bring the power ρgQH. A turbine makes P = ηρgQH of it, often more than 90%. Example: 1.5 m³/s, 320 m, 88%: 0.88 × 9.81 × 1.5 × 320 = 4144 kW.', 'The same power can come from little water that falls far, or from much water that falls a little. These two cases need very different wheels.'] },
    { h: 'Three kinds of turbines', p: ['Pelton, for high falls: a nozzle turns the whole head into a fast jet, which hits cups in free air. Since the pressure on the wheel is the same everywhere, it is called an impulse turbine.', 'Francis, for middle falls: the water fills the whole wheel, enters from the side and leaves along the shaft. Kaplan, for low falls and much water: a propeller whose blades can be turned. In both the pressure also falls inside the wheel. They are called reaction turbines.'] },
    { h: 'Euler’s equation', p: ['The force on a wheel comes from the change of the velocity part V_w along the wheel. Torque per mass flow is r₁V_w1 - r₂V_w2. Multiply by ω, and with u = ωr the work of each kilogram is u₁V_w1 - u₂V_w2 = gH. H is the head that the wheel really uses.', 'At the best point the water leaves without whirl, V_w2 = 0. Example: a Francis wheel with u₁ = 30 m/s and V_w1 = 25 m/s uses 750/9.81 = 76 m.'] },
    { h: 'The Pelton wheel', p: ['The jet has V = √(2gH), a little less in reality. With H = 320 m and g = 10 it is 80 m/s. The cup moves with u, so the water arrives with V - u, and it is turned back almost completely. If it is turned by 180° - φ, the work is u(V - u)(1 + cos φ) for each kilogram, without friction.', 'Divide by V²/2: η = 2(u/V)(1 - u/V)(1 + cos φ). The largest value is at u = V/2. Then the water nearly stands still when it leaves, so it has given away its energy. The program uses φ = 15°, because a full 180° would throw the water on the next cup.'], code: r`from math import cos, radians
for x in (0.3, 0.4, 0.5, 0.6):     # u / V
    e = 2 * x * (1 - x) * (1 + cos(radians(15)))
    print(x, round(100 * e, 1), "%")`, lang: 'py', out: '0.3 82.6 %\n0.4 94.4 %\n0.5 98.3 %\n0.6 94.4 %\n' },
    { h: 'Which wheel for which river?', p: ['One number decides, the specific speed N_s = N√P/H^(5/4), with N in turns per minute, P in kW and H in m. It is the same for all wheels of the same shape, whatever their size. Pelton has about 10 to 60, Francis 60 to 300, Kaplan 300 to 1000.', 'Example: N = 250, P = 10,000 kW, H = 50 m. N_s = 250 × 100/133 = 188, so a Francis turbine.', 'For one and the same wheel under another head, speeds go with √H. So N/√H stays constant, as do Q/√H and P/H^(3/2).'], pic: r`   N_s   10      60      300      1000
         |-Pelton-|-Francis-|--Kaplan--|
   fall   high      middle     low
   water  little               much` },
    { h: 'The pipe below the wheel', p: ['A reaction turbine ends in a draft tube, a pipe that slowly widens. It makes the water slower before it leaves, so less energy of motion is lost. And it allows the wheel to stand above the water level without losing this height.', 'But the pressure below the wheel is then under the air pressure. If it reaches the vapour pressure, bubbles form and collapse on the blades. This is cavitation, and it eats the metal. Thoma’s number σ = (H_atm - H_vap - H_s)/H must stay above a limit, where H_s is the height of the wheel above the water.'] },
  ],
  words: [['head H', 'height of the fall, in metres'], ['impulse turbine', 'the pressure stays the same on the wheel'], ['reaction turbine', 'the pressure also falls in the wheel'], ['whirl V_w', 'the part of the velocity along the wheel'], ['specific speed N_s', 'N√P/H^(5/4), shows the right type'], ['draft tube', 'a widening pipe behind the wheel'], ['cavitation', 'bubbles of vapour that damage the blades']],
  ask: [['Q = 20 m³/s, H = 10 m, η = 90% and g = 10 m/s². What is the power?', '1800 kW.'], ['The jet has 60 m/s. What is the best speed of the cups?', '30 m/s.'], ['A wheel turns with 100 per minute at 25 m. What is the right speed at 100 m?', '200 per minute.']],
},
pumpsfans: {
  parts: [
    { h: 'Turbines that run backwards', p: ['A turbine takes energy from water, and a pump gives energy to it. In a centrifugal pump a wheel with blades throws the water outwards. It leaves the wheel fast, and a widening case turns the speed into pressure. A piston pump works differently: it pushes a fixed volume with each stroke. A pump for gas is called a compressor.', 'The water gets the power ρgQH. H is the head, the height to which the pump could lift it. The motor must give ρgQH/η. Example: 0.03 m³/s, 25 m, η = 70%: 7.36/0.7 = 10.5 kW.'] },
    { h: 'How much head can a wheel give?', p: ['Euler’s equation of the turbine holds here with the signs changed. If the water enters without whirl, H = u₂V_w2/g. u₂ is the speed of the edge of the wheel, and V_w2 is the part of the water’s velocity along it.', 'If the blades are bent backwards with the angle β₂, the water leaves a little slower than the wheel: V_w2 = u₂ - V_f2 cot β₂, where V_f2 is its speed outwards. Example: u₂ = 24 m/s, V_f2 = 3 m/s, β₂ = 30°. V_w2 = 24 - 5.2 = 18.8 m/s, and H = 46 m.', 'So more flow means less head. Such pumps are easy to run, because their power does not grow without limit.'] },
    { h: 'Another speed', p: ['If the speed N changes, all velocities in the wheel change in the same ratio. Flow is speed × area, so Q goes with N. H is a product of two velocities, so it goes with N². The power goes with QH, so with N³.', 'Example: 20% more speed gives 20% more flow, 44% more head and needs 73% more power. In the other direction this saves much energy: a pump at 80% of its speed needs only half the power.'] },
    { h: 'Pump and pipe together', p: ['A pump does not decide alone how much flows. The pipe needs the height plus the friction: H = H₀ + kQ². The pump gives less head when the flow is larger. The flow is where both curves meet, the working point.', 'Two equal pumps in a row add their heads. Side by side they add their flows. But in the same pipe the flow does not double, because the friction grows. The program solves three cases for a pump with H = 30 - 3000Q² and a pipe with H = 10 + 5000Q².'], code: r`from math import sqrt
# a - b Q^2 = 10 + 5000 Q^2
for name, a, b in [("one", 30, 3000),
                   ("side by side", 30, 750),
                   ("in a row", 60, 6000)]:
    Q = sqrt((a - 10) / (b + 5000))
    print(name, round(1000 * Q, 1), "l/s")`, lang: 'py', out: 'one 50.0 l/s\nside by side 59.0 l/s\nin a row 67.4 l/s\n' },
    { h: 'Cavitation', p: ['A pump does not pull the water. It makes the pressure at its inlet low, and the air presses the water up. If the pressure falls to the vapour pressure, the water boils there, even when it is cold. Bubbles form and collapse in the wheel with hard blows. This is heard as noise, and it destroys the blades.', 'The reserve is the net positive suction head: NPSH = H_atm - H_vap - lift - loss in the suction pipe. Example: 10.3 - 0.2 - 4 - 1.2 = 4.9 m. It must be larger than the value that the maker of the pump demands. So place the pump low, take a wide and short suction pipe, and never close a valve on the suction side.'], pic: r`                  +------+
           +------| pump |-----> out
           |      +------+
     lift  |  low pressure here
           |
   ~~~~~~~~|~~~~~~~~~~  water, 1 bar
           |
           '-- inlet` },
    { h: 'Pressing a gas', p: ['Gas becomes hot when it is pressed, its volume grows, and the work becomes larger. The least work is needed if the temperature stays fixed. So large compressors work in two steps and cool the gas in between. The best pressure in the middle is √(p₁p₂). Then both steps need the same work. From 1 to 9 bar this is 3 bar.', 'In a piston compressor a little gas always remains in the clearance. It expands first and takes the place of fresh gas. The volumetric efficiency is 1 + c - c(p₂/p₁)^(1/n), where c is the clearance as a share of the swept volume. With c = 0.04, ratio 5 and n = 1.3 it is 90%.', 'A turbo compressor at too small a flow becomes unstable, and the gas swings to and fro. This is surging.'] },
  ],
  words: [['head H', 'the energy given to each newton of water, in metres'], ['whirl V_w2', 'the part of the velocity along the edge of the wheel'], ['working point', 'where pump curve and pipe curve meet'], ['NPSH', 'the reserve of pressure at the inlet, in metres'], ['cavitation', 'bubbles of vapour form and collapse'], ['clearance', 'the volume that the piston cannot empty'], ['surging', 'the flow of a compressor swings to and fro']],
  ask: [['A pump gives 20 m at 1000 turns per minute. What head does it give at 1500?', '20 × 2.25 = 45 m.'], ['A compressor works from 1 to 25 bar in two steps. What is the best middle pressure?', '5 bar.'], ['Two equal pumps of 15 m stand in a row. What head do they give at the same flow?', '30 m.']],
},
steamstages: {
  parts: [
    { h: 'From pressure to rotation', p: ['In a turbine the steam does two things. In a nozzle, a fixed narrow channel, its pressure falls, and it becomes fast. Then it hits the moving blades, which turn its direction. To turn the steam the blades need a force, and the steam pushes back with the same force. One row of nozzles and one row of blades are a stage.', 'The speed after the nozzle follows from energy: V₁ = √(2Δh), with Δh in J/kg. A drop of 200 kJ/kg gives √400,000 = 632 m/s, almost twice the speed of sound in air.'] },
    { h: 'The work of the blades', p: ['Only the part of the velocity along the wheel, V_w, makes it turn. Force = ṁ × change of V_w, and power = force × blade speed u. So each kilogram gives w = uΔV_w.', 'The steam usually leaves the blades in the direction opposite to their motion. Then the sizes add: ΔV_w = V_w1 + V_w2. The part of the velocity along the shaft does no work. Its change pushes the shaft sideways, and a bearing must hold this.'], pic: r`   nozzles  \\\\\\\\\
             \
              \  V1, angle a to the wheel
               v
   blades   ) ) ) ) ) ) )  ---> u
             /
            /   leaves backwards
           v` },
    { h: 'The impulse stage', p: ['Here the whole drop of pressure is in the nozzles. In the blades the steam only changes its direction. Seen from the blade it arrives with V₁ cos α - u along the wheel, where α is the nozzle angle. Without friction and with equal blade angles it leaves with the same value backwards. So ΔV_w = 2(V₁ cos α - u).', 'Divide the work by the energy V₁²/2. With x = u/V₁ the efficiency is 4x(cos α - x). The derivative is zero for x = cos α/2, and the best value is cos²α.', 'Example: V₁ = 500 m/s and α = 20°. The best u is 235 m/s, ΔV_w = 470 m/s, and w = 110 kJ/kg. This is 88% of 125 kJ/kg.'] },
    { h: 'The reaction stage', p: ['Here the pressure also falls in the moving blades. They are shaped like nozzles too. The steam becomes faster in them and pushes them like a rocket. The degree of reaction is the drop of h in the moving blades divided by the drop in the whole stage.', 'With 50%, the Parsons turbine, fixed and moving blades have the same shape. Its best blade speed is u = V₁ cos α, twice as much as for an impulse stage. The best efficiency is 2cos²α/(1 + cos²α). The program compares both for α = 20°.'], code: r`from math import cos, radians
c = cos(radians(20))
def impulse(x): return 4 * x * (c - x)
def parsons(x):
    a = 2 * x * c - x * x
    return 2 * a / (1 + a)
for x in (0.3, c / 2, 0.7, c):
    print(round(x, 2), round(impulse(x), 3),
          round(parsons(x), 3))`, lang: 'py', out: '0.3 0.768 0.643\n0.47 0.883 0.797\n0.7 0.671 0.904\n0.94 0.0 0.938\n' },
    { h: 'Why so many stages?', p: ['With one single stage the whole drop of, say, 1000 kJ/kg would give V₁ = 1414 m/s, and the best blade speed would be over 600 m/s. No wheel can bear the centrifugal force. So the drop is divided.', 'Rateau: several nozzles one after the other, each with a part of the pressure drop. Curtis: one large drop of pressure, but two or more rows of moving blades that take the speed in steps. Parsons turbines have many small stages.', 'Number of stages = whole drop/drop per stage. Example: with u = 200 m/s and ΔV_w = 250 m/s each stage gives 50 kJ/kg. For 1000 kJ/kg 20 stages are needed.'] },
    { h: 'A compressor is the reverse', p: ['In an axial compressor the blades push the gas, w = uΔV_w again. But now the pressure rises along the way. The slow layer at the blades can separate, as behind a ball. So the gas may be turned only a little in each stage, and a compressor needs many more stages than its turbine.'] },
  ],
  words: [['nozzle', 'a channel that turns pressure into speed'], ['stage', 'one row of nozzles and one row of moving blades'], ['impulse stage', 'the pressure falls only in the nozzles'], ['reaction stage', 'the pressure also falls in the moving blades'], ['degree of reaction', 'drop of h in the moving blades divided by the whole drop'], ['nozzle angle α', 'the angle between the jet and the wheel'], ['compounding', 'dividing the drop over several rows']],
  ask: [['u = 180 m/s and ΔV_w = 300 m/s. What work does 1 kg give?', '54 kJ.'], ['V₁ = 400 m/s and cos α = 0.95. What is the best u of an impulse stage?', '190 m/s.'], ['h falls by 25 kJ/kg in the fixed and 25 kJ/kg in the moving blades. What is the degree of reaction?', '50%.']],
},
};
