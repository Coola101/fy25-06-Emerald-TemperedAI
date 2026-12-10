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
  
  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-[#496677]/80 to-[#F0EAD8]">
      <div className="flex w-11/12 h-5/6 rounded-2xl shadow-xl overflow-hidden bg-white/70 backdrop-blur-md">
        
        {/* Header*/}
        <div className="w-12/12 gap-1 flex flex-col">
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
                <select className="w-full bg-[#FFFFFF]/80 border rounded-md px-3 py-2">
                  <option value="">Choose a course</option>
                  <option value="CS252 INTRO TO UNIX FOR PROGRAMMERS">CS252 INTRO TO UNIX FOR PROGRAMMERS</option>
                  <option value="CS 381 INTRO TO DISCRETE STRUCTURES">CS 381 INTRO TO DISCRETE STRUCTURES</option>
                  <option value="STAT330 INTRO-PROBABILITY & STAT">STAT330 INTRO-PROBABILITY & STAT</option>
                  <option value="CS463 CRYPTOGRAPHY FOR CYBERSECURITY">CS463 CRYPTOGRAPHY FOR CYBERSECURITY</option>
                </select>
              </div>
              {/* Course Modification Buttons */}
              <div className="items-center justify-between flex flex-row gap-1">
                <button className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90">
                  Add Student
                </button>
                <button className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90">
                  New Assignment
                </button>
                <button className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90">
                  Edit Course
                </button>
                <button className="w-full bg-[#FFFFFF]/80 text-[#4a3f35] font-semibold py-2 border rounded-md hover:bg-[#F0EAD8]/90">
                  New Course
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="w-full h-full flex flex-row gap-0">
            
            {/* Students */}
            <div className="w-5/16 h-full items-center flex-col border-r">
              <label className="block h-8 text-center font-semibold border-b">Students</label>
              <div className="flex-1 h-full overflow-y-scroll p-4 flex flex-col gap-1">
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Tootoot McBumbersnazzle</h1>
                <h1>Fiddlehead</h1>
              </div>
            </div>

            {/* Conversations */}
            <div className="w-5/16 flex-col border-r">
              <label className="block text-center font-semibold border-b">Conversations</label>
              <div className="flex-1 h-1/2 overflow-y-scroll p-4 flex flex-col gap-1">
                <h1>Conversation 1</h1>
                <h1>Conversation 2</h1>
                <h1>Conversation 3</h1>
                <h1>Conversation 4</h1>
              </div>
            </div>

            {/* Assignments */}
            <div className="w-6/16 flex-col">
              <label className="block text-center font-semibold border-b">Assignments</label>
              <div className="flex-1 h-1/2 overflow-y-scroll p-4 flex flex-col gap-1">
                <h1>Assignment 1</h1>
                <h1>Assignment 2</h1>
                <h1>Assignment 3</h1>
                <h1>Assignment 4</h1>
              </div>
            </div>

          </div>
          <div className="w-full h-1/8 border-t"></div>
       </div>
      </div>
    </div>
  );
}
