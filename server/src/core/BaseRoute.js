import { Router } from 'express';

/** Each route class wires URLs to one controller. */
export class BaseRoute {
  constructor(controller) {
    this.controller = controller;
    this.router = Router();
    this.registerRoutes();
  }

  registerRoutes() {
    throw new Error(`${this.constructor.name} must implement registerRoutes()`);
  }

  get(path, method) {
    this.router.get(path, this.controller.handle(method));
  }

  post(path, method) {
    this.router.post(path, this.controller.handle(method));
  }

  put(path, method) {
    this.router.put(path, this.controller.handle(method));
  }

  delete(path, method) {
    this.router.delete(path, this.controller.handle(method));
  }
}
