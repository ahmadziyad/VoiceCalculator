from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CalculationRequest(BaseModel):
    num1: float
    num2: float
    operator: str

@app.post("/calculate")
async def calculate(request: CalculationRequest):
    num1 = request.num1
    num2 = request.num2
    op = request.operator

    if op == "+":
        result = num1 + num2
    elif op == "-":
        result = num1 - num2
    elif op == "*":
        result = num1 * num2
    elif op == "/":
        if num2 == 0:
            raise HTTPException(status_code=400, detail="Division by zero is not allowed")
        result = num1 / num2
    else:
        raise HTTPException(status_code=400, detail="Invalid operator")

    return {"result": result}

# Individual endpoints for easier Swagger testing
@app.get("/add")
async def add(num1: float, num2: float):
    return {"result": num1 + num2}

@app.get("/subtract")
async def subtract(num1: float, num2: float):
    return {"result": num1 - num2}

@app.get("/multiply")
async def multiply(num1: float, num2: float):
    return {"result": num1 * num2}

@app.get("/divide")
async def divide(num1: float, num2: float):
    if num2 == 0:
        raise HTTPException(status_code=400, detail="Division by zero")
    return {"result": num1 / num2}


class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat(request: ChatRequest):
    message = request.message.lower()
    import re

    # Simple regex to find numbers
    numbers = [float(s) for s in re.findall(r'-?\d+\.?\d*', message)]
    
    if len(numbers) < 2:
        return {"response": "I need at least two numbers to calculate.", "result": None}

    result = None
    operation = None

    if any(word in message for word in ["add", "sum", "plus", "+"]):
        result = sum(numbers)
        operation = "addition"
    elif any(word in message for word in ["subtract", "minus", "difference", "-"]):
        result = numbers[0]
        for n in numbers[1:]:
            result -= n
        operation = "subtraction"
    elif any(word in message for word in ["multiply", "times", "product", "*"]):
        result = 1
        for n in numbers:
            result *= n
        operation = "multiplication"
    elif any(word in message for word in ["divide", "quotient", "/"]):
        result = numbers[0]
        for n in numbers[1:]:
            if n == 0:
                return {"response": "Cannot divide by zero.", "result": None}
            result /= n
        operation = "division"
    else:
        return {"response": "I didn't understand the operation. Try 'add', 'subtract', 'multiply', or 'divide'.", "result": None}

    return {"response": f"The result of {operation} is {result}", "result": result}

# Serve static files
app.mount("/", StaticFiles(directory="static", html=True), name="static")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
