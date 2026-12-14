import { CafeteriaModel } from './models/CafeteriaModel.js';
import { CafeteriaView } from './views/CafeteriaView.js';
import { CafeteriaController } from './controllers/CafeteriaController.js';

document.addEventListener('DOMContentLoaded', () => {
  const model = new CafeteriaModel();
  const view = new CafeteriaView();
  const controller = new CafeteriaController(model, view);
  controller.init();
});
