import type { Easy } from './easy';
const r = String.raw;
export const EASY_INS: Record<string, Easy> = {
noiseshield: {
  parts: [
    { h: 'Two kinds of disturbance', p: ['A sensor often gives only a few microvolts. Two things can hide such a small signal. Noise is made by the parts of the circuit themselves and is random. Interference comes from outside, for example the 50 Hz of the mains. The difference matters, because the cures are different. A shield stops interference, but it can do nothing against noise.', 'The signal-to-noise ratio is SNR = signal power/noise power. In decibels it is 10 log₁₀ of this ratio, or 20 log₁₀ of the ratio of the voltages.'] },
    { h: 'Thermal noise and shot noise', p: ['The electrons in every resistor move at random because of the heat. So a small random voltage appears, even without any current: v_n = √(4kTRB). Here k = 1.38 × 10⁻²³ J/K, T is the temperature in kelvin, R the resistance and B the bandwidth in Hz. The bandwidth is the width of the range of frequencies that the circuit lets through.', 'Shot noise arises because a current consists of single electrons. Where they cross a barrier, as in a diode, they arrive at random: i_n = √(2qIB), with q = 1.6 × 10⁻¹⁹ C.', 'Both values grow with √B. So let through only the frequencies that the signal needs. A quarter of the bandwidth halves the noise voltage. A third kind, flicker or 1/f noise, is strong at low frequencies.'] },
    { h: 'Adding noise', p: ['Two independent noise voltages are sometimes equal and sometimes opposite in sign. On average their product is zero, so their powers add, and not their voltages: v = √(v₁² + v₂²).', 'The program takes a resistor of 1 kΩ at 300 K with a bandwidth of 10 kHz. A diode current of 1 mA flows through it and brings its shot noise along.'], code: r`from math import sqrt
k, q = 1.38e-23, 1.6e-19
T, R, B, I = 300, 1000, 1e4, 1e-3
thermal = sqrt(4 * k * T * R * B)       # volt
shot = sqrt(2 * q * I * B) * R          # volt
both = sqrt(thermal**2 + shot**2)
for v in (thermal, shot, both):
    print(round(v * 1e6, 2), "uV")`, lang: 'py', out: '0.41 uV\n1.79 uV\n1.83 uV\n' },
    { h: 'The first amplifier decides', p: ['The noise figure F says how much an amplifier makes the SNR worse: F = SNR at the input/SNR at the output. A perfect amplifier has F = 1.', 'If two stages follow each other, the noise of the second one is added to a signal that is already G₁ times stronger. So it counts less: F = F₁ + (F₂ - 1)/G₁. F and G are ratios here, not dB.', 'Example: one amplifier has F = 2, another has F = 10, and both have G = 100. With the quiet one first, F = 2 + 9/100 = 2.09. With the other one first, F = 10 + 1/100 = 10.01. So put the quiet amplifier first, near the sensor.'] },
    { h: 'How interference gets in', p: ['Electric field: a mains wire and the signal wire form a tiny capacitor, and a current flows through it. Cure: a metal shield round the signal wire, connected to ground at one point.', 'Magnetic field: a changing current in a motor cable makes a changing flux, and a voltage is induced in the loop of the signal circuit. A copper foil helps little here. Cure: twist the two wires. Neighbouring loops then have opposite directions, and their voltages cancel.', 'Common wire: if two circuits use the same ground wire, the current of one makes a voltage drop that the other one sees.'], pic: r`   twisted pair in a changing magnetic field

   ---\   /---\   /---\   /---
       \ /     \ /     \ /
        X   +   X   -   X
       / \     / \     / \
   ---/   \---/   \---/   \---

   voltages + and - cancel` },
    { h: 'The ground loop', p: ['Two places in a factory never have exactly the same ground voltage. If a cable connects both grounds, a current flows through the loop, and its voltage drop is added to the signal. Cures: ground at one point only, separate the circuits with an isolation amplifier, or use a differential amplifier.', 'A differential amplifier multiplies the difference of two voltages by A_d, and a voltage that both inputs share only by A_cm. The ratio is CMRR = A_d/A_cm, in dB 20 log₁₀ of it. Example: 2 V are common to both inputs, and the CMRR is 80 dB = 10,000. Then the error looks like 2/10,000 = 0.2 mV at the input.'] },
    { h: 'Listening longer', p: ['If a measurement is repeated n times, the signal adds up to n times its value, but random noise only to √n times. So the mean has √n times less noise. 100 measurements make the noise 10 times smaller. This does not help against a constant error.'] },
  ],
  words: [['thermal noise', 'random voltage of every resistor, √(4kTRB)'], ['shot noise', 'random part of a current across a barrier, √(2qIB)'], ['bandwidth B', 'width of the range of frequencies that passes'], ['noise figure F', 'SNR at the input divided by SNR at the output'], ['shield', 'metal round a wire, against electric fields'], ['ground loop', 'a closed way through two grounds'], ['CMRR', 'gain for the difference divided by gain for the common voltage']],
  ask: [['Noise of 3 µV and independent noise of 4 µV come together. What is the sum?', '5 µV.'], ['A resistor gives 6 µV of noise in 90 kHz. What does it give in 10 kHz?', 'B is 9 times smaller, so 6/3 = 2 µV.'], ['What helps against the magnetic field of a motor cable?', 'Twisted wires, and a larger distance.']],
},
frontend: {
  parts: [
    { h: 'From the sensor to the number', p: ['An analog-to-digital converter, ADC, compares a voltage with a ladder of fixed steps and gives a number. But a sensor signal is usually too small, mixed with disturbances, and always changing. The analog front end is the circuit between sensor and ADC that prepares the signal.'], pic: r`   sensor     small signal
     |
   amplifier  fills the range of the ADC
     |
   low-pass   removes high frequencies
     |
   sample     holds the voltage still
   and hold
     |
   ADC        gives the number` },
    { h: 'The amplifier: fill the range', p: ['An ADC with n bits and the range V_r has steps of LSB = V_r/2ⁿ. With 12 bits and 5 V a step is 1.22 mV. A sensor that gives 0 to 50 mV would use only 41 of the 4096 steps.', 'So amplify first: gain = 5 V/50 mV = 100. Seen from the sensor, a step is now 1.22 mV/100 = 12.2 µV. If the computer can change the gain, this is a programmable gain amplifier, PGA.'] },
    { h: 'The filter must come first', p: ['The ADC looks at the signal f_s times per second. Frequencies above f_s/2 then appear as wrong low frequencies. This is called aliasing. Example: with f_s = 1000 Hz a disturbance of 1040 Hz looks exactly like one of 40 Hz.', 'After sampling nobody can tell them apart. So a low-pass filter must remove everything above f_s/2 before the ADC.', 'If one ADC reads several sensors in turn through a switch, a multiplexer, each of them gets only a share of the rate. 8 channels at 200,000 samples per second give 25,000 for each one. After each switching the voltage needs time to settle. To half a step of n bits this is (n + 1) ln 2 × RC, for 12 bits about 9 RC.'] },
    { h: 'How many bits are real?', p: ['A perfect n-bit ADC has for a full sine wave a signal-to-noise ratio of 6.02n + 1.76 dB. A real one also has its own noise and distortion. Its measured ratio is called SINAD.', 'Now ask which perfect ADC would have this ratio, and solve for n: ENOB = (SINAD - 1.76)/6.02. This is the effective number of bits.', 'Example: a 14-bit ADC has SINAD = 74 dB. ENOB = 72.24/6.02 = 12. The last two bits carry only noise.'] },
    { h: 'Sampling faster than needed', p: ['The rounding of an ADC makes an error that behaves like noise with a fixed total power. If we sample M times faster than necessary, this power spreads over an M times wider range of frequencies. A digital filter keeps only the range of the signal, and 1/M of the noise.', 'Doubling M lowers the noise power by 3 dB. One bit is worth 6 dB, so each doubling gives half a bit. M = 256 = 2⁸ gives 4 bits more.'] },
    { h: 'Sigma-delta: one bit, but very fast', p: ['This converter decides only between 0 and 1, but it remembers its error. An integrator adds up the difference between the input and the last output. If the sum is positive, the next bit is 1, otherwise 0. So too many ones are corrected by zeros, and the mean of the bits must follow the input.', 'The program uses the input 3/8. All values are multiplied by 8, so that whole numbers are enough. In every 8 bits there are 3 ones.', 'This loop also moves the rounding noise to high frequencies, where the digital filter removes it. So a doubling of M gives 1.5 bits with one integrator and 2.5 bits with two. Such converters are slow but very fine, and are used for scales and for music.'], code: r`x, total, bit, bits = 3, 0, 0, []    # input 3/8
for step in range(16):
    total += x - 8 * bit
    bit = 1 if total > 0 else 0
    bits.append(bit)
print(*bits, sep="")
print(sum(bits) / 16, 3 / 8)`, lang: 'py', out: '1010010010100100\n0.375 0.375\n' },
  ],
  words: [['LSB', 'one step of the ADC, V_r/2ⁿ'], ['PGA', 'an amplifier whose gain is set by the computer'], ['aliasing', 'a high frequency appears as a wrong low one'], ['multiplexer', 'a switch that connects one of many channels'], ['SINAD', 'signal compared with noise and distortion, in dB'], ['ENOB', 'the number of bits that really count'], ['oversampling', 'sampling M times faster than needed'], ['sigma-delta', 'a fast 1-bit converter with an integrator in a loop']],
  ask: [['A sensor gives 0 to 20 mV, and the ADC takes 0 to 4 V. Which gain is right?', '200.'], ['SINAD is 50 dB (more exactly 49.92). What is the ENOB?', '48.16/6.02 = 8 bits.'], ['Plain oversampling shall give 3 bits more. Which M is needed?', '6 doublings, so M = 64.']],
},
embeddedsys: {
  parts: [
    { h: 'A small computer for one task', p: ['A washing machine must read its sensors, decide, and switch a motor. It does this with a microcontroller: a processor, memory, timers, an ADC and input and output pins on one chip. A microprocessor is only the computing part and needs other chips around it.', 'The program is stored in flash memory, which keeps its content without power. Changing values stand in RAM, which is empty after power off.'] },
    { h: 'Addresses', p: ['Every byte has a number, its address. With a address lines 2ᵃ bytes can be reached: 16 lines give 65,536 bytes = 64 KB.', 'GATE often gives a range in base 16. Example: 8000 to 9FFF. The size is last - first + 1 = 2000 in base 16 = 2 × 16³ = 8192 bytes = 8 KB. Since 8192 = 2¹³, 13 lines go to the chip and select the byte. The other three lines, A15 A14 A13, are 100 for every address in the range. A small logic circuit tests this pattern and switches the chip on.'] },
    { h: 'Counting time', p: ['A timer is a counter that runs with the clock. A prescaler divides the clock first. So one count lasts p/f, and N counts last Np/f, where p is the prescaler and f the clock frequency.', 'Example: f = 16 MHz and p = 64 give 4 µs for one count. For 1 ms the timer must count 250. This fits into 8 bits, which reach 255.'] },
    { h: 'Reacting to events', p: ['Polling means that the program asks a pin again and again. This wastes time, and a short event may be missed. With an interrupt the event itself stops the program. The processor runs a short function and then goes on where it was. Keep this function short, for example set a flag and do the work later.', 'If large amounts of data arrive, DMA writes them to memory without the processor. A watchdog is a timer that the program must reset regularly. If the program hangs, the watchdog restarts the chip.', 'Single pins are bits of a register. This C program changes only one bit and leaves the others as they are.'], code: r`unsigned x = 0xA1;          /* 1010 0001 */
x |= 1u << 3;               /* set bit 3 */
printf("%X\n", x);
x &= ~(1u << 0);            /* clear bit 0 */
printf("%X\n", x);
x ^= 1u << 7;               /* turn bit 7 */
printf("%X\n", x);`, out: 'A9\nA8\n28\n' },
    { h: 'Talking to other chips', p: ['UART uses one wire for each direction and no clock, so both sides must use the same speed. Each byte gets a start bit and a stop bit, so it costs 10 bits. At 9600 bits per second 960 bytes pass per second.', 'I²C connects many chips with two wires, and each chip has an address. SPI has separate wires for clock, data out, data in and chip select. It is the fastest of the three.'] },
    { h: 'A sensor that lives for years', p: ['Internet of Things means that small sensors send their values by radio to a server. They run on a battery, so the average current decides: I_avg = sum of (current × share of time).', 'Example: a node is awake for 1 s in every 100 s and then needs 10 mA. Asleep it needs 5 µA. I_avg = 0.01 × 10,000 + 0.99 × 5 = 105 µA. A battery of 2000 mAh lasts about 2000/0.105 = 19,000 hours, more than two years. Without sleep it would last 200 hours.'] },
    { h: 'What AI can add, and how to test it', p: ['A model can learn the curve of a sensor from examples and straighten it, or find signals that look like a fault. Test it only with data that it has not seen during learning. Otherwise it may just have learned the examples by heart.', 'Accuracy, the share of right answers, can deceive. Suppose 10 of 1000 signals are faults. A model that always says "no fault" is right in 99% of the cases and finds nothing. So look at two other values. Recall = found faults/all faults. Precision = true faults/all alarms. A model with 16 alarms, 8 of them true, has the recall 8/10 = 0.8 and the precision 8/16 = 0.5.'] },
  ],
  words: [['microcontroller', 'processor, memory and timers on one chip'], ['prescaler', 'divides the clock before the timer'], ['interrupt', 'an event stops the program for a short function'], ['DMA', 'data goes to memory without the processor'], ['watchdog', 'restarts a program that hangs'], ['UART, I²C, SPI', 'three ways to send data bit by bit'], ['recall', 'found faults divided by all faults'], ['precision', 'true faults divided by all alarms']],
  ask: [['How large is a memory from C000 to CFFF?', '1000 in base 16 = 4096 bytes = 4 KB.'], ['f = 8 MHz and the prescaler is 8. How many counts are 5 ms?', 'One count is 1 µs, so 5000.'], ['How long does a UART need for 240 bytes at 9600 bits per second?', '2400/9600 = 0.25 s.']],
},
instnetworks: {
  parts: [
    { h: 'A value must travel far', p: ['In a refinery a sensor may stand 500 m away from the control room. If it sends a voltage, the current in the long wires makes a voltage drop, and the value arrives too small. Motors nearby disturb it as well.', 'The solution is to send a current. In a single loop the current is the same everywhere. The resistance of the wire does not change it, as long as the supply has enough voltage.'] },
    { h: 'Why 4 to 20 mA?', p: ['The lowest value of the sensor is sent as 4 mA and the highest as 20 mA. So 0 mA can only mean that the wire is broken or the supply is off. The zero is "alive".', 'The 4 mA also feed the sensor. So a two-wire transmitter needs no supply of its own.', 'The share of the range is (I - 4)/16. So value = low + (I - 4)/16 × span, where the span is highest - lowest value. Example: a sensor for -20 to 80 °C sends 14 mA. The share is 10/16 = 0.625, so the temperature is -20 + 62.5 = 42.5 °C. In the other direction, I = 4 + 16 × share.'], pic: r`   +24 V o-----------[ transmitter ]------+
                       needs 12 V         |
                                          | 4-20 mA
   0 V   o----[ 250 ohm ]-----------------+
              |         |
              +-- 1-5 V-+  to the computer` },
    { h: 'Is the voltage enough?', p: ['At the largest current every resistance takes its largest voltage. So V_supply ≥ V_transmitter + 0.02 A × R, where R is the sum of all resistances in the loop. Example: 24 V and a transmitter that needs 12 V leave 12 V, so R may be at most 600 Ω. With 250 Ω in the control room, 350 Ω are left for the wires.'] },
    { h: 'A trap: flow from pressure', p: ['An orifice meter measures a pressure difference Δp, and the flow goes with √Δp. If the transmitter is linear in Δp, take the root of the share. The program compares both for 8, 13 and 20 mA. At 13 mA the share of Δp is 9/16, so the flow is 3/4 of its largest value.'], code: r`from math import sqrt
for mA in (8, 13, 20):
    share = (mA - 4) / 16
    print(mA, "mA:", share, "of dp,", sqrt(share), "of flow")`, lang: 'py', out: '8 mA: 0.25 of dp, 0.5 of flow\n13 mA: 0.5625 of dp, 0.75 of flow\n20 mA: 1.0 of dp, 1.0 of flow\n' },
    { h: 'Digital signals on wires', p: ['HART adds small tones of 1200 and 2200 Hz to the loop current. They stand for 1 and 0. The mean of a tone is zero, so the slow analog value is not changed, and old devices still work.', 'RS-232 joins two devices over a short distance. RS-485 sends the difference of two wires. A disturbance hits both wires equally and disappears in the difference, so up to 1200 m are possible. A field bus connects many devices with one pair of wires. CAN, the bus in cars, gives each message a priority. If two devices start together, the more important message goes on and the other one waits.'] },
    { h: 'Radio: shifting a frequency', p: ['Sensors can also send by radio. A receiver must pick one station out of many. A filter that is sharp and can also be tuned is hard to build. So the superheterodyne receiver moves every station to the same intermediate frequency f_IF, where one fixed good filter waits.', 'A mixer multiplies the station f by an oscillator f_osc. The product contains the sum and the difference of the frequencies. With f_osc = f + f_IF the difference is f_IF. But a second station at f_osc + f_IF has the same difference. It is called the image and lies 2f_IF above f. A filter before the mixer must remove it.', 'Example: f = 900 kHz and f_IF = 455 kHz. The oscillator runs at 1355 kHz, and the image is at 1810 kHz.'] },
  ],
  words: [['current loop', 'a circuit that sends a value as 4 to 20 mA'], ['span', 'highest minus lowest value'], ['two-wire transmitter', 'supply and signal use the same two wires'], ['HART', 'small tones on top of the loop current'], ['differential', 'the difference of two wires carries the signal'], ['intermediate frequency', 'the fixed frequency to which a station is moved'], ['image', 'a wrong station 2f_IF away that the mixer also accepts']],
  ask: [['A sensor for 0 to 400 kPa sends 9 mA. What is the pressure?', '5/16 × 400 = 125 kPa.'], ['Which current stands for 75%?', '4 + 12 = 16 mA.'], ['f = 1200 kHz and f_IF = 455 kHz, with the oscillator above. Where is the image?', '1200 + 910 = 2110 kHz.']],
},
optosource: {
  parts: [
    { h: 'Light comes in portions', p: ['Light of the frequency f is given off and taken up only in portions of the energy E = hf = hc/λ. Such a portion is a photon. λ is the wavelength. With E in electronvolt and λ in nanometres this becomes E = 1240/λ.', 'Example: red light of 620 nm has 2 eV, violet light of 400 nm has 3.1 eV. A longer wave means less energy. This single formula decides which material can send or see which light.'] },
    { h: 'The LED', p: ['In a semiconductor the electrons have a lower and an upper band of energies, with a gap E_g between them. In a diode with current, electrons fall from the upper band into free places, holes, in the lower one. In materials such as GaAs each fall can give one photon with about the energy of the gap. So λ = 1240/E_g. GaAs with 1.42 eV gives about 870 nm, which is infrared.', 'The electrons fall at random moments. So the waves are not in step, go in many directions and have slightly different colours.'] },
    { h: 'The laser', p: ['A photon that passes an electron in the upper state can make it fall. The new photon has the same colour, direction and phase as the first one. This is stimulated emission. But an electron in the lower state swallows the photon. So light becomes stronger only if more electrons are up than down. This is called population inversion.', 'A laser therefore needs three things: a material with inversion, a pump that lifts the electrons, and two mirrors. Between the mirrors the light goes to and fro and becomes stronger each time.', 'Only waves that fit between the mirrors survive: mλ/2 = nL, where m is a whole number, L the distance and n the refractive index. Two neighbouring frequencies differ by c/(2nL). For L = 15 cm and n = 1 this is 1 GHz.'], pic: r`   mirror                         mirror
   100%                           98%
    |  ~~~>  ~~~>  ~~~>  ~~~>      |
    |     material with more       | ====> beam
    |     electrons up than down   |
    |  <~~~  <~~~  <~~~  <~~~      |
              ^  ^  ^
              pump (current or light)` },
    { h: 'The photodiode', p: ['Here the process runs backwards. A photon lifts an electron over the gap, and the field in the diode separates the charges. A current flows. It works only if the photon has at least the energy E_g. So the longest visible wavelength is 1240/E_g, for silicon about 1100 nm.', 'Let η be the quantum efficiency, the share of photons that give an electron. P watts are P/(hc/λ) photons per second, so I = qηPλ/(hc). The value R = I/P = ηλ/1.24, with λ in µm, is the responsivity in A/W.', 'The program uses η = 0.8 for every λ, which is simplified. R grows with λ, because longer waves bring more photons for each watt, and then falls to 0 at the limit of silicon.'], code: r`def resp(nm, eta=0.8, gap=1.12):
    if 1240 / nm < gap:
        return 0                  # photon too weak
    return round(eta * nm / 1000 / 1.24, 3)
for nm in (400, 620, 1000, 1200):
    print(nm, "nm:", resp(nm), "A/W")`, lang: 'py', out: '400 nm: 0.258 A/W\n620 nm: 0.4 A/W\n1000 nm: 0.645 A/W\n1200 nm: 0 A/W\n' },
    { h: 'From current to voltage', p: ['The photocurrent is small. A transimpedance amplifier, an op-amp with the resistor R_f in the feedback, turns it into V = IR_f and holds the diode at a constant voltage. Example: 20 µW at 0.5 A/W give 10 µA, and R_f = 100 kΩ makes 1 V.', 'The diode is used in reverse. The field zone is then wider, so its capacitance is smaller and it reacts faster. A PIN diode has an extra layer without doping that makes this zone wide.'] },
    { h: 'Other detectors', p: ['An avalanche diode works with a high voltage, and each electron frees M - 1 others. In a photomultiplier the light frees an electron from a metal layer. It hits a row of n plates, and each hit frees δ new ones, so the gain is δⁿ. With δ = 5 and n = 10 it is about 9.8 million. So single photons can be counted.', 'An LDR is a resistor whose resistance falls with light. It is cheap and sensitive, but slow and not linear. So it suits a street lamp, and not fast data.'] },
  ],
  words: [['photon', 'a portion of light with the energy hc/λ'], ['band gap E_g', 'the energy between the two bands of a semiconductor'], ['stimulated emission', 'a photon causes a second equal photon'], ['population inversion', 'more electrons in the upper than in the lower state'], ['quantum efficiency η', 'the share of photons that give an electron'], ['responsivity R', 'current for each watt of light'], ['photomultiplier', 'multiplies one electron to millions']],
  ask: [['A detector has E_g = 0.62 eV. What is its longest wavelength?', '1240/0.62 = 2000 nm.'], ['η = 0.62 at 1 µm. What current do 10 µW give?', 'R = 0.5 A/W, so 5 µA.'], ['Why does an LED not give light in step?', 'Its electrons fall at random moments.']],
},
interferometry: {
  parts: [
    { h: 'A ruler with very fine marks', p: ['How can we measure a movement of less than a thousandth of a millimetre? Light itself is a ruler. Its wavelength is about 0.0005 mm, and it is very constant. An interferometer compares two light waves and shows by how many wavelengths their ways differ.'] },
    { h: 'Adding two waves', p: ['A beam is split into two, and both parts are joined again after different ways. If one way is longer by Δ, its wave is behind by the phase φ = 2πΔ/λ. If Δ is a whole number of wavelengths, hill meets hill, and it is bright. If Δ is λ/2, hill meets valley, and it is dark.', 'The intensity goes with the square of the added waves: I = I₁ + I₂ + 2√(I₁I₂) cos φ. The contrast is (I_max - I_min)/(I_max + I_min). It is 1 for equal beams. The program uses the beams 4 and 1.'], code: r`from math import sqrt, cos, pi
def light(I1, I2, phi):
    return round(I1 + I2 + 2 * sqrt(I1 * I2) * cos(phi), 2)
hi, lo = light(4, 1, 0), light(4, 1, pi)
print(hi, lo, "contrast", (hi - lo) / (hi + lo))
print(light(1, 1, 0), light(1, 1, pi))`, lang: 'py', out: '9.0 1.0 contrast 0.8\n4.0 0.0\n' },
    { h: 'The Michelson interferometer', p: ['A half-transparent mirror sends one part of the light to a fixed mirror and the other part to a movable one. Both come back and meet at the detector.', 'If the mirror moves by d, the light must go this way twice, so Δ changes by 2d. One fringe, from bright to bright, passes for each λ. So 2d = Nλ and d = Nλ/2. Example: λ = 633 nm and N = 2000 give d = 633 µm.', 'A plate of thickness t and refractive index n in one arm also makes the way longer, by 2(n - 1)t, because light passes it twice and is slower in it.', 'Counting alone does not tell the direction. For this a second signal is used, shifted by 90°.'], pic: r`                 fixed mirror
                 =========
                     |
                     |
   laser ----------- / ------------| movable
                     |             | mirror
                     |              <-- d -->
                 [detector]` },
    { h: 'Other arrangements', p: ['Mach-Zehnder: the two ways are separate, and each is passed once. A gas in one way with the length L shifts the pattern by N = (n - 1)L/λ. Example: n - 1 = 0.00027, L = 10 cm and λ = 540 nm give 50 fringes.', 'Fabry-Perot: light runs to and fro between two parallel mirrors many times. At right angles to the mirrors only waves with 2nL = mλ pass, m being a whole number. Since many waves must agree, the lines are very sharp.', 'Optical flat: a perfectly flat glass plate lies on a surface. From one dark line to the next the air gap grows by λ/2. Bent lines show that the surface is not flat.'] },
    { h: 'Which light is good enough?', p: ['A lamp sends many wavelengths at once. Each has its own pattern, and for a large Δ the patterns cover each other. Fringes are seen only up to the coherence length, about L_c = λ²/Δλ, where Δλ is the width of the spectrum.', 'Example: an LED with λ = 850 nm and Δλ = 50 nm has L_c = 14 µm. A laser reaches metres. So lasers are used for long distances.'] },
    { h: 'A glass fibre that feels', p: ['In a fibre Bragg grating the refractive index changes a little in steps with the period Λ. All the small reflections add up only for the wavelength λ_B = 2nΛ. With n = 1.45 and Λ = 0.5 µm this is 1450 nm.', 'If the fibre is stretched, Λ grows: Δλ/λ ≈ 0.78ε, where ε is the strain. At 1550 nm a strain of 0.001 shifts the line by 1.21 nm. But 1 °C also shifts it by about 0.01 nm. So a second grating without strain measures the temperature.', 'Glass does not conduct, so such sensors work near high voltage and in places with gas. In a fibre gyroscope light runs both ways round a coil. If the coil turns, one way becomes longer. This is the Sagnac effect, and it shows the turning of an aircraft.'] },
  ],
  words: [['phase φ', '2π times the path difference divided by λ'], ['fringe', 'one change from bright to bright'], ['contrast', 'how clearly bright and dark differ, from 0 to 1'], ['coherence length', 'the largest path difference with visible fringes'], ['refractive index n', 'how many times slower light is in a material'], ['Fabry-Perot', 'two parallel mirrors with very sharp lines'], ['fibre Bragg grating', 'a fibre that reflects one wavelength, which shifts with strain']],
  ask: [['λ = 500 nm, and 40 fringes pass in a Michelson interferometer. How far did the mirror move?', '40 × 250 nm = 10 µm.'], ['Two beams have the intensities 1 and 1. What is the contrast?', '1. The dark places have no light at all.'], ['λ = 600 nm and Δλ = 6 nm. What is the coherence length?', '360,000/6 = 60,000 nm = 60 µm.']],
},
spectro: {
  parts: [
    { h: 'Finding out what is in a sample', p: ['Each substance takes up certain colours of light, because its molecules have certain steps of energy. And each molecule has its own mass. So there are two ways to recognise it: measure which light is missing behind the sample, or weigh its molecules. The first way uses a spectrophotometer, the second a mass spectrometer.'] },
    { h: 'The law of Beer and Lambert', p: ['Light with the intensity I₀ enters a liquid, and I comes out. Each thin layer takes the same share of the light that reaches it, not the same amount. So dI = -k c I dx, where c is the concentration. Dividing by I and integrating over the length l gives I = I₀e^(-kcl).', 'T = I/I₀ is the transmittance. The absorbance is A = -log₁₀T. Since log₁₀ of the power e^(-kcl) is -kcl/2.303, A = εcl with ε = k/2.303. ε belongs to the substance and the wavelength.', 'Why use A and not T? A is proportional to c and l, and T is not. Example: a cell lets 50% through. With twice the length it lets 25% through, and A grows from 0.301 to 0.602.'] },
    { h: 'Using it', p: ['Example: ε = 4000 l/(mol cm), l = 1 cm, and 10% of the light passes. A = 1, so c = 1/4000 = 2.5 × 10⁻⁴ mol/l.', 'The absorbances of two substances in one liquid add up. So with measurements at two wavelengths both concentrations follow from two linear equations. In the program substance X has ε = 1000 and 200, and substance Y has 300 and 900, with l = 1 cm.', 'The law fails for strong solutions, above about 0.01 mol/l, and if stray light reaches the detector.'], code: r`# 1000 x + 300 y = 0.23     (wavelength 1)
#  200 x + 900 y = 0.13     (wavelength 2)
det = 1000 * 900 - 300 * 200
x = (0.23 * 900 - 300 * 0.13) / det
y = (1000 * 0.13 - 200 * 0.23) / det
print(f"x = {x:.1e} mol/l, y = {y:.1e} mol/l")`, lang: 'py', out: 'x = 2.0e-04 mol/l, y = 1.0e-04 mol/l\n' },
    { h: 'The spectrophotometer', p: ['A lamp gives light of many colours. A deuterium lamp is used for ultraviolet, 200 to 400 nm, and a tungsten lamp for visible light. A grating spreads the colours, and a slit lets only a narrow band through. This part is called the monochromator. Then come the sample and the detector.', 'For ultraviolet the cell must be of quartz, because normal glass absorbs it. In a double-beam instrument a second beam passes only the pure solvent. Dividing both signals removes changes of the lamp.', 'Near infrared, 750 to 2500 nm, is absorbed by the bonds O-H, C-H and N-H. It goes deep into grain or tablets, so no preparation is needed.'], pic: r`   lamp -> grating -> slit -+-> sample  -> signal 1
                            |
                            +-> solvent -> signal 2

   result: signal 1 / signal 2` },
    { h: 'The mass spectrometer', p: ['First the molecules are turned into ions with the charge q. A voltage V speeds them up: qV = ½mv². Then a magnetic field B bends their way to a circle: qvB = mv²/r, so v = qBr/m.', 'Put this v into the first equation: qV = q²B²r²/(2m). So m/q = B²r²/(2V). Heavy ions make a larger circle. Example: O₂⁺ has 32 u = 5.31 × 10⁻²⁶ kg. With V = 2000 V and B = 0.3 T the radius is √(2mV/q)/B = 0.121 m.', 'All this happens in a vacuum, because the ions would otherwise hit air molecules.'] },
    { h: 'Other ways to sort ions', p: ['Time of flight: after the same voltage heavy ions are slower. From qV = ½mv² follows t = L√(m/(2qV)) for the length L. So four times the mass needs twice the time. A quadrupole lets only one value of m/q pass between four rods with AC and DC voltages.', 'The resolution m/Δm says which masses can be separated. N₂ has 28.006 u and CO has 27.995 u. To see them as two lines, m/Δm must be about 28/0.011 = 2500.'] },
  ],
  words: [['transmittance T', 'the share of light that passes'], ['absorbance A', '-log₁₀ T, proportional to the concentration'], ['ε', 'absorbance for 1 mol/l and 1 cm'], ['monochromator', 'grating and slit that select one colour'], ['double beam', 'compares the sample with the pure solvent'], ['ion', 'an atom or molecule with a charge'], ['resolution m/Δm', 'how small a difference of masses can be seen']],
  ask: [['T = 0.1%. What is A?', '3.'], ['A 1 cm cell has A = 0.2. What is A in a 5 cm cell with the same liquid?', '1.0.'], ['An ion of 25 u needs 6 µs. How long does one of 100 u with the same charge need?', '12 µs.']],
},
};
