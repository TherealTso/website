import { useState } from "react";
import "./App.css";

const principles = [
  {
    id: "encapsulation",
    title: "Encapsulation",
    icon: "⬡",
    tagline: "Bundle data with the methods that operate on it",
    description:
      "Encapsulation is the practice of wrapping an object's data (attributes) and the methods (functions) that operate on that data into a single unit — a class. It restricts direct access to some components, protecting the internal state from unintended interference and misuse.",
    example: `class BankAccount {
  #balance = 0; // private field

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
    }
  }

  getBalance() {
    return this.#balance; // controlled access
  }
}

const account = new BankAccount();
account.deposit(500);
account.withdraw(100);
console.log(account.getBalance()); // 400
// account.#balance → Error! Private field.`,
    benefits: [
      { label: "Data Protection", desc: "Internal state is shielded from outside interference." },
      { label: "Modularity", desc: "Each class manages its own data independently." },
      { label: "Controlled Access", desc: "Getters and setters define exactly how data is read or changed." },
      { label: "Easier Debugging", desc: "Bugs are isolated within the class that owns the data." },
    ],
  },
  {
    id: "abstraction",
    title: "Abstraction",
    icon: "◈",
    tagline: "Hide complexity, expose only what is necessary",
    description:
      "Abstraction means exposing only the relevant, high-level details to the user while hiding the complex internal implementation. It lets you interact with objects without needing to understand the low-level mechanics — much like driving a car without knowing how the engine works.",
    example: `class CoffeeMachine {
  // Complex internals — hidden from the user
  #heatWater() {
    console.log("Heating water to 94°C...");
  }

  #grindBeans() {
    console.log("Grinding to medium coarseness...");
  }

  #pressurize() {
    console.log("Applying 9 bars of pressure...");
  }

  // Simple public interface — all the user needs
  brewCoffee() {
    this.#heatWater();
    this.#grindBeans();
    this.#pressurize();
    return "☕ Your coffee is ready!";
  }
}

const machine = new CoffeeMachine();
console.log(machine.brewCoffee());
// User doesn't care how — just that it works.`,
    benefits: [
      { label: "Simplicity", desc: "Users interact with a clean, high-level interface." },
      { label: "Reduced Complexity", desc: "Implementation details stay hidden and manageable." },
      { label: "Loose Coupling", desc: "Internal changes don't affect the external interface." },
      { label: "Ease of Use", desc: "Complex systems become straightforward to operate." },
    ],
  },
  {
    id: "inheritance",
    title: "Inheritance",
    icon: "⬢",
    tagline: "Derive new classes from existing ones",
    description:
      "Inheritance allows a class (child or subclass) to acquire the properties and methods of another class (parent or superclass). This promotes code reuse and establishes a natural hierarchy between related objects, letting you build on existing logic rather than rewriting it from scratch.",
    example: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return \`\${this.name} makes a sound.\`;
  }

  breathe() {
    return \`\${this.name} breathes air.\`;
  }
}

class Dog extends Animal {
  speak() {
    return \`\${this.name} barks! 🐕\`;
  }
}

class Cat extends Animal {
  speak() {
    return \`\${this.name} meows! 🐈\`;
  }
}

const dog = new Dog("Rex");
const cat = new Cat("Luna");

console.log(dog.speak());    // "Rex barks!"
console.log(cat.speak());    // "Luna meows!"
console.log(dog.breathe());  // "Rex breathes air."`,
    benefits: [
      { label: "Code Reuse", desc: "Shared logic lives in one place, inherited by children." },
      { label: "Hierarchy", desc: "Creates logical, intuitive relationships between classes." },
      { label: "Extensibility", desc: "Easily extend parent behaviour without modifying it." },
      { label: "Less Duplication", desc: "Write shared logic once; all subclasses benefit." },
    ],
  },
  {
    id: "polymorphism",
    title: "Polymorphism",
    icon: "◇",
    tagline: "One interface, many implementations",
    description:
      "Polymorphism means 'many forms'. It allows objects of different classes to be treated as objects of a common superclass, while each responding to the same method call in its own unique way. This makes code highly flexible, extensible, and easy to maintain.",
    example: `class Shape {
  area() { return 0; }
  describe() {
    return \`Area: \${this.area().toFixed(2)}\`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  area() { return this.width * this.height; }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }
  area() { return 0.5 * this.base * this.height; }
}

// Same method call — different results
const shapes = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 8),
];

shapes.forEach(s => console.log(s.describe()));`,
    benefits: [
      { label: "Flexibility", desc: "The same interface works across many different object types." },
      { label: "Scalability", desc: "Add new types without changing existing code." },
      { label: "Clean Code", desc: "Eliminates long if/else or switch chains." },
      { label: "Interchangeability", desc: "Objects can substitute for one another seamlessly." },
    ],
  },
];

export default function OOPPrinciples() {
  const [active, setActive] = useState("encapsulation");
  const selected = principles.find((p) => p.id === active);

  return (
    <div className="oop-page">
      <div className="oop-root">
        {/* ── Header ── */}
        <header className="oop-header">
          <p className="oop-eyebrow">Computer Science · Object-Oriented Programming</p>
          <h1 className="oop-title">The Four Pillars of OOP</h1>
          <p className="oop-subtitle">
            Explore each principle through its definition, a JavaScript code example, and key benefits.
          </p>
        </header>

        {/* ── Tab Bar ── */}
        <div className="oop-tabbar" role="tablist">
          {principles.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={active === p.id}
              className={`oop-tab ${active === p.id ? "oop-tab--active" : ""}`}
              onClick={() => setActive(p.id)}
            >
              <span className="oop-tab-icon">{p.icon}</span>
              <span className="oop-tab-label">{p.title}</span>
            </button>
          ))}
        </div>

        {/* ── Tab Panel ── */}
        {selected && (
          <div className="oop-panel" key={selected.id} role="tabpanel">
            {/* Left */}
            <div className="oop-panel-left">
              <div className="oop-panel-hero">
                <span className="oop-hero-icon">{selected.icon}</span>
                <div>
                  <h2 className="oop-panel-title">{selected.title}</h2>
                  <p className="oop-panel-tagline">{selected.tagline}</p>
                </div>
              </div>

              <p className="oop-panel-desc">{selected.description}</p>

              <div className="oop-benefits">
                <p className="oop-section-label">Key Benefits</p>
                <div className="oop-benefits-grid">
                  {selected.benefits.map((b) => (
                    <div key={b.label} className="oop-benefit-card">
                      <span className="oop-benefit-title">{b.label}</span>
                      <span className="oop-benefit-desc">{b.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="oop-panel-right">
              <p className="oop-section-label">JavaScript Example</p>
              <pre className="oop-code"><code>{selected.example}</code></pre>
            </div>
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <footer className="oop-footer">
        <div className="oop-footer-inner">
          <span className="oop-footer-icon">✦</span>
          <p className="oop-footer-text">Future Software Developer</p>
          <span className="oop-footer-icon">✦</span>
        </div>
        <p className="oop-footer-sub">
          Encapsulation · Abstraction · Inheritance · Polymorphism
        </p>
      </footer>
    </div>
  );
}