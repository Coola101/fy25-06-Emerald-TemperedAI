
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
export default function CreateCourse() {
  const navigate = useNavigate();
  const [userInput, setUserInput] = useState("");
  
  const handleSubmit = () => {
    navigate("/teacher-dashboard")
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-[#496677]/80 to-[#F0EAD8]">
      <div className="w-[600px] bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Create New Course</h1>
          <button className="text-gray-500 hover:text-gray-700">⚙️</button>
        </div>

        {/* Name Course */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">Course Title</label>
          <input
              type="text"
              className="w-full flex-1 border rounded-md px-3 py-2"
              placeholder="Input Course Title Here"
          >

          </input>
        </div>

        {/* CRN */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">CRN</label>
          <input
              type="text"
              className="w-full flex-1 border rounded-md px-3 py-2"
              placeholder="Input Course Title Here"
          >

          </input>
        </div>

        {/* Describe Course */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">Course Description</label>
          <input
              type="text"
              className="w-full h-48 overflow-y-auto flex-1 border rounded-md px-3 py-2"
              placeholder="Input Course Title Here"
          >

          </input>
        </div>

        {/* Button */}
        <button 
        className="w-full bg-[#F0EAD8]/80 text-[#4a3f35] font-semibold py-2 rounded-lg shadow-md hover:bg-[#F0EAD8]/90"
        onClick={handleSubmit}
        >
          Create Course
        </button>
      </div>
    </div>
  );
}
