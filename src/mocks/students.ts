import type { Student } from '../types/student';

export const mockStudents: Student[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@university.edu",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    grade: "Senior",
    major: "Computer Science",
    gpa: 3.8,
    enrolled: true,
    courses: ["Algorithms", "Data Structures", "Web Development"]
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@university.edu",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    grade: "Junior",
    major: "Mathematics",
    gpa: 3.6,
    enrolled: true,
    courses: ["Calculus", "Linear Algebra", "Statistics"]
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol.davis@university.edu",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    grade: "Sophomore",
    major: "Physics",
    gpa: 3.9,
    enrolled: true,
    courses: ["Quantum Mechanics", "Thermodynamics", "Electromagnetism"]
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@university.edu",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    grade: "Freshman",
    major: "Biology",
    gpa: 3.4,
    enrolled: false,
    courses: ["Genetics", "Cell Biology", "Ecology"]
  }
];

// Simulate API delay
export const getStudents = async (delayMs: number = 500): Promise<Student[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockStudents);
    }, delayMs);
  });
};
