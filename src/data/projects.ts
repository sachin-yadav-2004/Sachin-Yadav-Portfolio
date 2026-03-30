import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'attendance-management-system',
    title: 'Attendance Management System',
    description:
      'Web application for tracking and managing student/employee attendance with email verification and automated reporting.',
    techStack: ['HTML', 'CSS', 'Flask'],
    githubUrl: 'https://github.com/sachin',
    featured: true,
  },
  {
    id: 'gym-website',
    title: 'Gym Website',
    description:
      'A modern, responsive frontend website for a gym — showcasing services, membership plans, trainers, and schedules.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sachin',
    featured: true,
  },
  {
    id: 'covid-detection-webapp',
    title: 'Covid Detection Web App',
    description:
      'A web application that helps detect COVID-19 symptoms using a symptom checker powered by a Flask backend and a React frontend.',
    techStack: ['HTML', 'CSS', 'React.js', 'Flask'],
    githubUrl: 'https://github.com/sachin',
    featured: true,
  },
  {
    id: 'animal-charity-website',
    title: 'Animal Charity Website',
    description:
      'A compassionate website for an animal charity organization — featuring adoption listings, donation support, and volunteer sign-ups.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sachin',
    featured: false,
  },
  {
    id: 'web-music-app',
    title: 'Web Music App',
    description:
      'A full-stack music streaming web app where users can browse, play, and manage their favorite tracks with a Flask-powered backend.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Flask'],
    githubUrl: 'https://github.com/sachin',
    featured: false,
  },
]
