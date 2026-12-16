# Control charts

`controlcharts` · needs the engine (`logicstudio-engine`) and the [Standard UI components](../ui/index.en.md) (`ui`) · lilOS 1.66.0 or later

The **automatic control** charts for the windows (`.lsui`) of your projects: the Bode diagram, the Nyquist diagram, the Nichols chart, the pole-zero map, the root locus and the time response. They are **UI components**: they sit in a window, and a schema talks to them through their **object** (see [UI component](../core/core.component.en.md)).

| Component | Type | What it is for |
|---|---|---|
| [Bode diagram](./ctlc.bode.en.md) | `ctlc.bode` | Magnitude and phase of one or more systems, on the same frequency scale, with the stability margins. |
| [Nyquist diagram](./ctlc.nyquist.en.md) | `ctlc.nyquist` | The frequency response on the complex plane, with the mirror branch, arrows, the critical point −1 and the M circles. |
| [Nichols chart](./ctlc.nichols.en.md) | `ctlc.nichols` | Gain against phase, with the closed-loop M and N grid. |
| [Pole-zero map](./ctlc.pzmap.en.md) | `ctlc.pzmap` | Poles (×) and zeros (○) on the s or z plane, with the damping and natural frequency grid. |
| [Root locus](./ctlc.rlocus.en.md) | `ctlc.rlocus` | The closed-loop poles as the gain k changes; a click picks k. |
| [Time response](./ctlc.time.en.md) | `ctlc.time` | Step, impulse or input response, with rise time, peak and settling. |

The data comes from the blocks of the [Automatic control](../control/index.en.md) module (`control`): [Transfer function](../control/ctl.tf.en.md), [Zeros, poles and gain](../control/ctl.zpk.en.md), [State space](../control/ctl.ss.en.md), [PID controller](../control/ctl.pid.en.md), [Series](../control/ctl.series.en.md), [Parallel](../control/ctl.parallel.en.md), [Feedback](../control/ctl.feedback.en.md), [Delay](../control/ctl.delay.en.md), [Discretise](../control/ctl.c2d.en.md), [Frequency response](../control/ctl.response.en.md), [Stability margins](../control/ctl.margins.en.md), [Poles and zeros](../control/ctl.poles.en.md), [Root locus](../control/ctl.rlocus.en.md), [Step response](../control/ctl.step.en.md), [impulse](../control/ctl.impulse.en.md), [initial condition](../control/ctl.initial.en.md), [response to an input](../control/ctl.simulate.en.md) and [Step response characteristics](../control/ctl.stepinfo.en.md). The Bode diagram, the Nyquist diagram and the Nichols chart also take the **response** output of [Frequency response (freqz, Bode)](../signals/sig.response.en.md) of the [Signals](../signals/index.en.md) module.

Which block goes to which chart:

| Chart | Block | Output |
|---|---|---|
| Bode, Nyquist, Nichols | [Frequency response (Bode)](../control/ctl.response.en.md) (or `sig.response`) | **response** (`response`) |
| Pole-zero map | [Poles and zeros](../control/ctl.poles.en.md) | **poles and zeros (map)** (`roots`) |
| Root locus | [Root locus](../control/ctl.rlocus.en.md) | **locus** (`locus`) |
| Time response | [Step response](../control/ctl.step.en.md), [impulse](../control/ctl.impulse.en.md), [initial condition](../control/ctl.initial.en.md), [response to an input](../control/ctl.simulate.en.md) | **response** (`response`) |

The drawing is done by lilOS's chart library (lilOS 1.66.0 or later, SDK 0.50.0): it follows the light or dark theme and the viewer's language, and has the box on mouse over, the table view, the PNG and CSV buttons and zoom with the mouse, and it works from the keyboard too. On an older lilOS the chart says "Needs lilOS 1.66.0 or later".

**Linking and measuring** (from Control charts 1.1.0, lilOS 1.68.0): Bode and Time response have **Link the x with** (charts with the same name in the window share zoom and cursor, also with Lines and the other charts over time), **Cursors A and B** (click on the chart: Δx, 1/Δx and the Δ of each system) and the hidden ports **x view**, **cursor** and **difference**.

## Contents

- [How to install](#how-to-install)
- [How to use](#how-to-use)
- [See also](#see-also)

## How to install

The module does **not** come with Logic Studio IDE: it is installed from Logic Studio's **Marketplace** ("Control charts"). The Marketplace installs the Standard UI components with it, if they are missing. To have data to draw you also need the [Automatic control](../control/index.en.md) module ("Automatic control", also in Logic Studio's Marketplace). After the installation the six charts appear in the **Components** tab of the window editor, in the **Charts** group.

## How to use

1. Open a window of the project in **Design**, choose a chart in the **Components** tab and put it in a container (for example a [Column](../ui/ui.column.en.md)).
2. In the **Properties** choose the options of the chart (units, grid, margins…).
3. To show **several systems** on the same chart (Bode, Nyquist, Nichols, pole-zero map, time response) press, in the **Ports** section, **Add input** once per system (up to 8): the name of the port is the name of the system in the legend. The root locus draws one locus only and has no ports to add.
4. Section **Objects in the schemas** → **Create its object**, and link the data to show to the ports.

A full example, from the model to the diagram:

```
[Transfer function: 10 / (s^3 + 3 s^2 + 2 s)] system ──▶ system [Frequency response (Bode)]
[Frequency response (Bode)] response ──▶ data [Bode diagram]
```

In the window editor the chart shows **made-up data** (example systems; for the root locus that of k / (s (s + 2) (s + 4)); for the time response two second-order responses); in **Preview**, in a **Test** and in the real window it starts empty and shows only what reaches it.

## See also

- [Automatic control](../control/index.en.md): the blocks that compute the data
- [Signals](../signals/index.en.md): `sig.response` for digital filters
- [Charts](../charts/index.en.md) and [Cartesian charts](../cartesian/index.en.md)
- [Standard UI components](../ui/index.en.md)
