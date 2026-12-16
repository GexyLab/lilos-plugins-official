# Quantities and units

`units` · needs the Logic Studio engine ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The blocks to **convert between units of measure**: one block per quantity (length, mass, temperature, pressure, energy, data…), a block that converts with units chosen while the program runs, the **SI prefixes** (k, M, m, µ…), and the blocks to **read** a measure from a text (`"12.5 km"`) and to **write** it (`12.5 km`).

## Contents

- [How to install it](#how-to-install-it)
- [The blocks](#the-blocks)
  - [One block per quantity](#one-block-per-quantity)
  - [General blocks](#general-blocks)
- [Units as text](#units-as-text)
- [Precision](#precision)
- [Errors](#errors)
- [See also](#see-also)

## How to install it

The module does not come with the IDE. It is installed from Logic Studio's **Marketplace**: it is called `units` («Logic Studio: i blocchi per grandezze e unità di misura…», "Logic Studio: the blocks for quantities and units of measure…"). If the engine is missing, the Marketplace installs it too. After the installation the blocks appear in the IDE's **Blocks** tab, in the **Unit conversions** category.

A project that uses these blocks on a lilOS without the module shows the blocks with **The module is missing**, and an active program waits until the module is back.

## The blocks

### One block per quantity

Each has a **value** input, a **result** output and, in Properties, the starting unit (**From**), the target unit (**To**) and an optional rounding.

| Block | Quantity (`id`) | Units |
|---|---|---|
| [Length](./unit.length.en.md) | `length` | m, km, cm, mm, µm, nm, in, ft, yd, mi, nmi |
| [Area](./unit.area.en.md) | `area` | m², km², cm², mm², ha, a, in², ft², yd², ac, mi² |
| [Volume](./unit.volume.en.md) | `volume` | m³, L, dL, cL, mL, cm³, in³, ft³, US and imperial gallons, quarts, pints and fluid ounces |
| [Mass](./unit.mass.en.md) | `mass` | kg, t, g, mg, µg, lb, oz, st, ct |
| [Temperature](./unit.temperature.en.md) | `temperature` | °C, °F, K, °R |
| [Time](./unit.time.en.md) | `time` | s, ms, µs, ns, min, h, d, wk, yr |
| [Speed](./unit.speed.en.md) | `speed` | m/s, km/h, mph, kn, ft/s |
| [Acceleration](./unit.acceleration.en.md) | `acceleration` | m/s², gn, ft/s², Gal |
| [Force](./unit.force.en.md) | `force` | N, kN, dyn, kgf, lbf |
| [Pressure](./unit.pressure.en.md) | `pressure` | Pa, hPa, kPa, MPa, bar, mbar, atm, psi, mmHg, Torr, inHg, mH₂O |
| [Energy](./unit.energy.en.md) | `energy` | J, kJ, MJ, Wh, kWh, cal, kcal, BTU, eV |
| [Power](./unit.power.en.md) | `power` | W, kW, MW, CV, hp, BTU/h, kcal/h |
| [Angle](./unit.angle.en.md) | `angle` | rad, °, ′, ″, gon, rev |
| [Frequency](./unit.frequency.en.md) | `frequency` | Hz, kHz, MHz, GHz, rpm, rad/s |
| [Data](./unit.data.en.md) | `data` | bit, B, kB, MB, GB, TB, KiB, MiB, GiB, TiB, kbit, Mbit, Gbit |
| [Data rate](./unit.dataRate.en.md) | `dataRate` | bit/s, kbit/s, Mbit/s, Gbit/s, B/s, kB/s, MB/s, GB/s, MiB/s |
| [Flow rate](./unit.flow.en.md) | `flow` | m³/s, m³/h, L/s, L/min, L/h, gal/min |
| [Density](./unit.density.en.md) | `density` | kg/m³, g/cm³, kg/L, g/L, lb/ft³ |
| [Torque](./unit.torque.en.md) | `torque` | N·m, kgf·m, lbf·ft, lbf·in |
| [Fuel consumption](./unit.fuel.en.md) | `fuel` | L/100km, km/L, mpg US, mpg UK |

### General blocks

| Block | What it does |
|---|---|
| [Convert (from · to)](./unit.convert.en.md) | Converts with units that arrive as text (`"km/h"` → `"m/s"`) and finds the quantity by itself. |
| [SI prefixes (k, M, m, µ…)](./unit.prefix.en.md) | Goes from one prefix to another for any unit, also those not in the module (V, A, Ω, F…). |
| [Parse measure](./unit.parse.en.md) | From `"12.5 km"` gets the number, the unit and the quantity; if you want, it converts right away. |
| [Format measure](./unit.format.en.md) | From a number and a unit makes a text like `12.5 km`, also choosing the prefix (1500 m → 1.5 km). |
| [Units of a quantity](./unit.list.en.md) | The list of the units of a quantity, ready for a [Selection](../ui/ui.select.en.md). |

## Units as text

[Convert (from · to)](./unit.convert.en.md) and [Parse measure](./unit.parse.en.md) get units as text. The exact **symbol** in each quantity's table works, **upper and lower case included** (`kN` is the kilonewton, `kn` the knot; `Gal` is an acceleration, `gal` does not exist: write `gal US` or `gal UK`). Each unit also has other ways to write it, listed in the **Also written** column (for example `m2` for `m²`, `C` for `°C`, `um` for `µm`). Spaces before and after do not count.

Each symbol belongs to **one quantity only**: that is why the symbol alone tells which quantity it is.

## Precision

The factors are the exact ones of the definitions (1 in = 2.54 cm, 1 lb = 0.45359237 kg, 1 US gal = 3.785411784 L…). Results are rounded to **12 significant digits**, so the small errors of the computer's floating-point numbers do not show: 30 cm in metres gives `0.3`, not `0.30000000000000004`.

## Errors

Errors (a value that is not a number, an unknown unit, two units of different quantities, a temperature below absolute zero…) go out of the block's **Exception** port, or to the main console if nothing is linked to it. Each page lists the exact messages. Messages are in Italian, like all the engine's messages; the pages give an English gloss.

## See also

- [Round (Math.round)](../core/core.round.en.md) to round; [Sine (Math.sin)](../core/core.sin.en.md) and [Cosine (Math.cos)](../core/core.cos.en.md) for sine and cosine (in radians: see [Angle](./unit.angle.en.md))
- [Standard UI components](../ui/index.en.md) to show measures in a window
- [How a block works](../../ide/blocks.en.md)
