import { EventEmitter } from "events";

const myEmitter = new EventEmitter();

function greetHandler() {
  console.log("Hello world");
}

function goodByeHandler() {
  console.log("See you soon, World");
}

// Register event listeners
myEmitter.on("greet", greetHandler);
myEmitter.on("goodbye", goodByeHandler);

// Emit events
myEmitter.emit("greet");
myEmitter.emit("goodbye");

// Error handling
myEmitter.on("error", (err) => {
  console.log("An error occurred: ", err);
});

// Simulate error
myEmitter.emit("error", new Error("Something went wrong"));
