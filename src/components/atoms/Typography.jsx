function Typography(props) {
  const { title } = props;
  return <p style={{ fontFamily: 'sans-serif', fontSize: '13px' }}>{title}</p>;
}

export default Typography;
