# Signals

`signals` · needs the Logic Studio engine ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The blocks for **signal theory**: make signals (sine, square, noise, chirp…), look at them in frequency (FFT, power spectral density, spectrogram), filter them (IIR, FIR, biquad) and see the response of the filters, compare them (convolution, correlation), measure them (RMS, THD, SNR, frequency) and modulate them (AM, FM, PM) and the pattern of an array of antennas or microphones.

## Contents

- [How to install it](#how-to-install-it)
- [How a signal travels](#how-a-signal-travels)
  - [How long it can be](#how-long-it-can-be)
- [The blocks](#the-blocks)
  - [Generation](#generation)
  - [Signal ↔ data](#signal--data)
  - [Time-domain operations](#time-domain-operations)
  - [Frequency](#frequency)
  - [Filters](#filters)
  - [Convolution and correlation](#convolution-and-correlation)
  - [Measures](#measures)
  - [Modulation](#modulation)
- [A first example](#a-first-example)
- [Errors](#errors)
- [See also](#see-also)

## How to install it

The module does not come with the IDE. It is installed from Logic Studio's **Marketplace**: it is called `signals` ("Logic Studio: i blocchi per la teoria dei segnali…"). If the engine is missing, the Marketplace installs it too. After the installation the blocks appear in the **Blocks** tab of the IDE, in the **Signals** category.

A project that uses these blocks on a lilOS without the module shows the blocks with **The module is missing**, and an active program waits until the module comes back.

## How a signal travels

A signal does not go one sample at a time: a message carries **a frame of samples**, an object like this:

```
{ fs: 1000, t0: 0, samples: [0, 0.31, 0.59, …] }
```

- `fs` is the **sampling rate** in Hz: how many samples per second.
- `t0` is the **time of the first sample**, in seconds. Generators move it forward from one frame to the next, so the frames line up.
- `samples` are the samples. A **complex** signal also has `im`, the imaginary part, of the same length.

A **list of numbers** is a signal too: every block that takes a signal has the setting **fs of plain lists** (1000 Hz by default), the sampling rate given to lists. Many blocks answer a list with a list.

Why frames? The engine makes at most a certain number of runs per second ([Limits](../../../../developer/reference/engine/limits.en.md)): a message per sample would only work for very slow signals. For values that arrive one at a time (a sensor, MQTT, an [Interval (setInterval)](../core/core.every.en.md)) there is [Buffer (samples → frames)](./sig.buffer.en.md), which gathers them into frames; [Play samples](./sig.play.en.md) does the opposite.

**Spectra** are objects with the frequencies `f` and the values: the spectrum of the [FFT](./sig.fft.en.md) (`mag`, `db`, `phase`…), the power spectral density of [Welch](./sig.psd.en.md) (`psd`, `db`) and the response of a filter ([Frequency response](./sig.response.en.md): `mag`, `db`, `phase`, `groupDelay`). [To chart](./sig.toChart.en.md) turns signals and spectra into the data of the [Charts](../charts/index.en.md).

### How long it can be

A signal has at most **65,536 samples** by default. An administrator can change the limit in the **Control Panel → Logic Studio → Limits**, under **Samples per signal, at most** (from 1024 to 1,048,576). A longer signal raises the exception «Segnale troppo lungo» (signal too long).

## The blocks

### Generation

Each one sends a frame at the start, or at each pulse on **generate** when it is linked. In Properties: sampling rate, number of samples and **Time goes on**.

| Block | What it does |
|---|---|
| [Oscillator (waveform generator)](./sig.oscillator.en.md) | Sine, square (with duty cycle), triangle, sawtooth, pulse train; frequency, amplitude, phase and offset |
| [Noise (np.random)](./sig.noise.en.md) | Gaussian or uniform white noise, pink (1/f), brown (1/f²); with a seed to repeat it exactly |
| [Impulse · Step · Ramp](./sig.elementary.en.md) | The elementary signals: impulse δ, step, ramp, exponential, rectangle, sinc, Gaussian |
| [Chirp (scipy.signal.chirp)](./sig.chirp.en.md) | A sine that goes up (or down) in frequency, linear or logarithmic |

### Signal ↔ data

| Block | What it does |
|---|---|
| [Signal from list](./sig.fromList.en.md) | Makes a signal from a list of numbers, with fs and t₀ |
| [Signal parts](./sig.info.en.md) | Samples, fs, N, duration, times, imaginary part |
| [Buffer (samples → frames)](./sig.buffer.en.md) | Gathers single values into frames of N samples, overlapping too |
| [Play samples](./sig.play.en.md) | Sends the samples of a frame one at a time (at most 100 per second) |
| [To chart](./sig.toChart.en.md) | Signals and spectra → data for a chart, several series too |

### Time-domain operations

| Block | What it does |
|---|---|
| [Add · Multiply signals](./sig.combine.en.md) | Adds, subtracts, multiplies, divides, mean, minimum, maximum sample by sample |
| [Gain · Offset](./sig.gain.en.md) | Gain (in dB too), offset, inversion, removes the mean, normalizes |
| [Window (scipy.signal.get_window)](./sig.window.en.md) | Hann, Hamming, Blackman, Blackman-Harris, Flat-top, Bartlett, Kaiser, Tukey |
| [Delay · Trim · Zero-padding](./sig.edit.en.md) | Delays, shifts in a circle, trims, adds zeros, reverses time, repeats |
| [Resample](./sig.resample.en.md) | Changes fs: windowed sinc with anti-aliasing, linear, hold |
| [Quantize (ADC)](./sig.quantize.en.md) | Like an analog-to-digital converter: bits, range, codes, error, SQNR |
| [Nonlinearity (clip, rectify)](./sig.nonlinear.en.md) | Hard or soft saturation, rectifiers, dead zone, square, sign |

### Frequency

| Block | What it does |
|---|---|
| [FFT (np.fft.fft)](./sig.fft.en.md) | The spectrum: one- or two-sided, as amplitude, RMS or raw, with window and zero-padding |
| [IFFT (np.fft.ifft)](./sig.ifft.en.md) | From the spectrum back to the signal |
| [Power spectral density (scipy.signal.welch)](./sig.psd.en.md) | The PSD with Welch's method: overlapping, averaged segments |
| [Spectrogram (STFT)](./sig.spectrogram.en.md) | The spectrum changing over time, for the Heat map and for the Spectrogram chart |
| [Peaks (find_peaks)](./sig.peaks.en.md) | The peaks of a spectrum (or of a signal), with interpolated frequency |
| [Goertzel (tones, DTMF)](./sig.goertzel.en.md) | The amplitude of a few frequencies, and the phone keys (DTMF) |
| [Array pattern (beamforming)](./sig.arrayPattern.en.md) | The pattern of an array of antennas or microphones (steering, taper, Dolph–Chebyshev), for the [Polar chart](../cartesian/cart.polar.en.md), with the beam width and the highest side lobe |

### Filters

Filters keep their **state** from one frame to the next: a stream of frames is filtered without jumps. At the start they send their **coefficients**, which [Frequency response](./sig.response.en.md) draws even before any signal.

| Block | What it does |
|---|---|
| [IIR filter (butter, cheby1, cheby2)](./sig.iir.en.md) | Butterworth, Chebyshev I and II: low-pass, high-pass, band-pass, band-stop, order 1–20, zero phase too |
| [Biquad (RBJ, equalizer)](./sig.biquad.en.md) | One second-order section: notch, peak, shelf and all-pass too |
| [FIR filter (firwin)](./sig.fir.en.md) | Windowed, moving average or given coefficients; linear phase |
| [Sample filter (moving average, EMA)](./sig.smooth.en.md) | For single values or signals: exponential, moving mean and median |
| [Difference equation (lfilter)](./sig.difference.en.md) | Any filter from the coefficients b and a |
| [Frequency response (freqz, Bode)](./sig.response.en.md) | Magnitude, phase, group delay, poles, zeros and stability of a filter |

### Convolution and correlation

| Block | What it does |
|---|---|
| [Convolution (np.convolve)](./sig.convolve.en.md) | Full, same length, valid or circular |
| [Correlation (np.correlate)](./sig.correlate.en.md) | Correlation and autocorrelation, with the estimated delay between two signals |

### Measures

| Block | What it does |
|---|---|
| [Measures (RMS, peak, mean)](./sig.measure.en.md) | RMS, peak, mean, minimum, maximum, peak to peak, standard deviation, crest factor, power, energy, dB |
| [Distortion (THD, SNR, SINAD)](./sig.distortion.en.md) | Harmonic distortion, noise, ENOB of a tone |
| [Frequency · Period](./sig.frequency.en.md) | The frequency of a periodic signal, with three methods |
| [Envelope (scipy.signal.hilbert)](./sig.envelope.en.md) | Envelope, instantaneous phase and frequency, analytic signal |
| [dB ↔ linear](./sig.db.en.md) | Amplitude and power decibels, dBm, dBV, dBu |

### Modulation

| Block | What it does |
|---|---|
| [Modulate (AM, FM, PM)](./sig.modulate.en.md) | AM with carrier, DSB-SC, FM, PM |
| [Demodulate (AM, FM, PM)](./sig.demodulate.en.md) | Brings the message back: with the same settings as Modulate |

## A first example

The spectrum of a 50 Hz square wave: the odd harmonics (150, 250, 350 Hz…) with an amplitude falling like 1/n.

```
[Oscillator (waveform generator): square 50 Hz] signal ──▶ signal [FFT (np.fft.fft)] spectrum ──▶ data [To chart] chart data ──▶ data [Lines]
```

With **Show: Decibel** in [To chart](./sig.toChart.en.md) the small harmonics show well too.

More examples are in the pages of the blocks: a noisy sensor cleaned up ([Buffer](./sig.buffer.en.md) and [IIR filter](./sig.iir.en.md)), a message modulated and demodulated in AM ([Modulate](./sig.modulate.en.md)), the delay between two signals ([Correlation](./sig.correlate.en.md)).

## Errors

Errors (signal too long, frequency above fs/2, signals with different fs, wrong coefficients…) come out of the block's **Exception** port, or go to the main console if it is not linked. The messages are in the page of each block.

## See also

- [Charts](../charts/index.en.md), to draw signals, spectra and spectrograms
- [Lists and matrices](../collections/index.en.md), to work on lists of samples
- [Constants](../constants/index.en.md) (π, e…)
- [Limits](../../../../developer/reference/engine/limits.en.md), including **Samples per signal**
- [How a block works](../../ide/blocks.en.md)
