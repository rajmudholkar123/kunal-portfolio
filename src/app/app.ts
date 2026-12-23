import { Component, HostListener, signal } from "@angular/core";

@Component({ selector: "app-root", templateUrl: "./app.html" })
export class App {
  github = "https://github.com/Kunal-Krishnakumar-Paldewar";
  menu = signal(false);
  prompt = signal<(Event & { prompt: () => Promise<void> }) | null>(null);
  @HostListener("window:beforeinstallprompt", ["$event"])
  ready(e: Event) {
    e.preventDefault();
    this.prompt.set(e as Event & { prompt: () => Promise<void> });
  }
  install() {
    this.prompt()?.prompt();
    this.prompt.set(null);
  }
  projects = [
    {
      title: "Voice shopping assistant",
      repo: "Alan",
      stack: "React · Alan AI",
      desc: "Say a category or keyword to search the catalog. The assistant reads items aloud, scrolls through results and opens products on command.",
    },
    {
      title: "Store review platform",
      repo: "Store-Review-Application",
      stack: "React · Express · MySQL",
      desc: "Customers can filter stores and rate them in real time. Store owners and administrators each get their own dashboard, with role-based access and JWT authentication.",
    },
  ];
  skills = [
    [
      "Frontend",
      "React, Next.js, React Native, HTML, CSS, Tailwind, shadcn/ui",
    ],
    ["Backend", "Node.js, NestJS, Express, MySQL, PostgreSQL, MongoDB"],
    ["Languages", "JavaScript, TypeScript, Python"],
    ["Tools & interests", "Git, GitHub, DevOps, AI and machine learning"],
  ];
}
