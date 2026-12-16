# Trigonometry

`trig` · needs the Logic Studio engine ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The blocks for **trigonometry**: sine, cosine, tangent and the other functions with their inverses, the hyperbolic functions, angle conversion (degrees, radians, gradians, turns; also degrees, minutes and seconds), triangles (right triangles and any triangle, with the laws of sines and cosines), polar coordinates and waves (sine, square, triangle, sawtooth).

## Contents

- [How to install it](#how-to-install-it)
- [The blocks](#the-blocks)
  - [Functions](#functions)
  - [Angles](#angles)
  - [Triangles](#triangles)
  - [Polar coordinates](#polar-coordinates)
  - [Waves](#waves)
- [The conventions](#the-conventions)
- [Math functions want radians](#math-functions-want-radians)
- [See also](#see-also)

## How to install it

The module does not come with the IDE. It is installed from Logic Studio's **Marketplace**: it is called `trig` («Logic Studio: i blocchi di trigonometria…», "Logic Studio: the trigonometry blocks…"). If the engine is missing, the Marketplace installs it too. After the installation the blocks appear in the IDE's **Blocks** tab, in the **Trigonometry** category.

A project that uses these blocks on a lilOS without the module shows the blocks with **The module is missing**, and an active program waits until the module is back.

## The blocks

### Functions

| Block | What it does |
|---|---|
| [Trigonometric functions (Math.sin, Math.cos…)](./trig.fn.en.md) | Sine, cosine, tangent, cotangent, secant and cosecant of an angle. |
| [Inverse functions (Math.asin, Math.acos…)](./trig.inverse.en.md) | Arcsine, arccosine, arctangent, arccotangent, arcsecant and arccosecant: from a value to the angle. |
| [Angle of a point (Math.atan2)](./trig.atan2.en.md) | The angle of a point (x, y), in the right quadrant. |
| [Hyperbolic functions (Math.sinh, Math.cosh…)](./trig.hyperbolic.en.md) | The 6 hyperbolic functions and their 6 inverses. |

### Angles

| Block | What it does |
|---|---|
| [Convert and normalize an angle](./trig.convert.en.md) | Goes from one unit to another and brings the angle back between 0° and 360° or between −180° and 180°. |
| [Degrees → degrees, minutes, seconds](./trig.toDms.en.md) | From 45.5042° to `45° 30′ 15″`. |
| [Degrees, minutes, seconds → degrees](./trig.fromDms.en.md) | The opposite, also from a text like `45° 30′ 15″ N`. |

### Triangles

| Block | What it does |
|---|---|
| [Right triangle](./trig.rightTriangle.en.md) | Given any two values, finds all the rest. |
| [Solve a triangle (laws of sines and cosines)](./trig.triangle.en.md) | Given 3 values (with at least one side), finds the triangle, also in the ambiguous case with two solutions. |

### Polar coordinates

| Block | What it does |
|---|---|
| [Cartesian → polar](./trig.toPolar.en.md) | From (x, y) to distance and angle. |
| [Polar → cartesian](./trig.fromPolar.en.md) | From distance and angle to (x, y). |

### Waves

| Block | What it does |
|---|---|
| [Wave (sine, square, triangle, sawtooth)](./trig.wave.en.md) | The value of a wave over time or at a given time. |

## The conventions

- **The Unit setting.** Every block that reads or gives an angle has the **Unit** setting: **degrees** (default), **radians**, **gradians** (gon, 100 for a right angle) or **turns**. You choose it in Properties. To change unit while the program runs use [Convert and normalize an angle](./trig.convert.en.md).
- **Right angles are exact.** For an angle that is a multiple of a right angle the result is exact: sin 180° gives `0` (not `1.22e-16`), cos 90° gives `0`, and tan 90° is an **error**, not a huge number. It works in degrees, gradians and turns; in radians only for 0, because π cannot be written exactly.
- **15 significant digits.** Results are rounded to 15 digits, so the small errors of the computer's floating-point numbers do not show.
- **Numbers as text.** A text with a number (`"30.5"`, `"30,5"`) is fine in place of the number.
- **Errors** (a value out of domain, a triangle that does not exist…) go out of the block's **Exception** port, hidden by default, or go to the main console if it is not linked. Each page lists the exact messages.

## Math functions want radians

The [Sine (Math.sin)](../core/core.sin.en.md) and [Cosine (Math.cos)](../core/core.cos.en.md) blocks of the core module compute the sine and cosine of an angle **in radians**. The blocks of this module instead work in the unit you choose (degrees by default), with the other functions and exact right angles. [Angle](../units/unit.angle.en.md), of the [Quantities and units](../units/index.en.md) module, also converts angles (and arcminutes and arcseconds too).

## See also

- [Round (Math.round)](../core/core.round.en.md) to round; [Sine (Math.sin)](../core/core.sin.en.md) and [Cosine (Math.cos)](../core/core.cos.en.md) for sine and cosine in radians
- [Angle](../units/unit.angle.en.md) to convert angles (module [Quantities and units](../units/index.en.md))
- [Solid geometry](../solid/index.en.md) for shapes in space and spherical and cylindrical coordinates ([Coordinates](../solid/solid.coords.en.md))
- [How a block works](../../ide/blocks.en.md)
