
import heroImg from './assets/hero.png'
import './app.css'
import StudentCard from './StudentCard'
import DashboardHeader from './DashboardHeader'
import { useState, useEffect } from 'preact/hooks'
import SearchBar from './SearchBar'
import SortControls from './SortControls'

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
}

export function App() {

    const [students, setStudents] = useState<Student[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [favorites, setFavorites] = useState<string[]>([])
    const [sortType, setSortType] = useState("default")


    useEffect(() => {

        const timer = setTimeout(() => {

            const studentData: Student[] = [
                {
                    name: "Mr. Meow",
                    id: "23-98999-2",
                    avatar: heroImg,
                    gpa: 4.00,
                    major: "Computer Science",
                    credits: 90,
                    courses: [
                        { courseName: "AWT", color: "lightblue" },
                        { courseName: "DBMS", color: "lightgreen" }
                    ]
                },
                {
                    name: "Mr. Tom",
                    id: "23-98932-3",
                    avatar: heroImg,
                    gpa: 3.50,
                    major: "Information Systems",
                    credits: 75,
                    courses: [
                        { courseName: "Networking", color: "lightblue" },
                        { courseName: "AWT", color: "lightgreen" }
                    ]
                },
                {
                    name: "Mr. Sam",
                    id: "25-98932-3",
                    avatar: heroImg,
                    gpa: 3.00,
                    major: "Software Engineering",
                    credits: 60,
                    courses: [
                        { courseName: "HCI", color: "lightblue" },
                        { courseName: "DBMS", color: "lightgreen" }
                    ]
                },
                {
                    name: "Ms. Sara",
                    id: "24-98933-1",
                    avatar: heroImg,
                    gpa: 3.80,
                    major: "Computer Science",
                    credits: 85,
                    courses: [
                        { courseName: "AWT", color: "lightblue" },
                        { courseName: "NLP", color: "pink" }
                    ]
                }
            ]

            setStudents(studentData)
            setLoading(false)

        }, 1500)

        return () => clearTimeout(timer)

    }, [])

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.major.toLowerCase().includes(searchTerm.toLowerCase())
    )

    useEffect(() => {
        document.title = `Student Dashboard (${filteredStudents.length})`
    }, [filteredStudents.length])


    const sortedStudents = [...filteredStudents]

    if (sortType === "name") {
        sortedStudents.sort((a, b) =>
            a.name.localeCompare(b.name)
        )
    }

    if (sortType === "gpa") {
        sortedStudents.sort((a, b) =>
            b.gpa - a.gpa
        )
    }

    const toggleFavorite = (id: string) => {

        if (favorites.includes(id)) {
            setFavorites(favorites.filter(item => item !== id))
        } else {
            setFavorites([...favorites, id])
        }

    }


    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading students...</p>
            </div>
        )
    }


    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                favoriteCount={favorites.length}
            />

            <SearchBar
                searchTerm={searchTerm}
                onSearch={setSearchTerm}
            />

            <SortControls onSort={setSortType} />

            {sortedStudents.map(student => (
                <StudentCard
                    key={student.id}
                    name={student.name}
                    id={student.id}
                    avatar={student.avatar}
                    gpa={student.gpa}
                    major={student.major}
                    credits={student.credits}
                    courses={student.courses}
                    isFavorite={favorites.includes(student.id)}
                    onToggleFavorite={() => toggleFavorite(student.id)}
                />
            ))}

            {filteredStudents.length === 0 && (
                <p>No students found.</p>
            )}
        </>
    )
}
