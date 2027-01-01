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
};
