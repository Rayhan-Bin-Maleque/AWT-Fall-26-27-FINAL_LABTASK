





type Course = {
    courseName: string,
    color: string
}

export default function CourseTag(props: Course) {

    return (
        <span style={{ backgroundColor: props.color }}>
            {props.courseName}
        </span>
    )
}
