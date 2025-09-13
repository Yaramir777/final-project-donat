import { Component } from '../core/Component';
import { Form } from './Form';
import { List } from './List';
import { ListItem } from './ListItem';

export class App extends Component {
  setup(props) {
    this.state = {
      total: 0,
      donates: []
    }
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';

    const $heading = document.createElement('h1')
    $heading.className = 'total-amount';
    $heading.textContent = 'Итого: $'
    
    const $HeadingSpan = document.createElement('span')
    $HeadingSpan.textContent = `${this.state.total}`
    
    $heading.appendChild($HeadingSpan)
    this.$rootElement.appendChild($heading)

    this.$total = $HeadingSpan;

    this.onItemCreate = this.onItemCreate.bind(this);

    this.form = new Form({ onSubmit: this.onItemCreate });
    this.$rootElement.appendChild(this.form.$rootElement);

    this.list = new List();
    this.$rootElement.appendChild(this.list.$rootElement);
    // this.donateList = this.list;
  }
  
  onItemCreate(amount) {

    const item = new ListItem({ amount });

    this.state.donates.push(item);
    
    this.state.total += Number(amount);

    this.$total.textContent = this.state.total;

    this.list.$listContainer.appendChild(item.$rootElement);
  }
}
