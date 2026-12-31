import { EC, many, near, num, one } from './make';
import type { Lesson } from './types';
const DG = 'Digital circuits';
export const EC_DIGITAL: Lesson[] = [
{
  slug: 'converters', title: 'Data converters: from analog to digital and back', short: 'Data converters', names: ['A staircase for voltages', 'Weighing a voltage'], subject: DG, minutes: 50, level: 'Follows Op-amps and Sequential circuits', checked: false,
  goals: ['Work out step size and resolution.', 'Find the output of a DAC.', 'Compare the ADC types by speed and parts.'], before: 'Binary numbers, op-amps, sampling.',
  wonder: { ask: 'You must guess a number from 1 to 1024. After each guess you hear "higher" or "lower". How many guesses are always enough?', o: ['10 or 11', 'About 500'], a: 0, reply: '10 or 11. Each guess halves the range. A very common converter finds a voltage in exactly this way.' },
  need: 'The world is analog, computers are digital. Something must translate in both directions.', used: 'Microphones, sensors, music players, oscilloscopes.',
  likeness: 'Old scales with weights of 8, 4, 2 and 1. Put the big one on first. Too heavy? Take it off. Then try the next.',
  explain: {
    Beginner: ['DAC: turns a binary number into a voltage. ADC: turns a voltage into a binary number.', 'With n bits there are 2ⁿ levels. The step between two levels is called 1 LSB.', 'More bits: finer steps.'],
    Standard: ['Step = V_ref/2ⁿ. If the full scale means the highest code: V_FS/(2ⁿ - 1). Read the question.', 'DAC output = step × number. Weighted resistors: R, 2R, 4R and so on. R-2R ladder: only two values, so easy to build well.', 'Flash ADC: 2ⁿ - 1 comparators, one clock. Fastest, but large.', 'SAR ADC (successive approximation): n clocks for each voltage, always the same time.', 'Counter ADC: up to 2ⁿ - 1 clocks. Dual slope: up to 2ⁿ⁺¹ clocks, slow, but very exact and calm against mains hum.'],
    Advanced: ['Largest rounding error ±½ LSB. SNR ≈ 6.02n + 1.76 dB for a full sine.', 'Sample and hold keeps the voltage still while the ADC works. The switch closes: follow. It opens: hold.', 'Without it, a sine with the frequency f is only measured well if 2πf A × (time) is below ½ LSB or 1 LSB.', 'Errors: offset, gain, DNL (one step has the wrong size), INL (far from the straight line). Monotonic: the output never falls while the code rises.', 'Dual slope: V_in/V_ref = T₂/T₁. R and C fall out of the formula.'],
  },
  rule: { text: 'V_in = V_ref × T₂/T₁ (dual slope)', reason: ['For the fixed time T₁ the input charges a capacitor: V = V_in T₁/(RC).', 'Then -V_ref takes the charge away in the time T₂: V = V_ref T₂/(RC).', 'Both are the same voltage.', 'So RC cancels. An old capacitor does no harm.'], terms: [['LSB', 'smallest step'], ['n', 'number of bits'], ['SAR', 'tries one bit after another'], ['T₁, T₂', 'time up and time down']] },
  examples: [
    { q: 'A 10-bit ADC has V_ref = 5.12 V. What is one step, and which code has 1 V?', steps: ['5.12/1024 = 5 mV.', '1000/5.'], answer: '5 mV, code 200' },
    { q: 'How many comparators does a 6-bit flash ADC need?', steps: ['2⁶ - 1.'], answer: '63' },
  ],
  mistakes: [['Using 2ⁿ where 2ⁿ - 1 is meant.', 'Highest code or V_ref? Look at the text.'], ['Letting the SAR time depend on the voltage.', 'It is always n clocks. The counter depends on it.'], ['Turning the weights round.', 'The largest bit has the smallest resistor.'], ['Forgetting the sign of an inverting op-amp.', 'V_out = -I × R_f.']],
  exam: ['Number of comparators: flash 2ⁿ - 1, SAR 1.', 'R-2R: each step towards the end halves the current.', 'Time: clocks × clock period.'],
  quick: ['Step = V_ref/2ⁿ.', 'Flash: 2ⁿ - 1 comparators.', 'SAR: n clocks.', 'Dual slope: exact, slow.', 'Error ±½ LSB.'],
  cards: [['Fastest ADC?', 'Flash.'], ['Why R-2R?', 'Only two resistor values.'], ['What does sample and hold do?', 'It keeps the voltage still.'], ['Clocks of an 8-bit SAR ADC?', '8.'], ['One more bit: SNR?', 'About 6 dB more.']],
  sources: EC.dg,
  practice: [
    num('converters-1', 1, 1, 'An 8-bit DAC has a step of 20 mV. What is its output in volts for the code 10010110?', '', 3, ['150 × 0.02.'], 'Reading the number wrongly.', ['Code as a number?', '128 + 16 + 4 + 2.', '150.', '× 0.02.']),
    num('converters-2', 1, 2, 'How many comparators does an 8-bit flash ADC need?', '', 255, ['2⁸ - 1.'], 'Giving 256.', ['Levels?', '256.', 'Borders between them?', 'One less.']),
    num('converters-3', 2, 2, 'A 12-bit SAR ADC has a clock of 6 MHz. How many µs does it need for one voltage?', '', 2, ['12/6.'], 'Using 2¹² clocks.', ['Clocks?', '12.', 'One clock?', '1/6 µs.']),
    num('converters-4', 2, 2, 'A dual-slope ADC: V_ref = 2 V, T₁ = 100 ms, T₂ = 35 ms. What is the input in volts?', '', 0.7, ['2 × 0.35.'], 'Turning the fraction round.', ['Formula?', 'V_ref T₂/T₁.', '35/100.', '× 2.']),
    one('converters-5', 1, 2, 'Which ADC has a time that grows with the input voltage?', '', ['Flash', 'SAR', 'Counter', 'None of these'], 'C', ['It counts up until the voltage is reached.'], 'Choosing SAR.', ['How does each one search?', 'Flash: all at once.', 'SAR: n tries.', 'Counter: step by step.'], ['Always one clock.', 'Always n clocks.', 'Right.', 'One does.']),
  ],
  test: [
    num('converters-t1', 2, 2, 'A 4-bit DAC with weighted resistors: the largest bit has 5 kΩ. What does the smallest bit have in kΩ?', '', 40, ['5 × 2³.'], 'Multiplying by 16.'),
    num('converters-t2', 2, 2, 'An ADC shall see steps of 1 mV or finer with V_ref = 5 V. How many bits are needed?', '', 13, ['5000 levels: 2¹² = 4096 is not enough.'], 'Giving 12.'),
    near('converters-t3', 2, 3, 'A 10-bit ADC (range 2 V) needs 1 µs for a voltage. A sine of 1 V peak may change by at most 1 LSB in this time. What is the highest frequency in Hz?', '', [310, 312], ['2πf × 1 × 10⁻⁶ = 2/1024.'], 'Using the sampling theorem.'),
  ],
},
{
  slug: 'cmosmemory', title: 'CMOS gates and memories', short: 'CMOS gates and memories', names: ['Two teams of switches', 'Where bits live'], subject: DG, minutes: 55, level: 'Follows Boolean algebra and MOSFET', checked: false,
  goals: ['Read a CMOS gate.', 'Work out noise margins and power.', 'Compare ROM, SRAM and DRAM and find address lines.'], before: 'Boolean algebra, MOSFET as a switch.',
  wonder: { ask: 'Your phone gets warm when you play a game, but not when it lies on the table. The chip is the same. Why?', o: ['The gates switch much more often', 'The screen heats the chip only'], a: 0, reply: 'Mostly the switching. A CMOS gate uses almost no power while it rests. Each change costs a little energy, and a game makes billions of changes.' },
  need: 'All chips today are made of these gates, and most of their area is memory.', used: 'Processors, phones, memory cards, sensors.',
  likeness: 'A door with two guards. One opens it to the plus side, the other to ground. They never open at the same time.',
  explain: {
    Beginner: ['NMOS switch: on when its gate is 1. PMOS switch: on when its gate is 0.', 'CMOS inverter: a PMOS to V_DD and an NMOS to ground, both with the same input.', 'Memory: many cells, each keeps one bit. An address chooses the cells.'],
    Standard: ['Lower part (NMOS): in series = AND, parallel = OR, and the output is the NOT of it.', 'Upper part (PMOS): exactly the other way round. A gate with n inputs needs 2n transistors.', 'Power for switching: P = αCV²f. α tells how often it switches.', 'Noise margins: NM_H = V_OH - V_IH, NM_L = V_IL - V_OL. Fan-out: how many inputs one output can drive.', 'Memory with a address lines and d data lines: 2ᵃ words × d bits.'],
    Advanced: ['SRAM: 6 transistors for a bit, fast, keeps its bit while power is on. DRAM: 1 transistor and 1 capacitor, small, must be refreshed.', 'ROM keeps its bits without power. EPROM, EEPROM and flash can be written again.', 'Building larger memories: chips side by side give wider words, chips one above the other with a decoder give more words.', 'Delay of an inverter ≈ 0.69RC. Holes are slower, so the PMOS is made about 2 to 3 times wider.', 'Pass transistor: NMOS passes a weak 1 (V_DD - V_th), PMOS a weak 0. A transmission gate uses both. Families: TTL (bipolar), ECL (fastest, much power), CMOS (least power at rest).'],
  },
  rule: { text: 'P = α C V² f', reason: ['To load C to V the source gives the energy CV².', 'Half is lost in the PMOS, half is stored.', 'When the output falls, the stored half is lost in the NMOS.', 'So one up and down costs CV². It happens αf times a second.'], terms: [['α', 'part of the clocks with a full switch'], ['C', 'load'], ['V', 'supply'], ['f', 'clock']] },
  examples: [
    { q: 'The NMOS part is A in series with (B parallel to C). What is the output?', steps: ['Conducts for A(B + C).', 'The output is the NOT.'], answer: '(A(B + C))′' },
    { q: 'How many address lines does a 64K × 8 memory have?', steps: ['64K = 2⁶ × 2¹⁰.'], answer: '16' },
  ],
  mistakes: [['Forgetting the NOT at the output.', 'A single CMOS gate always inverts.'], ['Counting bits as words.', '1K × 8 has 1024 words, not 8192.'], ['Taking V in place of V².', 'Half the voltage: a quarter of the power.'], ['Thinking that DRAM is slower only because it is large.', 'It must also be refreshed and written back after reading.']],
  exam: ['Read only the NMOS part, then take the NOT.', 'Chips needed = (words × bits wanted)/(words × bits of a chip).', 'AND gate = NAND + inverter: 6 transistors.'],
  quick: ['NMOS series: AND, then NOT.', '2n transistors for n inputs.', 'P = αCV²f.', '2ᵃ words.', 'SRAM 6T, DRAM 1T1C.'],
  cards: [['Transistors in a 2-input NAND?', '4.'], ['Which memory needs refresh?', 'DRAM.'], ['Power of CMOS at rest?', 'Almost 0.'], ['Weak 1 comes from?', 'An NMOS pass transistor.'], ['NM_L?', 'V_IL - V_OL.']],
  sources: EC.dg,
  practice: [
    num('cmosmemory-1', 1, 1, 'How many transistors does a 3-input CMOS NOR gate have?', '', 6, ['2 × 3.'], 'Counting only the NMOS.', ['NMOS?', '3.', 'PMOS?', '3.']),
    num('cmosmemory-2', 1, 2, 'The supply of a chip goes from 1.2 V to 0.9 V, everything else stays. To what percent of the old value does the switching power fall? Round to two decimals.', '', 56.25, ['(0.75)².'], 'Giving 75.', ['P goes with?', 'V².', '0.9/1.2 = 0.75.', 'Square it.']),
    num('cmosmemory-3', 2, 2, 'You need 16K × 16 and have chips of 4K × 8. How many chips?', '', 8, ['4 × 2.'], 'Only counting the words: 4.', ['Words?', '16K/4K = 4.', 'Width?', '16/8 = 2.']),
    one('cmosmemory-4', 2, 2, 'The NMOS part of a CMOS gate is (A in series with B) parallel to C. What is the output?', '', ['AB + C', '(AB + C)′', '(A + B)C', '((A + B)C)′'], 'B', ['It pulls down for AB + C.'], 'Forgetting the NOT.', ['Series means?', 'AND.', 'Parallel means?', 'OR.'], ['The NOT is missing.', 'Right.', 'Series and parallel swapped.', 'This is the PMOS picture.']),
    num('cmosmemory-5', 1, 2, 'V_OH = 2.4, V_IH = 2.0, V_IL = 0.8, V_OL = 0.4 (volts). What is the noise margin of the 1 in volts?', '', 0.4, ['2.4 - 2.0.'], 'Using V_IL.', ['Which two?', 'V_OH and V_IH.', '2.4 - 2.0.', '0.4.']),
  ],
  test: [
    num('cmosmemory-t1', 2, 2, 'C = 20 pF, V = 5 V, f = 10 MHz, the output switches up and down in each clock. What is the power in mW?', '', 5, ['20 × 10⁻¹² × 25 × 10⁷.'], 'Adding a factor ½.'),
    num('cmosmemory-t2', 1, 2, 'A memory has 13 address lines and 8 data lines. How many kilobytes (1024 bytes) is this?', '', 8, ['2¹³ = 8192 bytes.'], 'Giving 64.'),
    many('cmosmemory-t3', 1, 2, 'Which are true?', '', ['An SRAM cell usually has 6 transistors', 'DRAM needs refreshing', 'SRAM keeps its bits without power', 'Flash memory keeps its bits without power'], 'ABD', ['SRAM forgets when the power goes.'], 'Mixing up "static" and "for ever".'),
  ],
},
];
