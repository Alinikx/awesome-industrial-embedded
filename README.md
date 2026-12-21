# Awesome Industrial Embedded [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

Industrial embedded systems engineering: firmware, electronics, real-time control, industrial networks, validation, and manufacturing.

## Contents

- [Microcontrollers](#microcontrollers)
- [Embedded Firmware](#embedded-firmware)
- [RTOS](#rtos)
- [Industrial Communication](#industrial-communication)
- [EtherCAT](#ethercat)
- [CAN and CANopen](#can-and-canopen)
- [RS485 and Modbus](#rs485-and-modbus)
- [Motor Control](#motor-control)
- [Robotics](#robotics)
- [Encoders and Sensors](#encoders-and-sensors)
- [PCB Design](#pcb-design)
- [Power Electronics](#power-electronics)
- [EMC/ESD](#emcesd)
- [Functional Safety](#functional-safety)
- [Embedded Cybersecurity](#embedded-cybersecurity)
- [Debugging and Testing](#debugging-and-testing)
- [Simulation](#simulation)
- [Open Hardware](#open-hardware)
- [Reference Designs](#reference-designs)
- [Reliability and Manufacturing](#reliability-and-manufacturing)
- [Technical Documentation](#technical-documentation)

## Microcontrollers

- [ESP-IDF](https://github.com/espressif/esp-idf) - Espressif development framework for supported ESP32 devices.
- [MPLAB Harmony 3 Core](https://github.com/Microchip-MPLAB-Harmony/core) - Middleware and system services for Microchip Harmony-based firmware.
- [NXP MCUXpresso SDK](https://github.com/nxp-mcuxpresso/mcuxsdk-manifests) - Manifest repository for the modular MCUXpresso SDK distribution.
- [RP-series SDK](https://github.com/raspberrypi/pico-sdk) - C and C++ development support for Raspberry Pi microcontrollers.
- [STM32Cube MCU Packages](https://github.com/STMicroelectronics/STM32Cube_MCU_Overall_Offer) - Official firmware packages for STM32 device families, including peripheral drivers and examples.

## Embedded Firmware

- [Arm CMSIS 6](https://github.com/ARM-software/CMSIS_6) - Standardized Cortex-M software interfaces, core headers and device support conventions.
- [CMSIS-DSP](https://github.com/ARM-software/CMSIS-DSP) - Signal processing library with optimized numerical kernels for Arm processors.
- [Embedded Rust Book](https://docs.rust-embedded.org/book/) - Introduction to bare-metal Rust development and embedded abstractions.
- [LittleFS](https://github.com/littlefs-project/littlefs) - Filesystem designed for flash-backed microcontroller storage with power-loss resilience.
- [nanopb](https://github.com/nanopb/nanopb) - Compact Protocol Buffers implementation tailored to constrained systems.
- [PlatformIO Core](https://github.com/platformio/platformio-core) - Command-line build and dependency management for embedded projects.

## RTOS

- [Apache NuttX](https://github.com/apache/nuttx) - RTOS providing POSIX-oriented interfaces on embedded targets.
- [Eclipse ThreadX](https://github.com/eclipse-threadx/threadx) - Real-time kernel for resource-constrained systems.
- [FreeRTOS Kernel](https://github.com/FreeRTOS/FreeRTOS-Kernel) - Small real-time kernel with scheduling, synchronization and inter-task communication.
- [RT-Thread](https://github.com/RT-Thread/rt-thread) - Embedded operating system with kernel, device framework and middleware.
- [Zephyr](https://github.com/zephyrproject-rtos/zephyr) - Real-time operating system with device drivers, networking and board support.

## Industrial Communication

- [Eclipse Paho MQTT C](https://github.com/eclipse-paho/paho.mqtt.c) - MQTT client libraries for native C applications.
- [Eclipse Sparkplug](https://sparkplug.eclipse.org/) - Industrial MQTT interoperability specification and ecosystem.
- [EtherNet/IP Adapter OpENer](https://github.com/EIPStackGroup/OpENer) - EtherNet/IP adapter stack for embedded applications.
- [OPC Foundation Online Reference](https://reference.opcfoundation.org/) - Online reference for OPC UA specifications and information models.
- [open62541](https://github.com/open62541/open62541) - C implementation of OPC UA for interoperable industrial applications.

## EtherCAT

- [IgH EtherCAT Master](https://gitlab.com/etherlab.org/ethercat) - EtherCAT master implementation for Linux-based real-time systems.
- [LinuxCNC EtherCAT](https://github.com/linuxcnc-ethercat/linuxcnc-ethercat) - HAL integration for EtherCAT devices in LinuxCNC systems.
- [Microchip LAN9252](https://www.microchip.com/en-us/product/LAN9252) - Official product documentation for the EtherCAT slave controller.
- [SOEM](https://github.com/OpenEtherCATsociety/SOEM) - Lightweight EtherCAT master library for process-data exchange.
- [SOES](https://github.com/OpenEtherCATsociety/SOES) - EtherCAT slave stack targeting embedded controllers.

## CAN and CANopen

- [can-utils](https://github.com/linux-can/can-utils) - Linux command-line tools for CAN traffic inspection and generation.
- [CANopenNode](https://github.com/CANopenNode/CANopenNode) - Portable CANopen protocol stack for embedded devices.
- [cantools](https://github.com/cantools/cantools) - CAN database parsing and frame encoding or decoding tools.
- [python-can](https://github.com/hardbyte/python-can) - Python interface for transmitting, receiving and logging CAN frames.
- [SocketCAN](https://docs.kernel.org/networking/can.html) - Linux kernel documentation for CAN networking interfaces.

## RS485 and Modbus

- [libmodbus](https://github.com/stephane/libmodbus) - C library supporting Modbus RTU and TCP communication.
- [MinimalModbus](https://github.com/pyhys/minimalmodbus) - Python library for Modbus RTU and ASCII instruments.
- [Modbus Specifications](https://www.modbus.org/modbus-specifications) - Official Modbus protocol specification collection.
- [PyModbus](https://github.com/pymodbus-dev/pymodbus) - Python Modbus client and server implementation.
- [pySerial](https://github.com/pyserial/pyserial) - Cross-platform serial port access for diagnostic and automation scripts.

## Motor Control

- [Moteus](https://github.com/mjbots/moteus) - Motor controller hardware and firmware for robotic servo applications.
- [SimpleFOC](https://github.com/simplefoc/Arduino-FOC) - Embedded field-oriented control library for supported motor and sensor configurations.
- [TI Motor Control SDK](https://www.ti.com/tool/C2000WARE-MOTORCONTROL-SDK) - Software and examples for real-time motor control on C2000 microcontrollers.
- [VESC Firmware](https://github.com/vedderb/bldc) - Firmware for brushless motor controllers with control and configuration features.

## Robotics

- [micro-ROS](https://github.com/micro-ROS/micro_ros_setup) - Build and configuration tooling for ROS 2 integration on microcontrollers.
- [MoveIt 2](https://github.com/moveit/moveit2) - Motion planning and manipulation software for ROS 2.
- [Pinocchio](https://github.com/stack-of-tasks/pinocchio) - Rigid-body dynamics algorithms for robot modeling and control.
- [ROS 2 Documentation](https://github.com/ros2/ros2_documentation) - Source repository for ROS 2 concepts, interfaces and tutorials.
- [ros2_control](https://github.com/ros-controls/ros2_control) - Framework for connecting robot controllers to hardware interfaces.

## Encoders and Sensors

- [AS5600](https://github.com/RobTillaart/AS5600) - Arduino library for magnetic rotary position measurement.
- [BiSS Interface](https://biss-interface.com/) - Technical information about the BiSS sensor communication interface.
- [Bosch Sensor API](https://github.com/boschsensortec/BMI270_SensorAPI) - Driver API for the BMI270 inertial measurement sensor.
- [Linux Industrial I/O](https://docs.kernel.org/driver-api/iio/intro.html) - Linux kernel framework for acquiring industrial sensor data.
- [ST MEMS Standard C Drivers](https://github.com/STMicroelectronics/STMems_Standard_C_drivers) - Portable C drivers for supported ST motion and environmental sensors.

## PCB Design

- [InteractiveHtmlBom](https://github.com/openscopeproject/InteractiveHtmlBom) - Interactive assembly and inspection documentation from PCB design data.
- [KiBot](https://github.com/INTI-CMNB/KiBot) - Automation of KiCad manufacturing outputs and documentation.
- [KiCad](https://www.kicad.org/) - Open-source schematic capture and PCB layout suite.
- [KiCad Library Conventions](https://klc.kicad.org/) - Rules for consistent schematic symbols, footprints and models.
- [SKiDL](https://devbisme.github.io/skidl/) - Python-based schematic connectivity and netlist generation.

## Power Electronics

- [LTspice](https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html) - Proprietary, no-cost SPICE simulator for analog and power circuit exploration.
- [TI Boost Converter Power Stage](https://www.ti.com/lit/an/slva061/slva061.pdf) - Analysis of the boost converter power stage and operating modes.
- [TI Buck Converter Power Stage](https://www.ti.com/lit/an/slva057/slva057.pdf) - Application report introducing buck converter power stage operation.
- [TI Power Stage Designer](https://www.ti.com/tool/POWERSTAGE-DESIGNER) - Vendor-supplied calculation tool for evaluating switching converter power stages.
- [TI Power Supply Design Seminar](https://www.ti.com/design-resources/seminars/power-supply-design-seminar-psds.html) - Technical papers and training on practical power conversion design.

## EMC/ESD

- [Analog Devices MT-031](https://www.analog.com/media/en/training-seminars/tutorials/MT-031.pdf) - Tutorial on grounding and mixed-signal system design.
- [Analog Devices MT-101](https://www.analog.com/media/en/training-seminars/tutorials/MT-101.pdf) - Tutorial covering supply bypassing and decoupling practices.
- [IEC Electromagnetic Compatibility](https://www.iec.ch/emc) - Standards organization resources on electromagnetic compatibility.
- [TI ESD Protection Layout Guide](https://www.ti.com/lit/an/slva680a/slva680a.pdf) - Application report on PCB layout for transient protection devices.
- [TI RS-485 Design Guide](https://www.ti.com/lit/an/slla272d/slla272d.pdf) - Practical guidance on differential bus topology, termination and noise immunity.

## Functional Safety

- [AUTOSAR Standards](https://www.autosar.org/standards) - Software architecture specifications for automotive embedded systems.
- [CBMC](https://github.com/diffblue/cbmc) - Bounded model checker for C and C++ program properties.
- [IEC Functional Safety](https://www.iec.ch/functional-safety) - Standards organization overview of functional safety concepts and IEC 61508.
- [MISRA](https://misra.org.uk/) - Organization publishing coding guidance for critical systems.
- [NASA FRET](https://github.com/NASA-SW-VnV/fret) - Requirements authoring and formalization tool for verification workflows.

## Embedded Cybersecurity

- [Mbed TLS](https://github.com/Mbed-TLS/mbedtls) - Cryptography and TLS library for embedded applications.
- [MCUboot](https://github.com/mcu-tools/mcuboot) - Secure bootloader with image validation and firmware update mechanisms.
- [NIST SP 800-82 Rev. 3](https://doi.org/10.6028/NIST.SP.800-82r3) - Guidance for securing operational technology systems.
- [PSA Certified API](https://arm-software.github.io/psa-api/) - Specifications for portable security and cryptographic interfaces.
- [Trusted Firmware-M](https://trustedfirmware-m.readthedocs.io/en/latest/) - Reference implementation of security services for supported microcontrollers.

## Debugging and Testing

- [Ceedling](https://github.com/ThrowTheSwitch/Ceedling) - Build and test automation for C projects using mocks and unit tests.
- [Cppcheck](https://github.com/cppcheck-opensource/cppcheck) - Static analysis tool for detecting issues in C and C++ code.
- [OpenOCD](https://openocd.org/) - On-chip debugging and programming for supported target processors.
- [probe-rs](https://github.com/probe-rs/probe-rs) - Embedded debugging and flashing tools supporting multiple probe interfaces.
- [Unity](https://github.com/ThrowTheSwitch/Unity) - C unit testing framework suitable for embedded software.

## Simulation

- [Gazebo Sim](https://github.com/gazebosim/gz-sim) - Robotics simulation engine with physics and sensor integration.
- [ngspice](https://ngspice.sourceforge.io/) - Open-source SPICE circuit simulator.
- [OpenModelica](https://openmodelica.org/) - Equation-based modeling and simulation environment.
- [QEMU](https://www.qemu.org/) - System and processor emulation for software development.
- [Renode](https://github.com/renode/renode) - Simulation of embedded processors, peripherals and interconnected devices.

## Open Hardware

- [BeagleBone Black](https://docs.beagleboard.org/boards/beaglebone/black/) - Board documentation and design resources for an embedded Linux platform.
- [Glasgow Interface Explorer](https://github.com/GlasgowEmbedded/glasgow) - Hardware and software for programmable digital interface experimentation.
- [Olimex ESP32-C3-DevKit-Lipo](https://github.com/OLIMEX/ESP32-C3-DevKit-Lipo) - Hardware design resources for a RISC-V microcontroller development board with USB.
- [Olimex ESP32-EVB](https://github.com/OLIMEX/ESP32-EVB) - Board design files for an ESP32 platform with Ethernet and relay outputs.
- [Olimex ESP32-POE](https://github.com/OLIMEX/ESP32-POE) - Design files for an Ethernet-connected ESP32 board with power over Ethernet.

## Reference Designs

- [Analog Devices Reference Designs](https://www.analog.com/en/resources/reference-designs.html) - Circuit reference designs for signal conditioning and system integration.
- [CN0549](https://www.analog.com/en/resources/reference-designs/circuits-from-the-lab/cn0549.html) - Reference system for vibration-based condition monitoring.
- [Microchip Reference Designs](https://www.microchip.com/en-us/tools-resources/reference-designs) - Implementation examples and associated engineering documentation.
- [TI TIDA-010025](https://www.ti.com/tool/TIDA-010025) - Three-phase inverter design with isolated gate drive and current sensing, including engineering collateral.

## Reliability and Manufacturing

- [Gerber Format](https://www.ucamco.com/en/gerber) - Official Gerber format specifications for PCB fabrication data.
- [IPC Standards](https://www.electronics.org/ipc-standards) - Industry standards for electronics design, assembly and acceptance.
- [KiCost](https://github.com/hildogjr/KiCost) - BOM cost estimation and distributor sourcing analysis.
- [NASA Electronic Parts and Packaging](https://nepp.nasa.gov/) - Technical publications on electronic component reliability and packaging.
- [NASA Technical Standards System](https://standards.nasa.gov/standard/nasa/nasa-std-87394) - NASA workmanship requirements for cable and harness assemblies.
- [OpenPnP](https://github.com/openpnp/openpnp) - Software for operating automated pick-and-place equipment.

## Technical Documentation

- [Arm ABI](https://github.com/ARM-software/abi-aa) - Application binary interface specifications for Arm architectures.
- [Doxygen](https://www.doxygen.nl/) - Source-based API documentation generator.
- [Linux Kernel Documentation](https://docs.kernel.org/) - Kernel development, device driver and subsystem references.
- [RISC-V Specifications](https://riscv.org/specifications/ratified/) - Instruction set and technical specifications for RISC-V architectures.
- [Sphinx](https://www.sphinx-doc.org/) - Documentation toolchain for maintaining structured technical manuals.

## Contributing

See the [contribution guidelines](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md).

## Footnotes

- The initial list contains AI-assisted editorial suggestions. Source pages were retrieved on 2026-12-21; independent human review and practical evaluation are still pending. Source availability does not establish current maintenance, correctness, or suitability for a particular industrial system.
- This list includes open-source projects, standards portals, manufacturer documentation and vendor tools. A reference link is not a grant of rights. Check the original license, commercial terms, supported versions and certification scope before use.
- Safety and cybersecurity references are starting points for engineering research, not a substitute for application-specific assessment, applicable standards or independent validation.
- See the [roadmap](ROADMAP.md), [changelog](CHANGELOG.md) and [maintenance guide](MAINTENANCE.md).
