# Crowd Management System | IoT-Based Crowd Monitoring & Alerting System

**Smart Occupancy Monitoring • Real-Time Web Dashboard • IoT-Based Alerts**

Crowd Management System is an IoT-based crowd monitoring and alerting system designed to monitor occupancy in public spaces and controlled environments. It combines an ESP32-powered hardware prototype with a Node.js server and a web-based dashboard to track entry and exit movements, monitor occupancy changes, and identify overcrowding conditions.

The system uses IR sensors to detect people entering and leaving an area. The ESP32 processes the sensor inputs and transmits occupancy updates to a Node.js server through Wi-Fi HTTP POST requests. The web dashboard retrieves the information through HTTP APIs and presents occupancy updates for remote monitoring.

The project aims to reduce dependence on manual crowd counting and provide a simple, accessible solution for occupancy monitoring and capacity management.

---

## Key Features

- **Automated Occupancy Counting:** Uses separate IR sensors to detect entry and exit movements.
- **ESP32-Based Processing:** Processes sensor inputs and maintains the estimated occupancy count.
- **Wi-Fi Communication:** Transmits occupancy updates to the server using HTTP POST requests.
- **Node.js Backend:** Receives and processes occupancy data through HTTP APIs.
- **Web-Based Dashboard:** Provides a centralized interface to monitor occupancy changes.
- **Capacity Monitoring:** Tracks occupancy against a configurable maximum limit of 10 people.
- **Visual and Audio Alerts:** Uses a green LED for normal occupancy and a red LED with a buzzer when capacity is reached.
- **Remote Monitoring:** Allows occupancy information to be viewed through the web application.

## System Architecture

Crowd Eye follows a three-layer architecture consisting of the hardware monitoring unit, backend server, and web dashboard.

```text
┌────────────────────────────────────┐
│          HARDWARE LAYER            │
│                                    │
│  ESP32 + Entry IR Sensor           │
│       + Exit IR Sensor             │
│       + LCD + LEDs + Buzzer        │
│                                    │
└─────────────────┬──────────────────┘
                  │
                  │ Wi-Fi HTTP POST
                  ▼
┌────────────────────────────────────┐
│          BACKEND LAYER             │
│                                    │
│           Node.js Server           │
│                                    │
│       HTTP API Endpoints           │
│                                    │
└─────────────────┬──────────────────┘
                  │
                  │ HTTP API
                  ▼
┌────────────────────────────────────┐
│         PRESENTATION LAYER         │
│                                    │
│          Web Dashboard             │
│                                    │
│     Occupancy Monitoring           │
│     Status and Updates             │
│                                    │
└────────────────────────────────────┘
```

### Data Flow

1. The IR sensors detect entry and exit movements.
2. The ESP32 updates the estimated occupancy count.
3. The ESP32 connects to Wi-Fi and sends occupancy information to the Node.js server through HTTP POST requests.
4. The Node.js server receives and processes the incoming data.
5. The web dashboard obtains occupancy information through HTTP APIs and displays the latest available status.
6. The hardware provides local visual and audible alerts when the occupancy reaches the configured capacity.

## Technology Stack

| Layer | Technologies |
|---|---|
| Microcontroller | ESP32 DevKit V1 |
| Sensors | Infrared (IR) Sensors |
| Hardware Outputs | LCD, LEDs, Buzzer |
| Embedded Programming | C/C++ (Arduino IDE) |
| Communication | Wi-Fi, HTTP POST |
| Backend | Node.js |
| API Communication | HTTP APIs |
| Frontend | Web Technologies |

## Hardware Components

| Component | Quantity |
|---|---:|
| ESP32 DevKit V1 | 1 |
| IR Sensors | 2 |
| 16×2 LCD with I²C | 1 |
| Green LED | 1 |
| Red LED | 1 |
| Buzzer | 1 |
| Breadboard and Jumper Wires | As required |

### ESP32 Pin Configuration

| Component | GPIO Pin |
|---|---|
| Entry IR Sensor | GPIO 26 |
| Exit IR Sensor | GPIO 27 |
| LCD SDA | GPIO 21 |
| LCD SCL | GPIO 22 |
| Green LED | GPIO 18 |
| Red LED | GPIO 19 |
| Buzzer | GPIO 25 |

## Getting Started

### Prerequisites

- Arduino IDE
- ESP32 Board Package
- Node.js and npm
- Two IR sensors and other required hardware components
- Wi-Fi network
- Modern web browser

### 1. Hardware Setup

1. Connect the ESP32, IR sensors, LCD, LEDs, and buzzer according to the pin configuration.
2. Open the embedded program in Arduino IDE.
3. Configure the Wi-Fi credentials and backend server endpoint in the firmware.
4. Select the appropriate ESP32 board and COM port.
5. Upload the program to the ESP32.

### 2. Software Setup

Navigate to the backend directory:

```bash
npm install
node server.js
```

Configure the required environment variables and start the Node.js server using the start command defined in `package.json`.

### 3. Run the Application

1. Ensure the ESP32 and server are connected to the appropriate network.
2. Start the Node.js backend.
3. Launch the web application using "http://localhost:3000".
4. Open the dashboard in a browser.
5. Trigger the entry and exit sensors to observe occupancy updates.

## Applications

- Educational institutions and classrooms.
- Shopping malls and retail stores.
- Hospitals and healthcare facilities.
- Auditoriums and event venues.
- Railway stations and bus terminals.
- Offices and commercial buildings.
- Exhibition centres and public spaces.

## Limitations

- Counting accuracy depends on sensor positioning and reliable detection.
- Closely spaced movements may cause missed or repeated detections.
- Monitoring is limited to designated entry and exit points.
- Network connectivity is required for web-based remote monitoring.
- The current prototype does not perform camera-based crowd density analysis or AI-based behaviour recognition.

## Future Enhancements

- **AI-Based Crowd Analysis:** Analyse crowd behaviour and identify unusual movement patterns.
- **Camera Integration:** Use computer vision for more comprehensive crowd density estimation.
- **Mobile Notifications:** Send real-time alerts to security personnel.
- **Cloud Integration:** Store occupancy records for historical analysis.
- **Crowd Prediction:** Predict overcrowding using historical occupancy data.
- **GPS-Based Monitoring:** Extend the platform to multiple locations.
- **Advanced Analytics:** Introduce occupancy trends, peak-hour analysis, and historical reports.

## Project Information

| Detail | Description |
|---|---|
| Project Name | Crowd Eye |
| Category | IoT / Smart Monitoring |
| Project Type | Hardware + Web Application |
| Institution | Chennai Institute of Technology |
| Department | Computer Science and Engineering |
| Course | Design Thinking (HS6103) |

---

## Contributing

Contributions, suggestions, and improvements are welcome. You can fork the repository, create a feature branch, and submit a pull request.

---

**Crowd Eye | Making occupancy monitoring smarter, simpler, and more accessible.**
