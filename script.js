const moduleInfo = {
 solar: ["Solar panel", "12V, 10–15W PV panel. Its positive and negative terminals feed the solar input of the 3S charge controller.", "PV + → controller SOLAR + · PV − → controller SOLAR −"],
 charger: ["3S solar charge controller", "Must be a controller designed for a 3S Li-ion battery with a 12.6V CC/CV charge profile. The panel connects to SOLAR terminals and the battery to BATTERY terminals.", "SOLAR +/− ← panel · BATTERY +/− → 3S pack"],
 battery: ["3S protected Li-ion battery pack", "Three cells in series: 11.1V nominal and 12.6V maximum when fully charged. Use a correctly rated 3S BMS/protection arrangement.", "Pack + → LM2596 IN+ · Pack − → LM2596 IN− / common DC ground"],
 buck: ["LM2596 buck converter", "Steps the battery-side DC voltage down to a regulated 5.0V rail. Adjust and measure the output before connecting the ESP32 or sensors.", "IN+ ← battery + · IN− ← GND · OUT+ → 5V/VIN · OUT− → common GND"],
 esp32: ["ESP32 DevKit V1 (ESP-WROOM-32)", "Main controller. Receives sensor data, processes thresholds and controls the buzzer driver. 5V/VIN is supplied by the LM2596; its 3V3 pin powers 3.3V modules.", "GPIO21/22 I²C · GPIO34 ACS712 · GPIO4 DS18B20 · GPIO27/26 HC-SR04 · GPIO17/18/23/19/16 RC522 · GPIO25 buzzer"],
 mpu: ["MPU6050 tilt / gyro sensor", "Measures acceleration and angular motion used to estimate pole tilt. Communicates with ESP32 over I²C.", "VCC → 3V3 · GND → GND · SDA → GPIO21 · SCL → GPIO22"],
 acs: ["ACS712 current sensor", "Provides an analog voltage proportional to measured current. The module is powered from 5V; scale its OUT signal before GPIO34 so the ESP32 ADC input remains within its allowed range.", "VCC → 5V · GND → GND · OUT → divider → GPIO34"],
 ds: ["DS18B20 temperature sensor", "Digital 1-Wire temperature sensor. A 4.7kΩ pull-up connects DATA to 3V3.", "VDD → 3V3 · GND → GND · DATA → GPIO4 · 4.7kΩ DATA-to-3V3"],
 sonar: ["HC-SR04 ultrasonic sensor", "Sends an ultrasonic pulse and measures its echo time to estimate distance. In this prototype it is used as a conductor-distance / sag demonstration input.", "VCC → 5V · GND → GND · TRIG → GPIO27 · ECHO → safe divider → GPIO26"],
 rfid: ["RC522 RFID reader", "Reads an RFID tag/card used to identify or check in at a pole. The RC522 uses 3.3V logic and SPI communication.", "3.3V → 3V3 · GND → GND · SDA/SS → GPIO17 · SCK → GPIO18 · MOSI → GPIO23 · MISO → GPIO19 · RST → GPIO16"],
 buzzer: ["5V active buzzer & transistor driver", "ESP32 GPIO25 controls a transistor driver. The transistor switches the buzzer's 5V supply; the GPIO does not power the buzzer directly.", "GPIO25 → driver IN · buzzer + → 5V · driver/buzzer − path → transistor · common GND"]
};

const detailTitle = document.getElementById("detailTitle");
const detailText = document.getElementById("detailText");
const detailPins = document.getElementById("detailPins");

function showModule(key) {
  const info = moduleInfo[key];
  if (!info) return;
  document.querySelectorAll(".module").forEach(el => el.classList.toggle("selected", el.dataset.module === key));
  detailTitle.textContent = info[0];
  detailText.textContent = info[1];
  detailPins.textContent = info[2];
}
document.querySelectorAll(".module").forEach(el => {
  el.addEventListener("click", () => showModule(el.dataset.module));
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showModule(el.dataset.module); }
  });
});

const stepCopy = [
  "The solar panel feeds the solar input of a controller suitable for a 3S Li-ion battery. The controller manages charging using the correct 12.6V CC/CV profile.",
  "The 3S battery stores the energy. Its nominal voltage is 11.1V and its fully charged voltage is 12.6V. A suitable 3S protection/BMS arrangement is required.",
  "The LM2596 buck converter reduces the battery-side voltage to a regulated 5.0V supply. The 5V rail powers the ESP32 VIN/5V input and 5V modules; ESP32 3V3 powers 3.3V modules.",
  "The ESP32 reads MPU6050 tilt over I²C, HC-SR04 distance using TRIG/ECHO, DS18B20 temperature over 1-Wire, ACS712 analog output, and RC522 tag data over SPI.",
  "The ESP32 firmware compares readings with configured thresholds. If a fault condition is detected, GPIO25 drives a transistor stage that switches the 5V active buzzer."
];
document.querySelectorAll(".step").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".step").forEach(x => x.classList.toggle("active", x === btn));
  document.getElementById("stepExplain").textContent = stepCopy[Number(btn.dataset.step)];
}));

function setMode(mode) {
  document.body.classList.remove("mode-power", "mode-signal");
  if (mode !== "all") document.body.classList.add(`mode-${mode}`);
  document.querySelectorAll(".actions .secondary").forEach(b => b.classList.remove("active"));
  document.getElementById(mode === "all" ? "showAll" : mode === "power" ? "powerOnly" : "signalOnly").classList.add("active");
}
document.getElementById("showAll").addEventListener("click", () => setMode("all"));
document.getElementById("powerOnly").addEventListener("click", () => setMode("power"));
document.getElementById("signalOnly").addEventListener("click", () => setMode("signal"));
document.getElementById("printBtn").addEventListener("click", () => window.print());

showModule("esp32");
