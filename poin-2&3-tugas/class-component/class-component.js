(function () {
  var e = React.createElement;
  class Tambah extends React.Component {
    render() {
      return e(
        'button',
        { onClick: this.props.onIncrement, className: 'tambah', 'aria-label': 'tambah satu' },
        '+1'
      );
    }
  }
  class Kurang extends React.Component {
    render() {
      return e(
        'button',
        { onClick: this.props.onDecrement, className: 'kurang', 'aria-label': 'kurangi satu' },
        '-1'
      );
    }
  }

  class Counter extends React.Component {
    constructor(props) {
      super(props);
      this.state = { count: 0 };
      this.increment = this.increment.bind(this);
      this.decrement = this.decrement.bind(this);
    }

    increment() {
      this.setState(function (prev) {
        return { count: prev.count + 1 };
      });
    }

    decrement() {
      this.setState(function (prev) {
        return { count: prev.count - 1 };
      });
    }

    render() {
      return e(
        'div',
        null,
        e(
          'div',
          {
            className: 'count',
            style: { fontSize: '48px', fontWeight: 'bold', margin: '16px 0' },
            'aria-live': 'polite'
          },
          String(this.state.count)
        ),
        e(
          'div',
          { className: 'controls' },
          e(Kurang, { onDecrement: this.decrement }),
          e(Tambah, { onIncrement: this.increment })
        )
      );
    }
  }
  var rootEl = document.getElementById('root');
  if (!rootEl) {
    console.error('Element with id="root" not found. Tambahkan <div id="root"></div> di HTML.');
    return;
  }
  var root = ReactDOM.createRoot(rootEl);
  root.render(e(Counter));
})();
