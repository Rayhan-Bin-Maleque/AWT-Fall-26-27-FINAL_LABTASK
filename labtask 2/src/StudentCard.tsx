
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import PropTypes from 'prop-types'
import FavoriteButton from './FavoriteButton'
type Student = {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: {
        courseName: string,
        color: string
    }[]

    isFavorite: boolean,
onToggleFavorite: () => void
}

const StudentPropTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,

    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string.isRequired
        }).isRequired
    ).isRequired
}

export default function StudentCard(props: Student) {

    PropTypes.checkPropTypes(
        StudentPropTypes,
        props,
        'prop',
        'StudentCard'
    )

    return (
        <div className="student-card">

            <h2>Student Information</h2>

            <p>Student Name: {props.name}</p>
            <p>Student Id: {props.id}</p>
            <p>Student Major: {props.major}</p>



            <StatBadge label="GPA" value={props.gpa} />

            <StatBadge label="Credits" value={props.credits} />

            <h3>Enrolled Courses</h3>

            {props.courses.map(course => (
                <CourseTag
                    key={course.courseName}
                    courseName={course.courseName}
                    color={course.color}
                />
            ))}

            <FavoriteButton
    isFavorite={props.isFavorite}
    onToggle={props.onToggleFavorite}
/>  

        </div>
    )
}
