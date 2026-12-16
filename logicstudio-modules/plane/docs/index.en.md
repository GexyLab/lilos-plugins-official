# Plane geometry

`plane` · requires the Logic Studio engine ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The blocks for **plane geometry**: 2D points, distances, lines and their intersections, circles, polygons, conics, transformations of the plane with 3×3 matrices and SVG drawing.

## Contents

- [What is here and what is not](#what-is-here-and-what-is-not)
- [How to install](#how-to-install)
- [The values](#the-values)
- [The blocks](#the-blocks)
  - [Points](#points)
  - [Lines](#lines)
  - [Shapes](#shapes)
  - [Transformations](#transformations)
  - [Drawing](#drawing)
- [Precision](#precision)
- [Errors](#errors)
- [See also](#see-also)

## What is here and what is not

This module works **in the plane only** (x, y). The rest of geometry is in other modules:

- [Solid geometry](../solid/index.en.md): solids (cube, prisms, pyramids, cylinder, cone, sphere…), points, vectors and planes in 3D space, cylindrical and spherical coordinates and the moving, scaling and rotating of 3D points ([2D point [x, y]](./plane.point.en.md) ↔ [3D point](../solid/solid.point.en.md)).
- [Trigonometry](../trig/index.en.md): sine, cosine and the other functions, angle conversion and normalisation, triangles (right-angled and general, with the laws of sines and cosines) and polar coordinates ([Cartesian → polar](../trig/trig.toPolar.en.md), [Polar → cartesian](../trig/trig.fromPolar.en.md)).

## How to install

The module does not come with the IDE. It is installed from Logic Studio's **Marketplace**: it is called `plane` («Logic Studio: i blocchi di geometria piana…»). If the engine is missing, the Marketplace installs it too. After the installation the blocks appear in the **Blocks** tab of the IDE, in the **Geometry** category.

A project that uses these blocks on a lilOS where the module is not installed shows the blocks with **Module missing**, and a running program waits until the module is back.

## The values

A **point** is a **list** `[x, y]`, as in [Solid geometry](../solid/index.en.md), and the port is of type *list*: so it works with the blocks of [Lists and matrices](../collections/index.en.md). The blocks also accept an object `{x, y}` and a list `[x, y, z]` (the z is ignored), but what comes out is always the list `[x, y]`. It is built and split with [2D point [x, y]](./plane.point.en.md) and [Coordinates of a 2D point](./plane.split.en.md).

A **shape** is an **object** with a `kind` field: `circle`, `ellipse`, `polygon`, `rect`, `line`, `parabola` or `hyperbola`; the points inside a shape are lists `[x, y]`. Shapes come out of the blocks that build them ([Circle](./plane.circle.en.md), [Polygon (area · perimeter)](./plane.polygon.en.md), [Conic (ellipse · parabola · hyperbola)](./plane.conic.en.md)…) and are given to other blocks ([Transform](./plane.transform.en.md), [Point inside shape](./plane.inside.en.md), [Shape → SVG](./plane.svg.en.md)…).

A **transformation matrix** is a list of three rows (3×3, homogeneous coordinates), like those of the matrix blocks of [Lists and matrices](../collections/index.en.md).

**Angles** are in degrees by default; the blocks that use them have the setting **Angle unit** (degrees, radians or gradians). Conversions between units of measure (metres, feet…) and constants like π are in [Quantities and units](../units/index.en.md) and [Constants](../constants/index.en.md), not here.

## The blocks

### Points

| Block | What it does |
|---|---|
| [2D point [x, y]](./plane.point.en.md) | Builds a 2D point [x, y] from x and y. |
| [Coordinates of a 2D point](./plane.split.en.md) | Splits a 2D point into x and y. |
| [Distance (Math.hypot)](./plane.distance.en.md) | Distance of a point from a point, a line or a segment, with the closest point. |
| [Midpoint · Lerp (t)](./plane.midpoint.en.md) | The midpoint or any point between two points (lerp). |

### Lines

| Block | What it does |
|---|---|
| [Line through two points](./plane.line.en.md) | The line through two points: a, b, c, slope, intercept and equation. |
| [Parallel · Perpendicular](./plane.parallel.en.md) | The parallel or perpendicular to a line through a point. |
| [Bisector (axis of a segment · of an angle)](./plane.bisector.en.md) | The perpendicular bisector of a segment or the bisector of an angle. |
| [Intersection](./plane.intersect.en.md) | Where two lines, two segments, a line and a circle, two circles meet. |

### Shapes

| Block | What it does |
|---|---|
| [Circle](./plane.circle.en.md) | A circle from centre and radius or from three points: area and circumference. |
| [Polygon (area · perimeter)](./plane.polygon.en.md) | Area, perimeter, centroid, convexity and direction of a polygon. |
| [Regular polygon](./plane.regular.en.md) | A regular polygon: vertices, area, apothem and side. |
| [Conic (ellipse · parabola · hyperbola)](./plane.conic.en.md) | Ellipse, parabola or hyperbola: foci, vertices, eccentricity and equation. |
| [Point inside shape](./plane.inside.en.md) | Tells whether a point is inside, on the edge of or outside a shape. |
| [Bounding box](./plane.bounds.en.md) | The bounding box of points or shapes. |
| [Convex hull](./plane.hull.en.md) | The convex hull of a cloud of points. |

### Transformations

| Block | What it does |
|---|---|
| [Transform (translate · rotate · scale · reflect · shear)](./plane.transform.en.md) | Translates, rotates, scales, reflects or shears a point, a list of points or a shape. |
| [Transformation matrix (3×3)](./plane.matrix.en.md) | The 3×3 transformation matrix, also combining several. |
| [Apply matrix](./plane.apply.en.md) | Applies a matrix to points or shapes. |

### Drawing

| Block | What it does |
|---|---|
| [Shape → SVG](./plane.svg.en.md) | Turns shapes and points into SVG text. |

## Precision

The numbers that come out are rounded to **12 significant digits** and those below 1e-12 become 0, so the small errors of computer decimal numbers do not show: the cosine of 90 degrees is `0`, not `6.1e-17`, and the sum of `0.1` and `0.2` is `0.3`. Comparisons (parallel lines, aligned points, point on the edge…) use a small **tolerance** (ε, `1e-9`), which can be changed in the Properties where it matters.

## Errors

Errors (a value that is not a point, two equal points for a line, three aligned points where a circle is needed…) come out of the block's **Exception** port, or go to the main console if it is not linked. Each page lists the exact messages.

## See also

- [Square root (Math.sqrt)](../core/core.sqrt.en.md) and [Round (Math.round)](../core/core.round.en.md) for roots and rounding
- [Solid geometry](../solid/index.en.md) for solids and geometry in space
- [Trigonometry](../trig/index.en.md) for trigonometric functions, angles and triangles
- [Quantities and units](../units/index.en.md) to change units of measure
- [Lists and matrices](../collections/index.en.md) for lists of points and matrices
- [How a block works](../../ide/blocks.en.md)
