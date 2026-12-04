
import heroImg from './assets/hero.png'
import './app.css'
import StudentCard from './StudentCard'
import DashboardHeader from './DashboardHeader'

export function App() {

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
      />

      <StudentCard
        name="Mr. Meow"
        id="23-98999-2"
        avatar={heroImg}
        gpa={4.00}
        major="Computer Science"
        credits={90}
        courses={[
          {courseName: "AWT", color: "lightblue"},
          {courseName: "DBMS", color: "lightgreen"}
        ]}
      />

      <StudentCard
        name="Mr. Tom"
        id="23-98932-3"
        avatar={heroImg}
        gpa={3.50}
        major="Information Systems"
        credits={75}
        courses={[
          {courseName: "Networking", color: "lightblue"},
          {courseName: "AWT", color: "lightgreen"}
        ]}
      />

      <StudentCard
        name="Mr. Sam"
        id="25-98932-3"
        avatar={heroImg}
        gpa={3.00}
        major="Software Engineering"
        credits={60}
        courses={[
          {courseName: "HCI", color: "lightblue"},
          {courseName: "DBMS", color: "lightgreen"}
        ]}
      />

      <StudentCard
        name="Ms. Sara"
        id="24-98933-1"
        avatar={heroImg}
        gpa={3.80}
        major="Computer Science"
        credits={85}
        courses={[
          {courseName: "AWT", color: "lightblue"},
          {courseName: "NLP", color: "pink"}
        ]}
      />
    </>
  )
}
