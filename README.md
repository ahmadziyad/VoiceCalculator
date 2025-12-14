# Prompt Based Calculator

A modern web-based calculator that combines a traditional user interface with a natural language "AI Assistant" to perform calculations. Built with FastAPI and Vanilla JavaScript.

![Project Preview](placeholder_if_you_had_one)

## 🚀 Features

-   **Dual Interface**: Use the classic calculator buttons or the chat window side-by-side.
-   **Natural Language Processing**: Type commands like *"Add 5 and 10"* or *"Divide 100 by 20"* and the app understands.
-   **Real-time Synchronization**: Calculations from the chat automatically update the main calculator display.
-   **FastAPI Backend**: High-performance backend handling the calculation logic and parsing.
-   **Responsive Design**: Clean and modern UI with a dark theme.

## 🛠️ Tech Stack

-   **Backend**: Python, FastAPI, Uvicorn
-   **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
-   **Styling**: Custom CSS with Flexbox/Grid

## 📦 Installation

1.  **Clone the repository** (or navigate to the project directory):
    ```bash
    cd c:/Master/Data_Science_Quick_Guide/Project/VoiceCalculator
    ```

2.  **Install Dependencies**:
    You need Python installed. Then run:
    ```bash
    pip install fastapi uvicorn
    ```

## 🏃‍♂️ Usage

1.  **Start the Server**:
    Run the following command in your terminal:
    ```bash
    uvicorn main:app --reload
    ```

2.  **Open the Application**:
    Open your web browser and go to:
    ```
    http://localhost:8000
    ```

3.  **Calculate**:
    -   **Buttons**: Click numbers and operators like a standard calculator.
    -   **Chat**: Type in the input box, e.g., *"Calculate 50 times 3"* or *"Sum of 12 and 8"*, and press Enter or Send.

## 📡 API Endpoints

The backend provides the following JSON APIs:

-   `POST /calculate`: Performs basic arithmetic (used by the buttons).
-   `POST /chat`: Parses text for numbers and operations (used by the chat).
-   `GET /add`, `/subtract`, `/multiply`, `/divide`: Simple utility endpoints.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!
