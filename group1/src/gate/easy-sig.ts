import type { Easy } from './easy';
const r = String.raw;
export const EASY_SIG: Record<string, Easy> = {
lti: {
  parts: [
    { h: 'Signals and systems', p: ['A signal is a function of time, such as the voltage of a microphone. We write x(t) if time is continuous, and x[n] for a list of values with the numbers n = 0, 1, 2, ... A system turns an input signal x into an output signal y. A room turns the sound of a speaker into the sound at your ear.', 'Most questions are about a special class of systems. For them one single measurement is enough to predict every output.'] },
    { h: 'Linear and time-invariant', p: ['Linear: if x₁ gives y₁ and x₂ gives y₂, then ax₁ + bx₂ gives ay₁ + by₂. In particular, the input 0 gives the output 0. So y = x + 1 is not linear, and y = x² is not linear either.', 'Time-invariant: if the input comes later by t₀, the output is the same but later by t₀. y(t) = t x(t) is linear but not time-invariant, because the factor t does not move with the input.', 'A system with both properties is called LTI.'] },
    { h: 'The impulse response', p: ['In discrete time, δ[n] is 1 at n = 0 and 0 elsewhere. The output for this input is called the impulse response h[n].', 'Every signal is a sum of such pulses: x[n] = Σ x[k] δ[n - k]. Since the system is time-invariant, δ[n - k] gives h[n - k]. Since it is linear, the sum gives y[n] = Σ x[k] h[n - k]. This is the convolution y = x * h.', 'In continuous time, δ(t) is an ideal pulse with the width 0 and the area 1. The sum becomes an integral: y(t) = ∫ x(τ) h(t - τ) dτ.'] },
    { h: 'Computing a convolution', p: ['Each input value starts its own copy of h. Shift the copies and add them. For x = (1, 2, 3) and h = (2, 1) the picture shows the three copies. The result is (2, 5, 8, 3).', 'Lists with M and N values give M + N - 1 values. And the sum of y is the product of the two sums: 18 = 6 × 3. Use this as a check.'], pic: r`   n         0   1   2   3
   1 * h     2   1
   2 * h         4   2
   3 * h             6   3
   sum       2   5   8   3`, code: r`x, h = [1, 2, 3], [2, 1]
y = [0] * (len(x) + len(h) - 1)
for k in range(len(x)):
    for m in range(len(h)):
        y[k + m] += x[k] * h[m]
print(y, sum(y) == sum(x) * sum(h))`, lang: 'py', out: '[2, 5, 8, 3] True\n' },
    { h: 'Causal and stable', p: ['A system is causal if the output at each moment depends only on present and past inputs. For an LTI system this means h = 0 for negative time.', 'It is stable if every bounded input gives a bounded output. For an LTI system this means that ∫|h(t)| dt or Σ|h[n]| is finite. Then |y| is at most the largest |x| times this number.', 'The two are independent. h(t) = eᵗ for t ≥ 0 is causal but not stable. h(t) = e^(2t) for t < 0 is stable, with the area 1/2, but not causal.'] },
    { h: 'Step response and connections', p: ['If the input is 1 from t = 0 on, the output is the integral of h from 0 to t. So h is the derivative of the step response. For h(t) = 3e^(-t) the step response is 3(1 - e^(-t)), and it comes to 3.', 'Two systems one after the other have the impulse response h₁ * h₂, and the order does not matter. Two systems in parallel, whose outputs are added, have h₁ + h₂.', 'x * δ = x, and x(t) * δ(t - a) = x(t - a). So a delay is a convolution with a shifted pulse.'] },
  ],
  words: [['LTI', 'linear and time-invariant'], ['impulse response h', 'the output for a single pulse'], ['convolution', 'adding shifted copies of h, weighted with x'], ['causal', 'does not use the future'], ['stable', 'bounded input gives bounded output'], ['step response', 'the output for an input that jumps from 0 to 1']],
  ask: [['Is y(t) = 5x(t) + 2 linear?', 'No. The input 0 gives 2.'], ['What is (1, 1) * (1, 3)?', '(1, 4, 3).'], ['h[n] = 2ⁿ for n ≥ 0. Is the system causal, and is it stable?', 'Causal, but not stable, because the sum of |h| is infinite.']],
},
fourierseries: {
  parts: [
    { h: 'Why sine waves?', p: ['If a wave e^(jωt) enters an LTI system, the same wave comes out, multiplied by a constant. Only its size and phase change, not its shape. No other kind of periodic signal has this property in general.', 'So if we can write a signal as a sum of such waves, we can treat each of them separately and add the results. Fourier showed that practically every periodic signal can be written in this way.'] },
    { h: 'The series', p: ['Let x repeat after the period T. Its basic angular frequency is ω₀ = 2π/T. Then x(t) = a₀ + Σ (aₙ cos nω₀t + bₙ sin nω₀t), summed over n = 1, 2, 3, ... The waves with n ≥ 2 are called harmonics.', 'With e^(jθ) = cos θ + j sin θ there is a shorter form: x(t) = Σ cₙ e^(jnω₀t), summed over all whole n, also negative ones. For n > 0, cₙ = (aₙ - jbₙ)/2. For a real signal, c₋ₙ is the complex conjugate of cₙ.', 'If a signal is already a sum of waves, just read the values. ω₀ is the largest number of which all frequencies are multiples. For cos 4t + sin 6t it is 2.'] },
    { h: 'Finding the coefficients', p: ['How do we get one cₙ out of the sum? Multiply x by e^(-jnω₀t) and take the average over one period. A term with k ≠ n becomes cₖ e^(j(k - n)ω₀t). It goes round the circle a whole number of times, and its average is 0. The term with k = n becomes cₙ.', 'So cₙ = (1/T) ∫ x(t) e^(-jnω₀t) dt over one period. In the same way a₀ is the average of x, aₙ = (2/T) ∫ x cos nω₀t dt and bₙ = (2/T) ∫ x sin nω₀t dt.'] },
    { h: 'Example: the square wave', p: ['Let x be A in the first half of the period and -A in the second. The average is 0. Then bₙ = (2A/T) × 2 ∫ sin nω₀t dt from 0 to T/2 = 2A(1 - cos nπ)/(nπ). For odd n this is 4A/(nπ), and for even n it is 0. All aₙ are 0.', 'So x = (4A/π)(sin ω₀t + sin(3ω₀t)/3 + sin(5ω₀t)/5 + ...). The program adds more and more terms in the middle of the upper half, where x = 1. The sum comes closer to 1.', 'Near a jump, an overshoot of about 9% of the jump always remains. It becomes narrower but not lower. This is the Gibbs effect.'], code: r`from math import pi, sin
for terms in [1, 2, 3, 100]:
    s = 0
    for k in range(terms):
        n = 2 * k + 1
        s += 4 / (n * pi) * sin(n * pi / 2)
    print(terms, round(s, 3))`, lang: 'py', out: '1 1.273\n2 0.849\n3 1.103\n100 0.997\n' },
    { h: 'Symmetry saves work', p: ['If x(-t) = x(t), x is even, and there are only cosines and a₀. If x(-t) = -x(t), x is odd, and there are only sines.', 'If x(t + T/2) = -x(t), the second half is the negative of the first. This is called half-wave symmetry. Then only odd n appear, as in the square wave.'] },
    { h: 'Power', p: ['The average power of x is the average of x². When the sum is squared, all mixed products have the average 0. So the powers of the parts add up: P = Σ|cₙ|² = a₀² + ½ Σ(aₙ² + bₙ²). This is the theorem of Parseval.', 'Example: x = 2 + 3 cos 2t + 4 sin 6t has the power 4 + 9/2 + 16/2 = 16.5. The factor ½ comes from the average of cos².'] },
    { h: 'Smooth means quickly falling', p: ['If x has jumps, the coefficients fall like 1/n. If x is continuous but has corners, such as a triangle wave, they fall like 1/n². So a smoother signal needs fewer harmonics.', 'A delay by t₀ multiplies cₙ by e^(-jnω₀t₀). This has the size 1, so only the phases change.'] },
  ],
  words: [['period T', 'the time after which the signal repeats'], ['ω₀', '2π/T, the basic angular frequency'], ['harmonic', 'a wave with a multiple of ω₀'], ['cₙ', 'size and phase of the wave with nω₀'], ['half-wave symmetry', 'x(t + T/2) = -x(t)'], ['Parseval', 'the powers of the parts add up'], ['Gibbs effect', 'the overshoot near a jump']],
  ask: [['What is ω₀ of cos 10t + cos 15t?', '5 rad/s.'], ['What is the average power of 1 + 4 cos 3t?', '1 + 16/2 = 9.'], ['A signal is odd. Which terms can its series have?', 'Only sines.']],
},
fouriertransform: {
  parts: [
    { h: 'From periodic to single events', p: ['The Fourier series needs a signal that repeats. A single clap does not repeat. Think of it as a signal with a very long period T. The frequencies n/T then lie closer and closer together, and in the limit they fill the whole line. The sum becomes an integral.', 'So a single signal contains a continuous range of frequencies, and X(f) says how much of each.'] },
    { h: 'The definition', p: ['X(f) = ∫ x(t) e^(-j2πft) dt over all t. Back: x(t) = ∫ X(f) e^(j2πft) df over all f. Here f is in hertz. With ω = 2πf, a factor 1/(2π) stands before the integral back.', 'Two values are easy. At f = 0 the exponential is 1, so X(0) is the area under x(t). In the same way x(0) is the area under X(f). Many questions need only this.'] },
    { h: 'The pulse', p: ['Let x be A for |t| < T/2 and 0 elsewhere. The integral gives X(f) = A sin(πfT)/(πf) = AT sinc(fT), with sinc(u) = sin(πu)/(πu). The height at 0 is the area AT, and the first zero is at f = 1/T.', 'So a short pulse has a wide spectrum, and a long pulse a narrow one. No signal can be short in both.', 'The program computes the integral with many small steps for A = 2, T = 0.5 and f = 1, and compares it with the formula.'], code: r`from math import pi, cos, sin
A, T, f, n = 2, 0.5, 1, 1000
dt = T / n
total = 0
for k in range(n):
    t = -T / 2 + (k + 0.5) * dt
    total += A * cos(2 * pi * f * t) * dt
print(round(total, 4))
print(round(A * sin(pi * f * T) / (pi * f), 4))`, lang: 'py', out: '0.6366\n0.6366\n' },
    { h: 'Delay and scaling', p: ['If x is delayed by t₀, put u = t - t₀ into the integral. The result is X(f) e^(-j2πft₀). The new factor has the size 1. So a delay changes only the phase: the same frequencies are there, but later.', 'If a recording is played a times as fast, x(at), the spectrum becomes X(f/a)/|a|. It is a times as wide, and lower, because the area under x has become smaller.'] },
    { h: 'Convolution and modulation', p: ['The most important rule: convolution in time becomes multiplication in frequency. Y(f) = X(f) H(f). That is why filters are described in frequency. And a product in time becomes a convolution in frequency.', 'Multiply x by cos 2πf_c t. The cosine consists of two exponentials with the factor ½ each, so the spectrum is moved to both sides: ½[X(f - f_c) + X(f + f_c)]. Radio uses this to move speech to a high frequency.'], pic: r`      X(f)            times cos 2 pi fc t
       /\             /\         /\   half
      /  \           /  \       /  \  height
   --+-+--+--     --+-+--+--+--+-+--+--
       0             -fc    0    fc` },
    { h: 'Energy', p: ['The energy ∫|x(t)|² dt is the same as ∫|X(f)|² df. This is the theorem of Parseval. Use the side on which the integral is easier.', 'Example: what is the energy of x(t) = 2 sinc(2t)? Its spectrum is a box with the height 1 from -1 to 1 Hz. So the energy is 1² × 2 = 2. The integral of sinc² in time would be difficult.'] },
    { h: 'A table and symmetry', p: ['δ(t) ↔ 1, and the constant 1 ↔ δ(f). e^(-at) for t ≥ 0 with a > 0 ↔ 1/(a + j2πf). The derivative x′(t) ↔ j2πf X(f). A box convolved with an equal box is a triangle, so a triangle has the spectrum sinc², up to a factor.', 'For a real signal |X(f)| is even. If x is real and even, X is real and even too.'] },
  ],
  words: [['spectrum X(f)', 'how much of each frequency is in the signal'], ['sinc(u)', 'sin(πu)/(πu)'], ['modulation', 'multiplying by a wave to move the spectrum'], ['energy', 'the integral of |x|²'], ['phase', 'the angle of X(f), which contains the timing'], ['↔', 'signal and spectrum that belong together']],
  ask: [['A pulse has the height 4 and the width 3 s. What is X(0)?', 'The area, 12.'], ['A pulse is 2 ms wide. Where is the first zero of its spectrum?', '1/0.002 = 500 Hz.'], ['x(t) is delayed by 1 s. What happens to |X(f)|?', 'Nothing. Only the phase changes.']],
},
nyquist: {
  parts: [
    { h: 'From a curve to numbers', p: ['A computer stores numbers, not curves. So a signal is measured at regular times: x(nT_s) with n = 0, 1, 2, ... These values are called samples, T_s is the distance in time, and f_s = 1/T_s is the sampling rate.', 'Between two samples we know nothing. So how can the curve be rebuilt? It is possible if the signal cannot change too quickly, which means that it contains no high frequencies.'] },
    { h: 'What sampling does to the spectrum', p: ['Sampling is a multiplication by a row of pulses with the distance T_s. In frequency this produces copies of the spectrum at all multiples of f_s.', 'Let f_m be the highest frequency of the signal. The original ends at f_m, and the first copy begins at f_s - f_m. They do not overlap if f_s - f_m > f_m, that is f_s > 2f_m.', 'Then an ideal low-pass filter that ends at f_s/2 removes all copies, and the original signal is back. This is the sampling theorem. 2f_m is called the Nyquist rate.'], pic: r`   fs > 2 fm: nothing is lost
      /\          /\          /\
     /  \        /  \        /  \
   -+----+------+----+------+----+--> f
         fm     fs-fm  fs

   fs < 2 fm: the copies overlap
      /\  /\  /\
     /  \/  \/  \
   -+---/\--/\---+--> f` },
    { h: 'Aliasing', p: ['If the rate is too low, a high tone looks like a low one. This is called aliasing. A cosine with the frequency f and one with |f - kf_s| give exactly the same samples for every whole k. After rebuilding, the one between 0 and f_s/2 appears.', 'Example: 7 kHz sampled at 10 kHz. |7 - 10| = 3 kHz. The program shows that 7 kHz and 3 kHz have the same samples.', 'Nobody can repair this afterwards. So an analog low-pass filter must remove everything above f_s/2 before sampling.'], code: r`from math import cos, pi
fs = 10
for f in [7, 3]:             # in kHz
    print([round(cos(2 * pi * f * n / fs), 3) for n in range(5)])`, lang: 'py', out: '[1.0, -0.309, -0.809, 0.809, 0.309]\n[1.0, -0.309, -0.809, 0.809, 0.309]\n' },
    { h: 'Finding the highest frequency', p: ['First turn ω into f. sin(500πt) has ω = 500π and f = 250 Hz. So its Nyquist rate is 500 Hz.', 'For a sum, take the larger of the two highest frequencies. For a product, the spectra are convolved, and the highest frequencies add. So x(t)² has 2f_m. For a convolution in time, the spectra are multiplied, and the smaller one counts.', 'Example: sin(40πt) cos(100πt) has 20 and 50 Hz. The product contains 30 and 70 Hz. So the Nyquist rate is 140 Hz.'] },
    { h: 'Changes of the signal', p: ['A delay or a derivative does not add new frequencies. x(2t) is twice as fast, so f_m doubles.', 'sinc(at) has a box spectrum from -a/2 to a/2, so f_m = a/2. sinc²(at) has a triangle from -a to a, so f_m = a.'] },
    { h: 'Rebuilding in practice', p: ['In time, the ideal low-pass filter places a sinc function at each sample, with the height of the sample. Each sinc is 0 at all other sample times, so the sum goes through all samples.', 'Real devices often hold each value until the next one comes. This gives steps, and it weakens the higher frequencies a little.'] },
    { h: 'Signals in a band', p: ['A radio signal may lie only between f_L and f_H. Then the space below is free, and the copies can be placed there. The lowest possible rate is 2f_H/k, where k is the largest whole number with k ≤ f_H/(f_H - f_L).', 'Example: 30 to 36 kHz. The width is 6 kHz, 36/6 = 6, so k = 6. The rate is 72/6 = 12 kHz, instead of 72 kHz. It can never be less than twice the width.'] },
  ],
  words: [['sample', 'one measured value'], ['f_s', 'the number of samples per second'], ['f_m', 'the highest frequency in the signal'], ['Nyquist rate', '2f_m'], ['aliasing', 'a high tone appears as a low one'], ['anti-aliasing filter', 'removes frequencies above f_s/2 before sampling']],
  ask: [['What is the Nyquist rate of cos(600πt)?', 'f = 300 Hz, so 600 Hz.'], ['A tone of 9 kHz is sampled at 12 kHz. Which tone appears?', '|9 - 12| = 3 kHz.'], ['x(t) has f_m = 2 kHz. What is the Nyquist rate of x(t)²?', '2 × 4 = 8 kHz.']],
},
laplacesys: {
  parts: [
    { h: 'One function for the whole system', p: ['In time an LTI system is described by a convolution, or by a differential equation. Both are laborious. With the Laplace transform, the convolution becomes a product: Y(s) = H(s) X(s).', 'H(s) is the transfer function, the transform of the impulse response. For circuits and most other systems it is a fraction of two polynomials in s.'] },
    { h: 'Poles and zeros', p: ['The zeros are the values of s where H(s) = 0. The poles are the values where the denominator is 0, so that H(s) becomes infinite. Draw them in the complex plane, with o for zeros and x for poles.', 'By partial fractions, every pole gives one part of the response. A pole at -a gives e^(-at). A pair -a ± jb gives e^(-at) cos(bt + φ).', 'So the real part of a pole says whether this part dies out or grows, and the imaginary part says how fast it swings.'], pic: r`             jw
   x          |
   (dies out  |    x (grows)
   swinging)  |
   ----x------+---------- real
   x  (dies   |    x
       out)   |` },
    { h: 'Stability', p: ['A causal system is stable exactly if all its poles lie to the left of the jω axis. One pole on the right is enough to make the output grow without limit.', 'Zeros have no influence on stability. (s - 2)/(s + 4) is stable, although it has a zero at +2.', 'Poles on the axis, such as ±j3, give a wave that never dies out. Such a system is not stable in the strict sense.'] },
    { h: 'The frequency response', p: ['Put s = jω. Then H(jω) says what happens to a wave with the angular frequency ω. For the input A cos ωt the output of a stable system is, after the start has died out, A|H(jω)| cos(ωt + angle of H(jω)).', 'Example: H(s) = 10/(s + 8) and the input 3 cos 6t. |8 + j6| = 10, so |H| = 1, and the output has the size 3. The phase is -arctan(6/8) = -36.9°. For a constant input put s = 0: H(0) = 1.25.'], code: r`import cmath
from math import degrees
def H(s):
    return 10 / (s + 8)
v = H(6j)
print(round(abs(v), 3), round(degrees(cmath.phase(v)), 1), H(0))`, lang: 'py', out: '1.0 -36.9 1.25\n' },
    { h: 'Low-pass and high-pass', p: ['1/(1 + s/ω_c) lets low frequencies pass. At ω = ω_c the denominator is 1 + j, so the gain is 1/√2 and the phase is -45°. The power is then half, which is -3 dB. ω_c is called the corner frequency.', 's/(s + ω_c) is 0 at s = 0 and close to 1 for large s. This is a high-pass.', 'To see the type quickly, compare H(0) with the limit for s → ∞.'] },
    { h: 'Two kinds of delay', p: ['Let φ(ω) be the phase of H(jω). A single wave is shifted in time by the phase delay -φ(ω)/ω. A group of neighbouring frequencies, such as the shape of a pulse, is shifted by the group delay -dφ/dω.', 'If φ = -ωt₀, both are equal to t₀ for every frequency, and the shape of a signal is kept. This is why filters with a linear phase are wanted.', 'For φ = -arctan(ω/4), the group delay is (1/4)/(1 + ω²/16). At ω = 0 this is 0.25 s.'] },
    { h: 'All-pass and minimum phase', p: ['H(s) = (s - 3)/(s + 3) has |jω - 3| = |jω + 3| for every ω. So its gain is always 1. Only the phase changes. Such a system is called an all-pass.', 'If all zeros also lie to the left of the axis, the system is called minimum phase. Among all stable causal systems with the same gain curve, it has the smallest phase delay.'] },
  ],
  words: [['transfer function H(s)', 'Y(s)/X(s)'], ['pole', 'a value of s where H becomes infinite'], ['zero', 'a value of s where H = 0'], ['frequency response', 'H(jω)'], ['corner frequency', 'the gain has fallen to 1/√2'], ['group delay', '-dφ/dω'], ['all-pass', 'the gain is 1 for all frequencies']],
  ask: [['Is the causal system 1/((s + 1)(s - 2)) stable?', 'No. It has a pole at +2.'], ['H(s) = 6/(s + 2). What is the gain for a constant input?', 'H(0) = 3.'], ['H(s) = 5/(s + 4). What is |H| at ω = 3?', '5/|4 + j3| = 1.']],
},
ztransform: {
  parts: [
    { h: 'Laplace for lists of numbers', p: ['A digital filter works in steps. Its output depends on the present input and on older values, for example y[n] = 0.6 y[n - 1] + x[n]. Such a rule is called a difference equation.', 'The z-transform plays the same role here as the Laplace transform for differential equations. It turns "one step ago" into a factor, and so difference equations become ordinary equations.'] },
    { h: 'The definition', p: ['X(z) = Σ x[n] z⁻ⁿ, where z is a complex number. The list (3, 5, 2), beginning at n = 0, becomes 3 + 5z⁻¹ + 2z⁻². So z⁻ⁿ marks the place n.', 'If the list is delayed by one step, every power grows by one. So a delay by one step is a multiplication by z⁻¹. And as with polynomials, a convolution of lists becomes a product of the transforms.'] },
    { h: 'The most important pair', p: ['Let u[n] be 1 for n ≥ 0 and 0 before. For x[n] = aⁿu[n] the sum is Σ (a/z)ⁿ, a geometric series. It has a value only if |a/z| < 1, so |z| > |a|. Then X(z) = 1/(1 - a/z) = z/(z - a).', 'The set of z for which the sum exists is the region of convergence, ROC. It belongs to the answer. The list -aⁿ for n < 0 gives the same formula z/(z - a), but with |z| < |a|.'] },
    { h: 'From the equation to H(z)', p: ['y[n] = 0.6 y[n - 1] + x[n] becomes Y = 0.6 z⁻¹ Y + X. So H(z) = Y/X = 1/(1 - 0.6z⁻¹) = z/(z - 0.6). The pole is at 0.6.', 'Let the input be 1 for all n ≥ 0, with X = z/(z - 1). Then Y = z²/((z - 1)(z - 0.6)). Divide by z and use partial fractions: Y/z = 2.5/(z - 1) - 1.5/(z - 0.6). Multiply by z and use the pair from above: y[n] = 2.5 - 1.5 × 0.6ⁿ.', 'We divide by z first because all pairs have a z in the numerator.'], code: r`y = 0
for n in range(5):
    y = 0.6 * y + 1
    print(n, round(y, 4), round(2.5 - 1.5 * 0.6 ** n, 4))`, lang: 'py', out: '0 1.0 1.0\n1 1.6 1.6\n2 1.96 1.96\n3 2.176 2.176\n4 2.3056 2.3056\n' },
    { h: 'Stability and the unit circle', p: ['aⁿ dies out if |a| < 1. So a causal system is stable exactly if all its poles lie inside the unit circle |z| = 1. This takes the place of the left half plane for s. The connection is z = e^(sT): a negative real part of s gives |z| < 1.', 'In general, a system is stable if its ROC contains the unit circle. It is causal if the ROC lies outside the outermost pole.', 'Example: poles at 0.5 and 2. With |z| > 2 the system is causal but not stable. With 0.5 < |z| < 2 it is stable but not causal.'], pic: r`            Im
          .-"|"-.
        /    |    \     x  0.5: dies out
   ----(-----+--x--)----x--- Re
        \    |    /     x  2: grows
          "-.|.-"
         |z| = 1` },
    { h: 'First and last value', p: ['For a causal list, let z → ∞ in X(z). All powers z⁻ⁿ with n ≥ 1 vanish, and x[0] is left.', 'The value at the end is the limit of (z - 1) X(z) for z → 1, if all other poles lie inside the unit circle. For Y above this is 1/(1 - 0.6) = 2.5, as the formula shows.', 'For a constant input c the output of a stable system comes to c × H(1).'] },
    { h: 'Single values', p: ['If only x[2] is asked, no partial fractions are needed. Write X with z⁻¹ and divide the polynomials, or use the difference equation for three steps.', 'Example: 1/((1 - 0.5z⁻¹)(1 - 0.2z⁻¹)) begins with (1 + 0.5z⁻¹)(1 + 0.2z⁻¹) = 1 + 0.7z⁻¹ + ... So x[1] = 0.7.'] },
  ],
  words: [['difference equation', 'a rule that uses older values'], ['z⁻¹', 'a delay by one step'], ['u[n]', '1 for n ≥ 0 and 0 before'], ['ROC', 'the values of z for which the sum exists'], ['unit circle', '|z| = 1'], ['H(z)', 'Y(z)/X(z)']],
  ask: [['What is the z-transform of the list (2, 0, 7) from n = 0?', '2 + 7z⁻².'], ['A causal system has poles at 0.3 and -0.9. Is it stable?', 'Yes. Both lie inside the unit circle.'], ['y[n] = 0.5 y[n - 1] + x[n], and x is always 4. What does y come to?', '4 × 1/(1 - 0.5) = 8.']],
},
dft: {
  parts: [
    { h: 'Frequencies of a list', p: ['After sampling we have a list of numbers, and we want to know which frequencies it contains. Put z = e^(jω) into the z-transform. The result is the discrete-time Fourier transform, DTFT: X(e^(jω)) = Σ x[n] e^(-jωn).', 'ω is now an angle per sample. ω and ω + 2π give the same values, so the DTFT repeats after 2π. ω = π is the highest frequency, f_s/2, where the signal changes its sign at every step.'] },
    { h: 'The DFT', p: ['The DTFT is a curve, and a computer cannot store it. For a list with N values, compute it only at N equally spaced angles ω = 2πk/N. This is the discrete Fourier transform, DFT: X[k] = Σ x[n] e^(-j2πkn/N), with k = 0 to N - 1.', 'N values are enough to get the list back: x[n] = (1/N) Σ X[k] e^(j2πkn/N). In hertz, X[k] belongs to the frequency k f_s/N.'] },
    { h: 'A DFT by hand', p: ['For N = 4, e^(-j2π/4) = -j. So only the factors 1, -j, -1 and j appear. Take x = (4, 2, 0, 0). X[0] = 4 + 2 = 6. X[1] = 4 + 2(-j) = 4 - 2j. X[2] = 4 - 2 = 2. X[3] = 4 + 2j.', 'For a real list X[N - k] is the complex conjugate of X[k]. So X[3] could be read from X[1]. It is not a higher frequency but the mirror image.'], code: r`from cmath import exp, pi
x = [4, 2, 0, 0]
N = len(x)
X = [sum(x[n] * exp(-2j * pi * k * n / N) for n in range(N))
     for k in range(N)]
for v in X:
    print(round(v.real, 3) + 0.0, round(v.imag, 3) + 0.0)
print(sum(a * a for a in x), round(sum(abs(v) ** 2 for v in X) / N, 3))`, lang: 'py', out: '6.0 0.0\n4.0 -2.0\n2.0 0.0\n4.0 2.0\n20 20.0\n' },
    { h: 'Quick checks', p: ['X[0] is the sum of all x[n]. And the sum of all X[k] is N x[0]. In the example 6 + 8 + 2 = 16 = 4 × 4.', 'Parseval: Σ|x[n]|² = (1/N) Σ|X[k]|². Here 16 + 4 = 20, and (36 + 20 + 4 + 20)/4 = 20. The program shows both numbers in its last line.'] },
    { h: 'Circular convolution', p: ['If you multiply two DFTs and go back, you do not get the normal convolution. The DFT treats each list as if it repeated after N values. So what goes beyond the end appears again at the beginning.', 'Example with N = 4: the normal convolution of (1, 2, 3) and (1, 0, 2) is (1, 2, 5, 4, 6). The fifth value is added to place 0: (7, 2, 5, 4).', 'For the normal result, fill up both lists with zeros to at least L + M - 1 values, where L and M are their lengths.'] },
    { h: 'The fast Fourier transform', p: ['The formula needs N multiplications for each of N values, so N². The FFT divides the list into the values at even and odd places, computes two DFTs of half the size, and combines them with N/2 multiplications. Repeat this down to size 1.', 'There are log₂N levels, so (N/2) log₂N multiplications. For N = 1024 these are 5120 instead of about a million. N should be a power of 2. The result is exactly the same.'] },
    { h: 'How fine is the picture?', p: ['The distance between two frequencies of the DFT is f_s/N. This is 1 divided by the recording time. So only a longer recording can separate two tones that lie very close together. Zeros at the end only draw the same curve with more points.', 'If a tone does not make a whole number of periods in the N values, its energy spreads over several k. This is called leakage. A window, which lets the list begin and end softly, reduces it.'] },
  ],
  words: [['DTFT', 'the spectrum of a list, a curve with the period 2π'], ['DFT', 'N values of the DTFT'], ['k f_s/N', 'the frequency that belongs to X[k]'], ['circular convolution', 'the end is added to the beginning'], ['FFT', 'a fast way to compute the DFT'], ['leakage', 'a tone spreads over several k']],
  ask: [['x = (1, 3, 5, 7). What is X[0]?', '16.'], ['f_s = 8000 Hz and N = 200. Which frequency belongs to k = 5?', '5 × 40 = 200 Hz.'], ['How many multiplications does an FFT with N = 16 need?', '8 × 4 = 32.']],
},
digitalfilters: {
  parts: [
    { h: 'Filtering with arithmetic', p: ['A filter weakens some frequencies and keeps others. In analog electronics this is done with coils and capacitors. A digital filter does it by calculation: each output value is a sum of stored values, multiplied by fixed numbers.', 'The average of the last three inputs is already a filter. Quick changes cancel, and slow ones stay. So it is a low-pass.'] },
    { h: 'FIR filters', p: ['y[n] = b₀x[n] + b₁x[n - 1] + ... + b_M x[n - M] uses only inputs. Its impulse response is the list (b₀, ..., b_M) and ends after M + 1 values. So it is called a finite impulse response filter, FIR. M is the order.', 'H(z) = b₀ + b₁z⁻¹ + ... + b_M z^(-M) has all its poles at z = 0. So an FIR filter is always stable.'] },
    { h: 'IIR filters', p: ['If old outputs are used too, as in y[n] = 0.9 y[n - 1] + 0.1 x[n], a single pulse can have an effect for ever. This is an infinite impulse response filter, IIR. Here h[n] = 0.1 × 0.9ⁿ.', 'It can have poles anywhere, so it must be checked: all poles must lie inside the unit circle. In return it needs far fewer multiplications than an FIR filter for the same steepness.'] },
    { h: 'The gain at simple frequencies', p: ['Put z = e^(jω) into H(z). For a constant signal ω = 0, so z = 1. For the highest frequency ω = π, so z = -1. Comparing |H(1)| and |H(-1)| shows at once whether it is a low-pass or a high-pass.', 'Average of three: H(1) = 1 and H(-1) = (1 - 1 + 1)/3 = 1/3. For the IIR filter above: H(1) = 0.1/0.1 = 1 and H(-1) = 0.1/1.9 = 0.053. Both are low-pass filters.'], code: r`from cmath import exp, pi
def fir(z): return (1 + z ** -1 + z ** -2) / 3
def iir(z): return 0.1 / (1 - 0.9 * z ** -1)
for H in (fir, iir):
    print([round(abs(H(exp(1j * w))), 3)
           for w in (0, pi / 2, 2 * pi / 3, pi)])`, lang: 'py', out: '[1.0, 0.333, 0.0, 0.333]\n[1.0, 0.074, 0.061, 0.053]\n' },
    { h: 'Linear phase', p: ['If all frequencies are delayed by the same time, the shape of a signal is kept. For this the phase must be a straight line through 0. An FIR filter with symmetric numbers, such as (1, 3, 5, 3, 1), has this property. Each pair of equal numbers at the places k and M - k has its middle at M/2. So every frequency is delayed by M/2 steps, here 2.', 'A causal stable IIR filter cannot have an exactly linear phase.'] },
    { h: 'Designing a filter', p: ['FIR, window method: the ideal low-pass has a sinc as impulse response, which is infinitely long. Cut it off with a window and shift it so that it begins at n = 0. A longer window gives a steeper filter. A soft window, such as the Hamming window, gives less ripple but a less steep edge.', 'IIR: take a known analog filter and translate it. Impulse invariance samples its impulse response, h[n] = T h(nT), and can cause aliasing. The bilinear transform puts s = (2/T)(1 - z⁻¹)/(1 + z⁻¹). It has no aliasing but bends the frequency axis: Ω = (2/T) tan(ω/2). So the limits must be converted first.', 'A Butterworth filter of order N is as flat as possible in the pass band, and far above the limit it falls by 20N dB per decade.'] },
    { h: 'Removing one tone', p: ['A zero on the unit circle at the angle ω₀ makes the gain there exactly 0. For real numbers we need the pair e^(±jω₀). Multiplied out, H(z) = 1 - 2 cos ω₀ z⁻¹ + z⁻².', 'Example: a hum of 50 Hz at f_s = 600 Hz. ω₀ = 2π × 50/600 = π/6, and 2 cos(π/6) = 1.732. So y[n] = x[n] - 1.732 x[n - 1] + x[n - 2].'] },
  ],
  words: [['FIR', 'finite impulse response, uses only inputs'], ['IIR', 'infinite impulse response, also uses old outputs'], ['order M', 'the largest delay'], ['linear phase', 'every frequency is delayed by the same time'], ['window', 'cuts an infinite impulse response off'], ['bilinear transform', 'translates an analog filter without aliasing'], ['ripple', 'small unwanted waves in the gain']],
  ask: [['How many numbers b has an FIR filter of the order 6?', '7.'], ['H(z) = 1 - z⁻¹. What are the gains at ω = 0 and ω = π?', '0 and 2, so it is a high-pass.'], ['By how many steps does h = (2, 5, 2) delay each frequency?', 'M/2 = 1 step.']],
},
};
