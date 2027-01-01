import type { Easy } from './easy';
const r = String.raw;
export const EASY_COM: Record<string, Easy> = {
randomproc: {
  parts: [
    { h: 'Calculating with the unknown', p: ['Every receiver adds noise to its signal. Nobody can say which voltage the noise will have in the next moment. But its average power is steady and can be measured. So we describe noise by averages, and this is enough to design a receiver.', 'A random process X(t) is a signal that depends on chance. At each fixed time t, X(t) is a random variable with a mean and a variance.'] },
    { h: 'Mean, power and autocorrelation', p: ['The mean is E[X(t)]. The average power at 1 Ω is E[X²(t)]. It consists of two parts: E[X²] = mean² + variance.', 'The autocorrelation R(τ) = E[X(t)X(t + τ)] says how much the signal resembles itself after the time τ. If X changes slowly, neighbouring values are alike, and R falls slowly. If X jumps quickly, R falls fast.', 'If the mean is constant and R depends only on the distance τ, and not on t, the process is called wide-sense stationary, WSS. All rules below are for this case.'] },
    { h: 'What R must look like', p: ['R(0) = E[X²] is the total power. R(-τ) = R(τ), because only the distance counts. |R(τ)| is never larger than R(0), because nothing resembles a signal more than the signal itself.', 'If the process has no periodic part, values far apart have nothing to do with each other. Then R tends to mean². Example: R(τ) = 12e^(-3|τ|) + 4. The power is 16, the mean is 2 or -2, and the variance is 16 - 4 = 12.'], pic: r`   R
   16 |      .          R(0) = power
      |     / \
      |   /     \
    4 |.-         -.___  mean²
      +------+---------- τ
             0` },
    { h: 'A cosine with a random phase', p: ['X(t) = A cos(2πf₀t + Θ), and Θ is equally likely anywhere between 0 and 2π. The mean is 0. With the rule for the product of two cosines, R(τ) = (A²/2) cos 2πf₀τ. The time t has vanished, so X is WSS.', 'The program takes the average over 1000 phases with A = 4, f₀ = 50 Hz and two different times t. R(1/300 s) should be 8 cos 60° = 4.'], code: r`from math import cos, pi
def R(t, tau, A=4, f=50, n=1000):
    ph = [2 * pi * k / n for k in range(n)]
    return sum(A * cos(2*pi*f*t + p) *
               A * cos(2*pi*f*(t + tau) + p) for p in ph) / n
print(round(R(0, 0), 3), round(R(0, 1/300), 3),
      round(R(0.007, 1/300), 3))`, lang: 'py', out: '8.0 4.0 4.0\n' },
    { h: 'Power over frequency', p: ['The power spectral density S(f) says how much power lies near each frequency, in W/Hz. It is the Fourier transform of R(τ). So the whole area under S is R(0), the total power. S is never negative, and for real signals it is even.', 'White noise has the same S for all frequencies, written as N₀/2. This is the two-sided height, for positive and negative f. Its R is a delta function: two different moments have nothing in common.'] },
    { h: 'Noise through a filter', p: ['An LTI system multiplies each tone by |H(f)|. Power goes with the square, so S_Y(f) = |H(f)|² S_X(f). The phase does not matter. The mean is a tone with the frequency 0, so m_Y = H(0)m_X.', 'Example: N₀/2 = 5 × 10⁻⁹ W/Hz, an ideal low-pass with B = 2 MHz and the gain 3. The output power is 5 × 10⁻⁹ × 3² × (2 × 2 × 10⁶) = 0.18 W. The width is 2B, because the filter passes -B to B.'] },
    { h: 'Two useful results', p: ['An RC low-pass has |H|² = 1/(1 + (2πfRC)²). The area under this is 1/(2RC). So white noise gives the power N₀/2 × 1/(2RC) = N₀/(4RC).', 'If Gaussian noise enters an LTI system, the output is Gaussian again. For Gaussian values, uncorrelated means independent. For other distributions this is usually wrong.'] },
  ],
  words: [['random process', 'a signal that depends on chance'], ['autocorrelation R(τ)', 'how much a signal resembles itself after τ'], ['WSS', 'the mean is constant, and R depends only on τ'], ['power spectral density', 'power per Hz at each frequency'], ['white noise', 'the same power density at all frequencies'], ['N₀/2', 'the two-sided height of white noise']],
  ask: [['R(τ) = 7e^(-|τ|) + 9. What are the power and the size of the mean?', '16 and 3.'], ['A filter has the gain 2 at all frequencies. By which factor does the noise power grow?', 'By 4.'], ['Can R(0) = 3 and R(1) = 5 belong to one WSS process?', 'No. |R(τ)| is never larger than R(0).']],
},
ammod: {
  parts: [
    { h: 'Why speech is moved to high frequencies', p: ['An antenna works well if its length is comparable with the wavelength. A tone of 3 kHz has a wavelength of 100 km. And if all stations sent speech directly, they would all lie in the same range and disturb each other.', 'So each station takes a carrier, a cosine with its own high frequency f_c, and changes it in step with the message. This is called modulation. In amplitude modulation, AM, the height of the carrier is changed.'] },
    { h: 'The formula and the picture', p: ['For a message that is one tone: s(t) = A_c[1 + μ cos 2πf_m t] cos 2πf_c t. The bracket is the envelope, the line through the peaks. μ is the modulation index.', 'The envelope goes from A_c(1 - μ) to A_c(1 + μ). So μ = (A_max - A_min)/(A_max + A_min). Example: 14 V and 6 V give μ = 8/20 = 0.4, and A_c = 10 V.'] },
    { h: 'Sidebands', p: ['Use cos a cos b = ½cos(a + b) + ½cos(a - b). The signal consists of three tones: the carrier at f_c with the height A_c, and two sidebands at f_c ± f_m with the height μA_c/2 each.', 'A message with frequencies up to f_m fills f_c - f_m to f_c + f_m. So the bandwidth is 2f_m. Both sidebands contain the same information.'], pic: r`               carrier
                  |
      lower       |       upper
      sideband    |       sideband
        |         |         |
   -----+---------+---------+------ f
     f_c - f_m   f_c     f_c + f_m` },
    { h: 'Where does the power go?', p: ['A tone with the height A has the power A²/2 at 1 Ω. The carrier has P_c = A_c²/2. Each sideband has (μA_c/2)²/2 = P_c μ²/4. Together P = P_c(1 + μ²/2).', 'Only the sidebands carry the message. Their share is the efficiency μ²/(2 + μ²). Even with μ = 1 it is only 1/3.', 'Example: P_c = 2 kW and μ = 0.8. The total is 2 × 1.32 = 2.64 kW, each sideband has 0.32 kW, and the efficiency is 0.64/2.64 = 24%. The program checks P/P_c = 1.32.'], code: r`from math import cos, pi
n, mu, A = 1000, 0.8, 10
P = sum((A * (1 + mu * cos(2*pi*k/n))
           * cos(2*pi*50*k/n)) ** 2 for k in range(n)) / n
print(round(P, 3), round(P / (A * A / 2), 3))`, lang: 'py', out: '66.0 1.32\n' },
    { h: 'The cheap receiver', p: ['If μ ≤ 1, the envelope has the shape of the message. A diode charges a capacitor at each peak, and a resistor discharges it slowly. So the output follows the envelope. RC must be much longer than 1/f_c, so that the carrier is smoothed. It must be much shorter than 1/f_m, so that the message is not smoothed.', 'If μ > 1, the bracket becomes negative at times. The envelope is then |1 + μ cos …|, and the sound is distorted.'] },
    { h: 'Saving power and bandwidth', p: ['DSB-SC leaves out the carrier: s = m(t) cos 2πf_c t. All the power is useful. But the envelope is |m(t)|, so the cheap receiver fails. The receiver must multiply with a cosine of its own, with exactly the same frequency and phase. A phase error φ multiplies the output by cos φ.', 'SSB sends only one sideband and needs only the bandwidth f_m. VSB sends one sideband and a small rest of the other, because a perfectly sharp filter cannot be built.'] },
    { h: 'Several tones', p: ['The powers of different tones are added. So several modulation indices are combined as μ² = μ₁² + μ₂² + …. With 0.3 and 0.4, μ is 0.5 and not 0.7. The total power is then P_c(1 + 0.25/2) = 1.125P_c.'] },
  ],
  words: [['carrier', 'the high tone that transports the message'], ['envelope', 'the line through the peaks of the signal'], ['modulation index μ', 'how strongly the height is changed'], ['sideband', 'a copy of the message beside the carrier'], ['envelope detector', 'a diode, a capacitor and a resistor'], ['DSB-SC', 'both sidebands without the carrier'], ['SSB', 'only one sideband']],
  ask: [['P_c = 100 W and μ = 0.6. What is the total power?', '100 × 1.18 = 118 W.'], ['Speech up to 4 kHz is sent with AM and then with SSB. What are the bandwidths?', '8 kHz and 4 kHz.'], ['Why can an envelope detector not be used for DSB-SC?', 'The envelope is |m(t)|, so the sign of the message is lost.']],
},
fmmod: {
  parts: [
    { h: 'Hiding the message from noise', p: ['Noise and lightning mostly change the height of a radio signal. In AM the message is in the height, so the noise is heard. In frequency modulation, FM, the height is constant, and the message is in the frequency. The receiver can cut off all changes of the height.'] },
    { h: 'Frequency that changes', p: ['Write a signal as A_c cos θ(t). For a normal cosine θ = 2πf_c t, so f_c is the derivative of θ divided by 2π. We use this as the definition for every signal: f_i = (1/2π) dθ/dt, the instantaneous frequency.', 'In FM f_i = f_c + k_f m(t). In phase modulation, PM, the phase follows the message: θ = 2πf_c t + k_p m(t). Then f_i depends on the derivative of m.', 'The power is A_c²/2 in both cases, with or without a message.'], pic: r`   message   low        high       low

   FM wave   /\  /\  /\/\/\/\/\  /\  /\
               \/  \/             \/  \/
             slow       fast      slow` },
    { h: 'Deviation and index', p: ['The frequency deviation Δf is the largest shift from f_c. In FM Δf = k_f × (peak of m). For a tone with f_m, the modulation index is β = Δf/f_m.', 'Then the signal is A_c cos(2πf_c t + β sin 2πf_m t). Check: the derivative of the second term divided by 2π is βf_m cos 2πf_m t, so the largest shift is βf_m = Δf.', 'Example: cos(2π × 10⁶ t + 6 sin(2π × 500t)). f_m = 500 Hz, β = 6, Δf = 3 kHz.'] },
    { h: 'The bandwidth', p: ['If Δf is large and the message slow, the frequency moves between f_c - Δf and f_c + Δf. This needs about 2Δf. If Δf is very small, FM looks like AM and needs 2f_m. Carson joined both cases: B = 2(Δf + f_m).', 'In the example B = 2(3 + 0.5) = 7 kHz. In fact there are lines at f_c ± nf_m for all n, but the far ones are tiny. The program adds the power of the lines inside the Carson bandwidth for β = 5, up to n = 6. It finds more than 99%.'], code: r`from math import cos, sin, pi
def J(n, b, N=2000):        # height of line n
    return sum(cos(n*x - b*sin(x)) for x in
               (pi * (k + 0.5) / N for k in range(N))) / N
b = 5
p = J(0, b)**2 + 2 * sum(J(n, b)**2 for n in range(1, 7))
print(round(p, 3))`, lang: 'py', out: '0.994\n' },
    { h: 'FM and PM compared', p: ['Double f_m and keep the height of the message. In FM Δf stays, because it depends only on the height. So β halves. In PM the peak phase β = k_p × peak stays, and Δf = βf_m doubles.', 'A frequency multiplier by n multiplies f_c, Δf and β by n. f_m stays. So a small deviation can be made first and enlarged afterwards.'] },
    { h: 'The superheterodyne receiver', p: ['A sharp filter that can be tuned to every station is hard to build. So the receiver shifts the wanted station to one fixed frequency f_IF, the intermediate frequency. For this it multiplies the input with its own tone f_LO = f_c + f_IF. The difference is always f_IF, and all sharp filters work there.', 'But a station at f_LO + f_IF = f_c + 2f_IF also has the distance f_IF from f_LO. This is the image frequency. It must be removed by a simple filter before the multiplication.', 'Example: f_c = 800 kHz and f_IF = 455 kHz. f_LO = 1255 kHz, and the image is 1710 kHz.'] },
    { h: 'Bandwidth buys quality', p: ['A larger β needs more bandwidth, but it makes the received message stronger compared with the noise. Above a certain signal strength, the threshold, the quality grows with β². Below it FM becomes useless suddenly.', 'In FM the noise is strongest at high tones. So these are raised before sending (pre-emphasis) and lowered again in the receiver (de-emphasis). The noise is lowered with them.'] },
  ],
  words: [['instantaneous frequency', 'the derivative of the phase divided by 2π'], ['deviation Δf', 'the largest shift of the frequency'], ['β', 'Δf/f_m for one tone'], ['Carson’s rule', 'B = 2(Δf + f_m)'], ['PM', 'the phase follows the message'], ['intermediate frequency', 'the fixed frequency inside a receiver'], ['image frequency', 'an unwanted station at f_c + 2f_IF']],
  ask: [['Δf = 12 kHz and f_m = 3 kHz. What are β and the bandwidth?', '4 and 30 kHz.'], ['An FM signal has the height 6 V. What is its power at 1 Ω?', '18 W, with any message.'], ['f_c = 100 MHz and f_IF = 10.7 MHz, with f_LO above. What is the image frequency?', '121.4 MHz.']],
},
infotheory: {
  parts: [
    { h: 'Two limits', p: ['How small can a file become without losing anything? How many bits per second can a noisy line carry without errors? In 1948 Claude Shannon gave exact answers to both. For this he first had to say what information is.'] },
    { h: 'Information and entropy', p: ['An event that we expect tells us little, and a rare event tells us much. Two independent events should give the sum of their informations, while their probabilities are multiplied. The logarithm does this: information = -log₂ p, in bits. p = 1/2 gives 1 bit, and p = 1/8 gives 3 bits.', 'The entropy H = -Σ pᵢ log₂ pᵢ is the average information per symbol of a source. For M equally likely symbols it is log₂ M, and this is the largest possible value.'] },
    { h: 'The limit for codes', p: ['A prefix code gives each symbol a code word, and no word is the beginning of another one. Then the receiver always knows where a word ends. The average length is L = Σ pᵢlᵢ. Shannon showed that L can never be smaller than H.', 'Prefix codes exist exactly if the lengths satisfy Σ 2^(-lᵢ) ≤ 1, the condition of Kraft. The lengths 1, 2, 2 are possible. The lengths 1, 1, 2 are not, because the sum is 1.25.'] },
    { h: 'Huffman coding', p: ['Huffman found the best prefix code. Join the two rarest symbols to one new symbol with the sum of their probabilities. Repeat until one is left. Then give 0 and 1 to the two branches at each joint.', 'Example: 0.5, 0.2, 0.2, 0.1. Join 0.1 + 0.2 = 0.3, then 0.3 + 0.2 = 0.5, then 1. The average length is the sum of all joints: 0.3 + 0.5 + 1 = 1.8 bits. H = 1.76 bits, so the efficiency H/L is 98%.'], pic: r`   0.5 ----------------------0--+
   0.2 --------------0--+       |--- 1
   0.2 -----0--+        |--1----+
               |--1-----+
   0.1 -----1--+
   codes: 0, 10, 110, 111`, code: r`from math import log2
p, l = [0.5, 0.2, 0.2, 0.1], [1, 2, 3, 3]
H = -sum(x * log2(x) for x in p)
L = sum(x * n for x, n in zip(p, l))
print(round(H, 2), round(L, 2), round(H / L, 2))`, lang: 'py', out: '1.76 1.8 0.98\n' },
    { h: 'Information through a channel', p: ['X is sent and Y is received. H(X) is the uncertainty about X before, and H(X | Y) the uncertainty that is left after seeing Y. The difference is what the channel has told us: I(X; Y) = H(X) - H(X | Y), the mutual information. It is also H(X) + H(Y) - H(X, Y).', 'The capacity C is the largest I over all distributions of X. The binary symmetric channel turns each bit round with the probability p. Its capacity is 1 - H(p), with H(p) = -p log₂ p - (1 - p) log₂(1 - p). For p = 0.11 it is 0.5 bit per use. For p = 0.5 it is 0: the output is pure chance.'] },
    { h: 'The Shannon-Hartley formula', p: ['For a channel with the bandwidth B and Gaussian white noise: C = B log₂(1 + S/N) bits per second. S/N is a ratio of powers, not a value in dB. 30 dB means 1000.', 'Example: B = 4 MHz and S/N = 15 give 4 × log₂ 16 = 16 Mbit/s. To reach 28 Mbit/s, log₂(1 + S/N) must be 7, so S/N = 127. That is more than 8 times the power for less than twice the speed. Bandwidth is worth more than power.'] },
    { h: 'What the theorem promises', p: ['Below C there are codes with as few errors as we wish. Above C no code can do this. The theorem does not say how to find the codes, and this took many decades.', 'More bandwidth also lets in more noise, N = N₀B. So for B → ∞ the capacity does not grow without limit but tends to S/(N₀ ln 2) = 1.44 S/N₀.'] },
  ],
  words: [['entropy H', 'average information per symbol in bits'], ['prefix code', 'no code word is the beginning of another'], ['Huffman code', 'the best prefix code for given probabilities'], ['mutual information', 'what Y tells about X'], ['capacity C', 'the highest rate with as few errors as wished'], ['binary symmetric channel', 'turns each bit round with the probability p'], ['S/N', 'signal power divided by noise power']],
  ask: [['What is the entropy of 32 equally likely symbols?', '5 bits.'], ['B = 1 MHz and S/N = 63. What is the capacity?', '6 Mbit/s.'], ['Is there a binary prefix code with the lengths 2, 2, 2, 3, 3?', 'Yes: 3/4 + 2/8 = 1.']],
},
pcm: {
  parts: [
    { h: 'From a voltage to bits', p: ['Speech is a voltage that changes continuously. A digital network carries only 0 and 1. Pulse code modulation, PCM, translates one into the other in three steps: take samples, round each sample to one of a few allowed levels, and write the number of the level in binary.', 'Bits have a great advantage. A noisy 0 or 1 can be recognised and sent again as a clean one, so noise does not add up over a long distance.'] },
    { h: 'Sampling and bit rate', p: ['If the highest frequency is f_m, the sampling theorem asks for at least f_s = 2f_m samples per second. With n bits per sample there are L = 2ⁿ levels, and the bit rate is R_b = n f_s.', 'Example: a signal up to 6 kHz, sampled at the lowest allowed rate with 10 bits, gives 12,000 × 10 = 120 kbit/s. With ideal pulses this needs a bandwidth of at least R_b/2 = 60 kHz. The signal itself needed only 6 kHz. This is the price for the clean transmission.'] },
    { h: 'The rounding error', p: ['The range from V_min to V_max is divided into L steps of the width Δ = (V_max - V_min)/L. Rounding makes an error of at most Δ/2. It can be treated as random and equally likely between -Δ/2 and Δ/2. The mean of e² is then (1/Δ)∫e² de = Δ²/12. This is called quantisation noise.', 'One more bit halves Δ, so the noise power falls to a quarter. That is 6 dB for each bit.'], pic: r`   level
    11  |         ____
        |        /    \        Δ = height
    10  |----.--/------\---        of a step
        |   ___/        \
    01  |--/-------------\-
        | /               \
    00  +-----------------------> t` },
    { h: 'Signal to noise', p: ['A sine wave that fills the whole range has the peak V, with Δ = 2V/L. Its power is V²/2. So S/N = (V²/2)/(Δ²/12) = 1.5L². In dB this is 6.02n + 1.76.', 'The program rounds a real sine wave and compares. The more bits, the better the formula fits. For other signals use Δ²/12 directly.'], code: r`from math import sin, log10, floor
for n in [4, 8]:
    step = 2 / 2**n; S = N = 0
    for k in range(20000):
        x = 0.99999 * sin(k * 0.1234567)
        q = (floor(x / step) + 0.5) * step
        S += x * x; N += (x - q)**2
    print(n, round(10 * log10(S / N), 1), round(6.02*n + 1.76, 1))`, lang: 'py', out: '4 25.3 25.8\n8 49.8 49.9\n' },
    { h: 'Quiet voices: companding', p: ['With equal steps a quiet voice uses only a few levels, so its S/N is poor. Companding uses small steps for small values and large steps for large values. Then quiet and loud speech have nearly the same S/N. Telephone networks use two standard curves, the μ-law and the A-law.'] },
    { h: 'Sending only the change', p: ['Neighbouring samples are similar. DPCM guesses the next sample from the earlier ones and sends only the difference. This is small, so fewer bits are enough.', 'Delta modulation goes to the limit: one bit per sample, one step Δ up or down. The output can climb at most Δ f_s volts per second. For A cos 2πf_m t the largest slope is 2πf_m A, so we need Δf_s ≥ 2πf_m A. Otherwise there is slope overload. If Δ is too large, the output jumps around a constant signal. This is granular noise.', 'Example: 3 cos(2π × 500t) with 40,000 samples per second needs Δ ≥ 9425/40,000 = 0.236 V.'] },
    { h: 'Many signals on one line', p: ['In time division, TDM, the signals take turns. One round is a frame. N signals give N × n × f_s bits per second, plus some bits that mark the beginning of the frame. In frequency division, FDM, each signal gets its own frequency band for all the time.', 'Example: 30 speech signals with 8 bits and 8000 samples per second need 1920 kbit/s. The European system E1 adds two more slots for control, which gives 32 × 64 = 2048 kbit/s.'] },
  ],
  words: [['quantise', 'round to one of the allowed levels'], ['step size Δ', 'the distance between two levels'], ['quantisation noise', 'the rounding error, with the power Δ²/12'], ['companding', 'small steps for small values, large steps for large ones'], ['DPCM', 'sends the difference to a guessed value'], ['delta modulation', 'one bit per sample: up or down'], ['TDM', 'several signals take turns on one line']],
  ask: [['A range of 10 V is divided with 3 bits. What is the step size?', '10/8 = 1.25 V.'], ['By how many dB does the S/N improve with two more bits?', 'About 12 dB.'], ['5 signals with 10,000 samples per second and 6 bits share a line. What is the bit rate?', '300 kbit/s, without extra bits.']],
},
digimod: {
  parts: [
    { h: 'Bits on a radio wave', p: ['A radio channel carries waves and not bits. So the transmitter chooses between a few agreed waves, and each choice stands for some bits. One such wave is called a symbol. The receiver must only decide which of the agreed waves it was.', 'The choice can change the height (ASK), the frequency (FSK) or the phase (PSK). QAM changes height and phase together.'] },
    { h: 'The constellation', p: ['Every wave with a fixed frequency can be written as x cos ωt - y sin ωt. So a symbol is a point (x, y) in a plane. The map of all points is the constellation. The square of the distance from 0 to a point is the energy of this symbol (with suitable units).', 'Noise moves the received point a little. The receiver takes the nearest point of the map. So the smallest distance d between two points decides how often errors happen.'], pic: r`      BPSK            QPSK          16-QAM

                                   o  o  o  o
                     o | o         o  o  o  o
   --o---+---o--    ---+---
                     o | o         o  o  o  o
                                   o  o  o  o
      1 bit          2 bits          4 bits` },
    { h: 'Bits per symbol and bandwidth', p: ['M points can stand for log₂ M bits. So the symbol rate is R_s = R_b/log₂ M. Without a carrier, ideal pulses need the bandwidth R_s/2. Real pulses need the factor (1 + α) more, where the roll-off α is between 0 and 1. With a carrier both sidebands appear, so B = R_s(1 + α).', 'Example: 12 Mbit/s with 64-QAM and α = 0.25. log₂ 64 = 6, so R_s = 2 million symbols per second and B = 2.5 MHz.'] },
    { h: 'Why not always more points?', p: ['More points in the same area lie nearer to each other. To keep the distance d, the map must grow, and this costs energy. Compare QPSK with points (±1, ±1) and 16-QAM with coordinates ±1 and ±3. Both have d = 2. The program finds the mean energies 2 and 10.', 'Per bit this is 2/2 = 1 and 10/4 = 2.5. So 16-QAM needs 2.5 times the energy per bit for the same distance, and in return half the bandwidth.'], code: r`def energy(levels):
    p = [(x, y) for x in levels for y in levels]
    return sum(x*x + y*y for x, y in p) / len(p)
print(energy([-1, 1]), energy([-3, -1, 1, 3]))`, lang: 'py', out: '2.0 10.0\n' },
    { h: 'BPSK, QPSK, FSK, OOK', p: ['BPSK has two points at ±√E_b, where E_b is the energy per bit. So d = 2√E_b. QPSK has two bits per symbol, and its neighbours also have the distance 2√E_b. So it has the same errors per bit as BPSK in half the bandwidth.', 'In coherent FSK the two waves are perpendicular: the points are (√E_b, 0) and (0, √E_b), with d = √(2E_b). On-off keying, OOK, has the points 0 and √(2E_b), because the mean energy must be E_b. So d is √(2E_b) too. Both need twice the energy of BPSK.'] },
    { h: 'Pulses that do not disturb each other', p: ['A pulse in a narrow channel becomes long and runs into the next one. This is intersymbol interference, ISI. Nyquist found the way out: the pulse may be long, but it must be exactly 0 at the sampling times of all other symbols.', 'The sinc pulse does this with the smallest bandwidth, R_s/2. But it dies out slowly, so small timing errors hurt. The raised cosine pulse dies out faster and needs (1 + α) times the bandwidth.'] },
    { h: 'Small tricks', p: ['Gray code: neighbouring points differ in only one bit. Most errors go to a neighbour, so they cost one bit only.', 'DPSK sends the change of the phase. Then the receiver needs no exact carrier. MSK is an FSK with the smallest possible frequency distance, 1/(2T_b), and with a phase that never jumps. So it disturbs the neighbouring channels little. The eye diagram lays many symbols over each other. An open eye means little ISI.'] },
  ],
  words: [['symbol', 'one of the agreed waves'], ['constellation', 'the map of all symbols as points'], ['symbol rate R_s', 'symbols per second, R_b/log₂ M'], ['roll-off α', 'the extra bandwidth of a real pulse'], ['ISI', 'one symbol disturbs the next ones'], ['Gray code', 'neighbours differ in one bit'], ['QAM', 'changes height and phase together']],
  ask: [['How many bits does a symbol of 256-QAM carry?', '8.'], ['8 Mbit/s with 16-QAM and α = 0.5. What is the bandwidth with a carrier?', 'R_s = 2 million, so 3 MHz.'], ['Which has the larger distance for the same E_b, BPSK or coherent FSK?', 'BPSK, 2√E_b against √(2E_b).']],
},
detection: {
  parts: [
    { h: 'One question per bit', p: ['The receiver gets a pulse hidden in noise and must answer one question: 0 or 1? Two things are needed. First a filter that makes the pulse stand out from the noise as much as possible. Then a limit for the decision.'] },
    { h: 'The matched filter', p: ['White noise contains all frequencies equally. A filter should let through the frequencies where the pulse is strong and block the others. The best filter has the impulse response h(t) = s(T - t). This is the pulse itself, turned round in time. T is the length of the pulse.', 'At the time T its output is ∫s(t)² dt = E, the energy of the pulse. All parts of the pulse have added up at this moment. The signal-to-noise ratio there is 2E/N₀. N₀/2 is the height of the noise spectrum. The shape of the pulse does not matter, only its energy.', 'Example: s(t) = 3 V for 4 s, and N₀ = 8. E = 9 × 4 = 36, so the ratio is 72/8 = 9.'], pic: r`   pulse s(t)       h(t) = s(T - t)     output
       /|               |\                 .
      / |               | \               / \
     /  |               |  \             /   \
   -+---+--           --+---+--     ----+--+--+--
    0   T               0   T           0  T  2T` },
    { h: 'The decision', p: ['After the filter there is a number r = point + noise. The noise is normal with the mean 0 and σ² = N₀/2. If both bits are equally likely, choose the nearer point. So the limit is in the middle between both points.', 'If the points have the distance d, an error happens when the noise is larger than d/2 in the wrong direction. Q(x) is the probability that a standard normal value exceeds x. So the error probability is Q(d/(2σ)).'] },
    { h: 'Errors of BPSK and FSK', p: ['BPSK: d = 2√E_b. So d/(2σ) = √E_b/√(N₀/2) = √(2E_b/N₀), and P_b = Q(√(2E_b/N₀)). QPSK has the same result per bit.', 'Coherent FSK and OOK: d = √(2E_b), so P_b = Q(√(E_b/N₀)). They need twice the energy, 3 dB more, for the same error rate.', 'Example: BPSK with E_b/N₀ = 4.5 gives Q(3) = 0.00135, about one wrong bit in 740.'] },
    { h: 'If the bits are not equally likely', p: ['Assume that 1 is rare. Then a doubtful value is more probably a 0, and the limit should move towards the point of 1. The MAP rule chooses the bit that is more likely after r has been seen. For the points a > b the limit is (a + b)/2 + (σ²/(a - b)) ln(P(b)/P(a)).', 'Example: the points are +1 with the probability 0.1 and -1 with 0.9, σ² = 0.25. The limit is 0 + (0.25/2) ln 9 = 0.275. The program compares the error rates: 2.3% with the middle, and 1.2% with MAP.'], code: r`from math import erfc, sqrt, log
Q = lambda x: erfc(x / sqrt(2)) / 2
s = 0.5
def error(limit):        # +1 has 0.1, -1 has 0.9
    return 0.1 * Q((1 - limit)/s) + 0.9 * Q((1 + limit)/s)
L = s*s / 2 * log(9)
print(round(L, 3), round(error(0), 4), round(error(L), 4))`, lang: 'py', out: '0.275 0.0228 0.0122\n' },
    { h: 'Without an exact carrier', p: ['Coherent receivers need a local wave with exactly the right phase. Simpler receivers do without it and pay with more errors. Non-coherent FSK has ½e^(-E_b/(2N₀)), and DPSK has ½e^(-E_b/N₀).', 'DPSK with E_b/N₀ = 7 gives ½e^(-7) = 0.00046.'] },
    { h: 'More than two points', p: ['With many points an exact formula is often difficult. The union bound helps: the error probability of a symbol is at most the sum of Q(d/(2σ)) over all other points. Q falls so quickly that only the nearest points count.'] },
  ],
  words: [['matched filter', 'its impulse response is the pulse turned round in time'], ['E_b', 'energy per bit'], ['N₀/2', 'the height of the noise spectrum, equal to σ²'], ['Q(x)', 'probability that a standard normal value exceeds x'], ['ML rule', 'choose the nearest point'], ['MAP rule', 'also uses the probabilities of the bits'], ['union bound', 'the sum over all other points, an upper limit']],
  ask: [['A pulse has E = 10, and N₀ = 4. What is the best signal-to-noise ratio?', '2 × 10/4 = 5.'], ['The points are 0 and 4 V, with σ = 0.8 V. What is the error rate as Q(x)?', 'Q(2/0.8) = Q(2.5).'], ['The bit 0 is more likely than 1. In which direction does the limit move?', 'Towards the point of 1.']],
},
coding: {
  parts: [
    { h: 'Repairing without asking again', p: ['A space probe cannot send a picture again because one bit was wrong. So some extra bits are sent, chosen so that errors can be found or even repaired. The simplest way is to send each bit three times and take the majority. But then only one third of the bits is useful. Good codes do it with much less.'] },
    { h: 'Distance', p: ['An (n, k) code turns k message bits into n bits. The rate is k/n. Of the 2ⁿ possible words only 2ᵏ are code words.', 'The Hamming distance of two words is the number of places where they differ. Let d be the smallest distance between two code words. If up to d - 1 bits are wrong, the result cannot be another code word, so the error is found.', 'To repair, take the nearest code word. This is right if the number of errors t satisfies 2t < d, because then no other code word is as near. So t = (d - 1)/2, rounded down.'], pic: r`   d = 3:   A ---- . ---- . ---- B

            1 error at A: still nearer to A
            2 errors:     found, but the nearest
                          word is the wrong one` },
    { h: 'Linear codes', p: ['All sums are made without carry: 1 + 1 = 0, the XOR operation. A code is linear if the sum of two code words is again a code word. The distance of two words is the number of ones in their sum. So d is the smallest number of ones in a code word other than 0.', 'The generator matrix G makes the words: c = mG. The check matrix H tests them: cHᵀ = 0 for every code word.'] },
    { h: 'The Hamming code', p: ['With r check bits we can build 2ʳ different check results. One must mean "no error", and the others can name the wrong place. So n = 2ʳ - 1 bits are possible, with k = n - r message bits. Examples are (7, 4) and (15, 11). d = 3, so one error is repaired.', 'In the version below, bits 1, 2 and 4 are check bits. The XOR of the numbers of all places with a 1 is 0 for a code word. If one bit changes, this XOR becomes exactly the number of this bit. The result is called the syndrome.'], code: r`def syndrome(w):                # w[0] is bit 1
    s = 0
    for place, bit in enumerate(w, 1):
        if bit: s ^= place
    return s
c = [0, 1, 1, 0, 0, 1, 1]       # message 1011 at 3, 5, 6, 7
print(syndrome(c))
c[5] ^= 1                       # bit 6 goes wrong
print(syndrome(c))`, lang: 'py', out: '0\n6\n' },
    { h: 'How many check bits are needed?', p: ['To repair one error, the check results must name n places and the case "no error": 2ʳ ≥ n + 1 = k + r + 1. For k = 12, r = 4 gives 16 < 17, not enough. So r = 5.', 'For t errors the same count gives the Hamming bound: 2^(n - k) ≥ sum of C(n, i) for i = 0 to t.', 'Warning: if two bits are wrong, a Hamming code points to a third one and makes it worse. It can find two errors only if it does not try to repair.'] },
    { h: 'CRC', p: ['Networks usually only find errors and ask for the data again. The generator is an agreed bit pattern with r + 1 bits. Write r zeros behind the message and divide by the generator with XOR. The rest, r bits long, replaces the zeros. Now the sent word can be divided without a rest, and the receiver tests this.', 'Example: message 1001, generator 1101. 1001000 → 0100000 → 0010100 → 0001110 → 0000011. The rest is 011, so 1001011 is sent.', 'A suitable CRC with r bits finds every burst of errors that is at most r bits long.'] },
    { h: 'Codes with memory', p: ['In a convolutional code each output depends on the present bit and on some earlier ones. The receiver looks for the most probable path through all possible states. The Viterbi algorithm does this: at each state it keeps only the best path so far. This is dynamic programming.'] },
  ],
  words: [['code word', 'one of the allowed words'], ['Hamming distance', 'number of places where two words differ'], ['rate k/n', 'the share of useful bits'], ['linear code', 'the sum of two code words is a code word'], ['syndrome', 'the check result that points to the error'], ['CRC', 'the rest of a division with XOR'], ['burst', 'several errors close together']],
  ask: [['A code has d = 5. How many errors can it repair?', '2.'], ['A linear code has the words 0000, 1101, 0111 and 1010. What is d?', '2, the number of ones in 1010.'], ['A Hamming code has r = 4 check bits. What are n and k?', '15 and 11.']],
},
};
