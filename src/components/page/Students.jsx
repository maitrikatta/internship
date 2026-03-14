import { useNavigate } from 'react-router';
import Card from '../organisms/Card';
import style from './student.module.css';
const STUDENTS = [
  {
    name: 'Ruchita',
    gender: 'female',
    city: 'Sambhaji Nagar',
  },
  {
    name: 'Pavan',
    gender: 'male',
    city: 'Jalna',
  },
  {
    name: 'Atharva',
    gender: 'male',
    city: 'Pune',
  },
];

// To modify the data type of array elements, use map
function StudentsPage() {
  const navigate = useNavigate();
  return (
    <div className={style.student}>
      {STUDENTS.map((student) => {
        const { name, gender, city } = student;
        return (
          <Card
            key={student.name}
            name={name}
            city={city}
            gender={gender}
          ></Card>
        );
      })}

      <div>
        Home Page
        <button
          onClick={() => {
            navigate('/');
          }}
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}
export default StudentsPage;
