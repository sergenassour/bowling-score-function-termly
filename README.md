# Bowling Score Function

---

## **Getting Started**

### **Install Dependencies**
```bash
curl -fsSL https://bun.sh/install
```
```bash
bun install
```

### **Run the Interactive CLI**
```bash
bun run src/cli.ts
```

### **Run Tests**
```bash
bun test
bun test --coverage
```

---

## **What was done**
- Chose to use bun instead of node.js:
    - more modern
    - it helps replace a bunch of dev dependencies:
    - faster execution
    - built-in typescript support
    - simple test runner
- Implemented the core function to calculate the total score of a bowling game
- Input: An array of frames, where each frame contains 1 to 3 rolls depending on game state.
- Rules of the game were implemented
- Input validation:
    - used zod for schema-based validation
        - ensures each frame's rolls are valid
        - rejects invalid inputs
- Built a CLI Integration
    - Users can pass frames as JSON via CLI arguments
- Used bun test's runner for:
    - scoring logic using unit tests
    - validation tests for invalid inputs
    - CLI tests to verify interactive mode
