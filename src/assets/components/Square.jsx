import './Square.css'

function Square({ value, onClick }) {
  let style = 'square';

  if (value === 'X')
    style = 'square square-x';
  else if (value === 'O')
    style = 'square square-o';

  return (
    <div>
      <button onClick={onClick} className={style}>
        {value}
      </button>
    </div>
  )
}

export default Square