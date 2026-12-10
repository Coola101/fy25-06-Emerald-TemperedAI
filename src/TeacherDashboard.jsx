import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
/**
 * Purpose: Provides the main dashboard interface for teachers.
 * 
 * Features(UI as of now 10/01/2025)
 * - Header section
 * - Course selector dropdown
 * - Assignment selector dropdown
 * - Assignment type (radio buttons; only one option can be selected at a time)
 * - Slider for AI assistance level
 * - File upload input
 * - Create Assignment button
 * 
 * Notes for future:
 * - No functionality has been added yet, this is just the UI layout
 * - Will connect to backend to create assignments, upload files, etc.
 * - Authentication integration still needs to be added
 * - Logout function needs to be added
 */

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedAssignment, setSelectedAssignment] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  

  const changeCourse = (e) => {
    setSelectedStudent(null)
    setSelectedAssignment(null)
    setSelectedCourse(e.target.value)
  }
  const changeStudent = (e) => {
    setSelectedStudent(e.target.value)
  }
  const changeAssignment = (e) => {
    setSelectedAssignment(e.target.value)
  }

  const addStudent = () => {
    navigate("/teacher-dashboard")
  }

  const newCourse = () => {
    navigate("/create-course")
  }
  const editCourse = () => {
    navigate("/create-course")
  }

  const newAssignment = () => {
    navigate("/create-assignment")
  }
  const editAssignment = () => {
    navigate("/create-assignment")
  }

  const viewConversation = () => {
    navigate("/teacher-dashboard")
  }

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-[#496677]/80 to-[#F0EAD8]">
      <div className="flex w-11/12 h-5/6 rounded-2xl shadow-xl overflow-hidden bg-white/70 backdrop-blur-md">
        
        {/* Header*/}
        <div className="flex-1 flex flex-col">
          {/* Instructor Info */}
          <div className="h-14 border-b p-4 flex flex-col gap-6">
            {/* Instructor Header */}
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold">Professor Placeholder</h1>
              <button
                onClick={handleLogout}
                className="px-3 py-1 border rounded-md hover:bg-gray-100 text-sm"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Course Management */}
          <div className="h-24 border-b-2 p-4 items-center justify-between flex flex-row gap-6">
            {/* Select Course */}
            <div className="h-18 w-full mb-4 flex flex-col gap-1">
              <div>
                <select 
                className="w-full bg-[#FFFFFF]/80 border rounded-md px-3 py-2"
                value={selectedCourse}
                onChange={(e) => changeCourse(e)}
                >
                  <option value="">Choose a course</option>
                  <option value="CS252 INTRO TO UNIX FOR PROGRAMMERS">CS252 INTRO TO UNIX FOR PROGRAMMERS</option>
                  <option value="CS 381 INTRO TO DISCRETE STRUCTURES">CS 381 INTRO TO DISCRETE STRUCTURES</option>
                  <option value="STAT330 INTRO-PROBABILITY & STAT">STAT330 INTRO-PROBABILITY & STAT</option>
                  <option value="CS463 CRYPTOGRAPHY FOR CYBERSECURITY">CS463 CRYPTOGRAPHY FOR CYBERSECURITY</option>
                </select>
              </div>
              {/* Course Modification Buttons */}
              <div className="items-center justify-between flex flex-row gap-1">
                <button 
                onClick={addStudent}
                className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90"
                >
                  Add Student
                </button>
                <button 
                onClick={newAssignment}
                className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90"
                >
                  New Assignment
                </button>
                <button 
                onClick={editCourse}
                className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90"
                >
                  Edit Course
                </button>
                <button 
                onClick={newCourse}
                className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90"
                >
                  New Course
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="w-full h-0 flex-1 flex flex-row gap-0">
            
            {/* Students */}
            <div className="w-5/16 flex flex-col border-r">
              <label className="block text-center font-semibold border-b">Students</label>
              <div className="flex-1 overflow-y-scroll p-4 flex flex-col gap-1">

                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Phil Err
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                value="Clipe Pisode"
                onClick={(e) => changeStudent(e)}
                >
                  Clipe Pisode
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Nul Val'u
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Leah Billatee
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Dane Joe
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Mustur Ketcha
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Victor F. Stein
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Guy Cow
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Dean D'line
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Hunter Mann
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Buck Cypher
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Mina Girl
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Tim Fo'dinna
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Null Poindexter
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeStudent(e)}
                >
                  Lassy Name
                </div>
              </div>
            </div>

            {/* Conversations */}
            <div className="w-5/16 flex-1 flex flex-col border-r">
              <label className="block text-center font-semibold border-b">Conversations</label>
              <div className="overflow-y-scroll p-4 flex-1 flex flex-col gap-1">
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => viewConversation(e)}
                >
                  Conversation 1
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => viewConversation(e)}
                >
                  Conversation 2
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => viewConversation(e)}
                >
                  Conversation 3
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => viewConversation(e)}
                >
                  Conversation 4
                </div>
              </div>
            </div>

            {/* Assignments */}
            <div className="w-6/16 flex-1 flex flex-col">
              <label className="block text-center font-semibold border-b">Assignments</label>
              <div className="overflow-y-scroll p-4 flex-1 flex flex-col gap-1">
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeAssignment(e)}
                >
                  Assignment 1
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeAssignment(e)}
                >
                  Assignment 2
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeAssignment(e)}
                >
                  Assignment 3
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeAssignment(e)}
                >
                  Assignment 4
                </div>
                <div 
                className="border rounded px-2 py-1 hover:bg-gray-100 click:bg-blue-100 cursor-pointer"
                onClick={(e) => changeAssignment(e)}
                >
                  Semester Project
                </div>
              </div>
            </div>

          </div>
       </div>
      </div>
    </div>
  );
}
