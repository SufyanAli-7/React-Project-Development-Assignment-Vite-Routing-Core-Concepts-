import { Button } from "antd"
import sound from "@/assets/faaah.mp3"
import { useRef } from "react"
import { Link } from "react-router-dom"

const Hero = () => {
  const soundRef = useRef(null)
  const user = JSON.parse(localStorage.getItem('user'))

  const playSound = () => {
    if (soundRef.current) {
      soundRef.current.play()
    }
  }

  const students = [
    {
      id: 1,
      name: "Ali Khan",
      age: 21,
      gender: "Male",
      city: "Lahore",
      country: "Pakistan",
      course: "BS Computer Science",
      email: "ali.khan@example.com",
    },
    {
      id: 2,
      name: "Ayesha Malik",
      age: 20,
      gender: "Female",
      city: "Karachi",
      country: "Pakistan",
      course: "BS Information Technology",
      email: "ayesha.malik@example.com",
    },
    {
      id: 3,
      name: "Hassan Ahmed",
      age: 22,
      gender: "Male",
      city: "Islamabad",
      country: "Pakistan",
      course: "BS Software Engineering",
      email: "hassan.ahmed@example.com",
    },
    {
      id: 4,
      name: "Fatima Noor",
      age: 19,
      gender: "Female",
      city: "Faisalabad",
      country: "Pakistan",
      course: "BBA",
      email: "fatima.noor@example.com",
    },
    {
      id: 5,
      name: "Usman Raza",
      age: 23,
      gender: "Male",
      city: "Peshawar",
      country: "Pakistan",
      course: "BS Artificial Intelligence",
      email: "usman.raza@example.com",
    },
  ]
  return (
    <main>
      <div className="container">
        <h1 className='text-center mt-5'>Welcome to <span className="text-danger">'{user?.fullName || 'Our Website'}'</span></h1>
        <h1 className="text-center">{user?.email}</h1>
        <p className='text-center'>We are glad to have you here. Explore our content and enjoy your stay!👇</p>
        <Button type="primary" size="large" className="d-block mx-auto" onClick={playSound}>
          <Link className="text-decoration-none" to="https://github.com/SufyanAli-7/React-Project-Development-Assignment-Vite-Routing-Core-Concepts-" target="_blank" rel="noopener noreferrer">
            Get Source Code
          </Link>
        </Button>
        <audio ref={soundRef} src={sound} />
        <div className="table-responsive">
        <table className="table mt-4 border table-striped table-hover">
          <thead>
            <tr>
              <th >#</th>
              <th >Name</th>
              <th >Age</th>
              <th >Gender</th>
              <th >City</th>
              <th >Country</th>
              <th >Course</th>
              <th >Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <th >{student.id}</th>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                <td>{student.city}</td>
                <td>{student.country}</td>
                <td>{student.course}</td>
                <td>{student.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </main>
  )
}

export default Hero