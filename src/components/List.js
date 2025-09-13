import { Component } from '../core/Component';

export class List extends Component {
  setup() {

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';

    const $donateTitle = document.createElement('h2');
    $donateTitle.className = 'donates-container__title';
    $donateTitle.textContent = 'Список донатов';
    
    const $donateContainerItem = document.createElement('div');
    $donateContainerItem.className = 'donates-container__donates';
    
    this.$rootElement.append($donateTitle, $donateContainerItem);
    this.$listContainer = $donateContainerItem;
  }

  addItem(item) {
    this.$listContainer.appendChild(item.$rootElement)
  }
}