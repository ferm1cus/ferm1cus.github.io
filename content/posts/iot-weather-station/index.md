---
title: "Making an IoT Weather Station with ESP32! (My first IoT project)"
description: "And how you can make yours too!"
date: 2026-11-26
---

## Introduction

For this project I'm buildinf an IoT weather station with an ESP32 microcontroller and an BME280 sensor. The idea came from seeing all the interesting hardware and IoT projects folks on instagram were making. Naturally, curiosity got the better of me, and I decided to take the plunge!

Of course, this being my first IoT project it didn't come without all the challenges. Especially with trying to digest all the new concepts like I2C and MQTT. Working through all of it taught me a lot about hardware and deepened my curiosity, so while this might be my first IoT project, it certaintly won't be my last. 

Now without further ado, the write-up. And as always, feel free to follow along if you'd like! :)

## Schema & Hardware Description

{{<figure src="assets/weather_bb.png" caption="Schematic diagram of the ESP32 weather station made in [Fritzing](https://fritzing.org/)">}}

I've used the ESP32 DevKit v1 microcontroller. For those who don't know, it comes with built-in WiFi (and bluetooth support), and was surprisingly the cheapest option between Arduino UNO and Raspberry Pi Pico (would highly recommend starting with an ESP32!). Additionally, the BME280 sensor was used to read temperature, humidity and pressure data that's sent to the ESP32 over I$^2$C, which are then displayed on an SSD1306 0.96" monochrome OLED display. All the components are mounted onto a breadboard.

> [!info] I$^2$C Protocol
> I$^2$C (Inter-Integrated Circuit) is a synchronous serial communication protocol which uses the Serial Data Line (SDA) and Serial Clock Line (SCL) to connect controller devices such as microcontrollers and processors with target devices such as peripheral devices [^1]. In this project the SDA and SCL utilizes the GPIO 21 and 22 pins on the ESP32, respectively. I$^2$C is half-duplex communication, which means there's only one single controller/target device which is sending data on the bus at a time.

## Boilerplate Code

[PlatformIO](https://platformio.org/) on VSCode was used as the dev environment, but [Arduino IDE](https://www.arduino.cc/en/software/) also works since I'll be using the Arduino Framework, which if you're familiar with would look something like this:

```cpp  {title="src/main.cpp"}
#include <Arduino.h>

void setup() {
  // put your setup code here, to run once:
}

void loop() {
  // put your main code here, to run repeatedly:
}
```

This is the boilerplate code. `setup()` executes whatever code is in it once, this is where you configure and initialize peripherals and services, etc. `loop()` loops through the main code which contains the application login.

Before we can write any sensor code we need to initialize I2C, this can be done with `Wire.begin(21, 22)` in `setup()` with the `#include <Wire.h>` preprocessor directive. This configures the ESP32's GPIO 21 and 22 pins as SDA and SDL, respectively. Now we can use these pins to communicate directly with the BME280 and OLED display over I2C.

> [!warning]+ Check your devboard's datasheet!
> GPIO 21 (SDA) and GPIO 22 (SCL) are the defaults on most ESP32 devboards, but be sure to verify your ESP32 variant and check it's datasheet! Variants like the ESP32-S3 uses GPIO 8 for SDA and GPIO 9 for SCL.

We'll also be printing debug info into the **Serial Monitor**, which we can use `Serial` to interface with.

## Reading BME280 Sensor Data

To use the BME280 sensor

## Displaying BME280 readings on OLED display

## Connecting to WiFi

## Timestamps with NTP

## Azure IoT Hub

## Sending telementry over MQTT

## Front End


[^1]: [A Basic Guide to I2C (Texas Instrument), Joseph Wu](http://ti.com/lit/an/sbaa565/sbaa565.pdf?ts=1796708603403&ref_url=https%253A%252F%252Fwww.ti.com%252Fsitesearch%252Fen-us%252Fdocs%252Funiversalsearch.tsp%253FlangPref%253Den-US%2526nr%253D103213%2526searchTerm%253Di2c)

<!--[^4]: [ESP32 Client-Server Wi-Fi Communication Between Two Boards](https://randomnerdtutorials.com/esp32-client-server-wi-fi/)

[^2]: [ESP32 NTP Client-Server: Get Date and Time (Arduino IDE)](https://randomnerdtutorials.com/esp32-date-time-ntp-client-server-arduino/)

[^3]: [](https://randomnerdtutorials.com/esp32-cloud-mqtt-broker-sim800l/)-->

<!--get date [^2]

cloud [^3]

wifi [^4]-->