SMART POLE GUARD - GOVERNMENT DEMONSTRATION CIRCUIT VIEW

Open index.html in a modern browser. Keep index.html, style.css and script.js in the same folder.

What this project provides:
- Engineering-style SVG circuit visualization based on the supplied reference drawing.
- Clickable module blocks with supply, function and pin details.
- Power-only and signal-only highlighting.
- Exact pin-to-pin connection schedule.
- Click-through operating sequence for presentation.
- Print / presentation stylesheet.

Pin assignments represented from the supplied drawing:
MPU6050: VCC 3V3, GND, SDA GPIO21, SCL GPIO22
ACS712: VCC 5V, GND, OUT through divider to GPIO34 (12k series / 20k shunt as shown)
DS18B20: VDD 3V3, GND, DATA GPIO4 with 4.7k pull-up to 3V3
HC-SR04: VCC 5V, GND, TRIG GPIO27, ECHO through divider to GPIO26
RC522: 3V3, GND, SS GPIO17, SCK GPIO18, MOSI GPIO23, MISO GPIO19, RST GPIO16
Buzzer driver: input GPIO25; buzzer powered from 5V through transistor driver
Power: 3S pack to LM2596 input; LM2596 set to 5V; output supplies ESP32 VIN/5V and 5V modules; ESP32 3V3 rail supplies 3.3V modules.

IMPORTANT TECHNICAL REVIEW:
1. The HC-SR04 ECHO divider values shown in the reference (1k series and 2.2k to ground) yield approximately 3.44V from a 5V ECHO signal. That can exceed the ESP32's safe GPIO voltage. The drawing should be revised to a divider that keeps ECHO <= 3.3V, e.g. 1k series and 1.8k to ground (about 3.21V at 5V).
2. The ACS712 output divider must be checked with a meter across the full current range. The ESP32 GPIO34 input must remain within the ADC input range.
3. Use a 3S Li-ion charge controller with 12.6V CC/CV charging and a correctly rated 3S BMS. Confirm panel input voltage/current compatibility.
4. The buzzer must be switched by a transistor/MOSFET driver, not directly from GPIO25.
5. The 5V output of LM2596 must be measured and adjusted before connecting the ESP32. Grounds must be common on the low-voltage DC side.
6. This is an educational low-voltage prototype. Do not connect it to energized utility lines. It is a visual connection/operating explanation, not a SPICE electrical simulation or certification drawing.

The diagram is based on the supplied image's pin summary. A few schematic wire routes are schematic guides rather than a manufacturing-grade netlist. Verify every terminal against the actual module silkscreen and hardware before powering.
