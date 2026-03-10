import Icon from '../atoms/Icon';
import Typography from '../atoms/Typography';
import style from './card.module.css';
function Card(obj) {
  var { name, city, gender } = obj;
  return (
    <div className={style.card}>
      <Icon alphabet={name[0].toUpperCase()} />
      <Typography title={name}></Typography>
    </div>
  );
}
export default Card;
