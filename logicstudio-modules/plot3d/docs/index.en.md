# 3D charts

`plot3d` · needs the engine (`logicstudio-engine`) and the [Standard UI components](../ui/index.en.md) (`ui`) · lilOS 1.67.0 or later

The **three-dimensional** charts for the windows (`.lsui`) of your projects: a surface, bars, a line in space and a waterfall of curves, in a box that **turns with the mouse**. They are **UI components**: they sit in a window, and a schema talks to them through their **object** (see [UI component](../core/core.component.en.md)).

| Component | Type | What it is for |
|---|---|---|
| [3D surface](./p3d.surface.en.md) | `p3d.surface` | z = f(x, y) on a grid: faces coloured by height, net, level lines on the floor, light, measured points over it. Up to 8 surfaces or sets of points. |
| [3D bars](./p3d.bars.en.md) | `p3d.bars` | A table of numbers as bars in a row (rows × columns), with the names of rows and columns. |
| [3D line](./p3d.line.en.md) | `p3d.line` | Paths in space, whole or one point at a time (real time), coloured by path, by time or by height. Up to 8. |
| [Waterfall](./p3d.waterfall.en.md) | `p3d.waterfall` | Curves one behind the other (spectra over time), with new columns added at the back. |

The data come from the blocks of other modules. Which block goes to which chart:

| Chart | Block | Output |
|---|---|---|
| 3D surface | [Grid z = f(x, y)](../functions/fn.grid.en.md) (`functions`) | **grid { x, y, z }** (`grid`) |
| 3D surface | [Scattered points to a grid (griddata)](../numeric/num.griddata.en.md) (`numeric`) | **grid { x, y, z }** (`grid`) |
| 3D surface | [Interpolation on a grid (interp2)](../numeric/num.interpolate2.en.md) (`numeric`) | **grid (new)** (`grid`) |
| 3D bars | the same blocks, or a table you write | a matrix, a grid or `{ rows, cols, z }` |
| 3D line | a list of points `{ x, y, z }` | a list, or one point at a time |
| Waterfall | [Spectrogram (STFT)](../signals/sig.spectrogram.en.md) (`signals`) | **spectrogram** (`spectrogram`) |

## Contents

- [The view](#the-view)
- [How to install it](#how-to-install-it)
- [How to use it](#how-to-use-it)
- [See also](#see-also)

## The view

The box turns by **dragging** with the mouse, zooms with the **wheel** or two fingers, and a **double click** goes back to the first view. From the keyboard: the **arrows** turn by 5° (15° with **Shift**), **+** and **−** zoom in and out, **0** goes back to the first view. With the **Turn with the mouse** property off the view stays fixed. The first view is chosen with **First view: azimuth** and **elevation**.

A schema can drive the view: the hidden output **view after a turn** sends `{ az, el, zoom }` when you finish turning; the hidden input **view** turns it (to keep two charts turned together, for example) and **first view** brings it back to the start.

Colour maps: Viridis (default), Turbo, Cividis, Magma, Cool–warm, Hot, Grey. A grid larger than 250 × 250 nodes is drawn with every k-th row and column (a note says so); while the view turns, a large surface is drawn coarser.

The drawing is done by lilOS's chart library (lilOS 1.67.0 or later, SDK 0.51.0): on a 2D canvas with its own projection, with no external library. It follows the light or dark theme and the viewer's language, and has the box on mouse-over, the table view and the PNG and CSV buttons. On an older lilOS the chart says "Needs lilOS 1.67.0 or later".

## How to install it

The module does **not** come with Logic Studio IDE: it is installed from Logic Studio's **Marketplace** ("3D charts"). The Marketplace installs the Standard UI components with it, if they are missing. To have data to draw you also need the modules of the blocks that produce them ([Functions and derivatives](../functions/index.en.md), [Numerical analysis](../numeric/index.en.md), [Signals](../signals/index.en.md)). After the installation the four charts show in the **Components** tab of the window editor, in the **Charts** group.

## How to use it

1. Open a window of the project in **Design**, choose a chart in the **Components** tab and put it in a container (for example a [Column](../ui/ui.column.en.md)).
2. In the **Properties** choose the colours, the names and units of the axes, the first view.
3. To show **several surfaces** (or paths) on the same chart, press **Add input** in the **Ports** section once for each (up to 8): the port's name is the name in the legend. The bars and the waterfall draw only one.
4. **Objects in the schemas** section → **Create its object**, and link the data to show to the ports.

A complete example, from the formula to the surface:

```
[Grid z = f(x, y): x * exp(-x^2 - y^2)] grid { x, y, z } ──▶ data [3D surface]
```

In the window editor the chart shows **made-up data** (a surface, a table of bars, a spiral, a sliding peak); in **Preview**, in a **Test** and in the real window it starts empty and shows only what reaches it. In the editor the view does not turn.

## See also

- [Functions and derivatives](../functions/index.en.md), [Numerical analysis](../numeric/index.en.md) and [Signals](../signals/index.en.md): the blocks that compute the data
- [Cartesian charts](../cartesian/index.en.md): the same grid seen from above (contour plot, colour map, fields)
- [Charts](../charts/index.en.md) and [Control charts](../controlcharts/index.en.md)
- [Standard UI components](../ui/index.en.md)
