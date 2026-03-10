import style from './atoms.module.css';
function Icon(props) {
  const { alphabet } = props;
  return <div className={style.icon}>{alphabet}</div>;
}

export default Icon;
