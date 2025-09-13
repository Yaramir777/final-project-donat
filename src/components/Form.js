import { Component } from '../core/Component';

export class Form extends Component {
  setup(props) {
    this.onSubmit = props?.onSubmit;
    this.state = {
      amount: event.target.value
    }

    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';

    const $labelFormDonate = document.createElement('label')
    $labelFormDonate.className = 'donate-form__input-label';
    $labelFormDonate.textContent = 'Введите сумму в $';

    // const $inputFormDonate = document.createElement('input');
    // $inputFormDonate.className = 'donate-form__donate-input';
    // $inputFormDonate.name = 'amount';
    // $inputFormDonate.type = 'number';
    // $inputFormDonate.max = 100;
    // $inputFormDonate.min = 1;
    // $inputFormDonate.required;

    const $inputFormDonate = Object.assign(document.createElement('input'), {
    className: 'donate-form__donate-input',
    name: 'amount',
    type: 'number',
    max: 100,
    min: 1,
    required: true
  });

  const $btnFormDonate = document.createElement('button');
  $btnFormDonate.disabled = true;
  $btnFormDonate.className = 'donate-form__submit-button';
  $btnFormDonate.type = 'submit';
  $btnFormDonate.textContent = 'Задонатить';

  $labelFormDonate.appendChild($inputFormDonate);
  this.$rootElement.append($labelFormDonate, $btnFormDonate)

  this.$input = $inputFormDonate;
  this.$button = $btnFormDonate;

  this.handleSubmit = this.handleSubmit.bind(this)
  this.handleInput = this.handleInput.bind(this)

  this.$input.addEventListener('input', this.handleInput);
  this.$rootElement.addEventListener('submit', this.handleSubmit);

  }

  handleInput(event) {
    this.state.amount = event.target.value;
    this.$button.disabled = !this.isValid
  }

  handleSubmit(event) {
    event.preventDefault()

       if(this.isValid) {

      this.props.onSubmit(this.state.amount)
      this.state.amount = '';
      this.$input.value = '';
    }
    this.$button.disabled = true
  }

  get isValid() {
    // return typeof this.state.amount === 'number' &&
    // this.state.amount >= 1 &&
    // this.state.amount <= 100;

    const amount = Number(this.state.amount)
    return !isNaN(amount) && amount >=1 && amount <=100
  }
}
