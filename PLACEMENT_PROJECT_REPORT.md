# MY Labour Project Report

## Placement Submission Details

- **Project Title:** MY Labour
- **Project Type:** Full-stack web application
- **Domain:** Service marketplace / on-demand local workforce platform
- **Prepared For:** Placement portfolio / interview discussion
- **Prepared By:** `[Your Name]`
- **College / University:** `[Your College Name]`
- **Branch / Department:** `[Your Branch]`
- **Academic Session:** `[Year / Semester]`
- **Date:** March 31, 2026

## 1. Abstract

MY Labour is a full-stack web platform designed to connect customers with skilled laborers for local service needs such as construction, plumbing, electrical work, gardening, painting, and related tasks. The system supports three roles: customer, laborer, and admin. Customers can register, browse laborers, post jobs, and send booking requests. Laborers can create professional profiles, receive booking requests, and manage their work status. Admin users can view platform statistics and recent administrative activity.

The application is built using Node.js, Express.js, MongoDB, Mongoose, EJS, and Bootstrap. It also includes practical production features such as session-based authentication, role-based authorization, password hashing, CSRF protection, rate limiting, server-side validation, Cloudinary image upload, email notification on booking acceptance, and Firebase Analytics integration. The project demonstrates full-stack development skills across backend logic, database modeling, security, and user interface development.

## 2. Introduction

Finding reliable local labor for small and medium work is often inefficient. Customers usually depend on informal contacts, local references, or manual searching, which can be slow and inconsistent. On the other hand, many skilled laborers lack a simple digital platform to showcase their skills, rates, location, and availability.

MY Labour addresses this gap by offering a centralized platform where laborers can present their service profiles and customers can discover, evaluate, and hire them. The application focuses on usability, role-specific workflows, and secure handling of user accounts and bookings.

## 3. Problem Statement

The traditional process of hiring local labor involves several issues:

- Lack of a structured directory of laborers by skill and city
- Difficulty in comparing laborers based on experience, pricing, and reviews
- No standard workflow for posting service requirements and managing bookings
- Poor transparency in communication and hiring status
- Limited digital visibility for independent laborers

The goal of this project is to solve these issues with a web-based marketplace that improves discovery, trust, and booking management.

## 4. Objectives

The major objectives of MY Labour are:

- To provide a digital platform that connects customers with laborers
- To allow laborers to create detailed professional profiles
- To enable customers to post jobs based on category, budget, and city
- To support booking requests and status management between customers and laborers
- To build trust through user reviews and rating aggregation
- To implement secure authentication and role-based access control
- To maintain an admin-level overview of platform usage

## 5. Scope of the Project

The current version of the project supports the following scope:

- User registration and login for customers and laborers
- Laborer profile creation with skills, experience, pricing, biography, location, and photo
- Job posting by customers
- Laborer discovery by category and city
- Booking request creation from jobs or directly from laborer profiles
- Booking status updates such as accepted, rejected, completed, or cancelled
- Review and rating system for laborers
- Admin dashboard with user statistics and recent log history

The project is suitable as a base platform for a labor hiring marketplace and can be extended into a larger production system.

## 6. Technology Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| View Engine | EJS with `ejs-mate` |
| Frontend Styling | Bootstrap 5, custom CSS |
| Authentication | Passport.js, `passport-local` |
| Session Management | `express-session`, `connect-mongo` |
| Security | Helmet, CSRF, rate limiting, bcrypt |
| Validation | `express-validator`, Mongoose schema validation |
| File Upload | Multer, Cloudinary, `multer-storage-cloudinary` |
| Notifications | Mailtrap |
| Analytics | Firebase Analytics |
| Development Utilities | Nodemon, Jest, Supertest |

## 7. System Architecture

MY Labour follows an MVC-style server-rendered architecture.

### 7.1 High-Level Architecture

```text
User Browser
   |
   v
EJS Views + Bootstrap UI
   |
   v
Express Routes
   |
   v
Controllers
   |
   v
Mongoose Models
   |
   v
MongoDB Database

Cross-cutting layers:
- Authentication and Authorization
- Validation and Error Handling
- Session Management
- CSRF Protection
- Rate Limiting
- Logging and Compression

External Integrations:
- Cloudinary for laborer profile images
- Mailtrap for booking acceptance emails
- Firebase Analytics for client-side analytics
```

### 7.2 Architectural Characteristics

- Monolithic web application with clear route-controller-model separation
- Server-rendered pages for easier deployment and SEO-friendly navigation
- Session-based login system suitable for multi-page applications
- Role-based access for customer, laborer, and admin flows
- External service integrations for media handling, notifications, and analytics

## 8. Major Modules

### 8.1 User Authentication Module

This module handles:

- User registration with name, email, password, and role
- Secure login using Passport local strategy
- Password hashing using bcrypt
- Login session storage in MongoDB
- Logout and session destruction

Supported roles:

- Customer
- Laborer
- Admin

### 8.2 Laborer Profile Module

This module allows laborers to create and manage their professional profile. Profile data includes:

- Age
- Years of experience
- Work category
- Skills
- Hourly rate
- Bio / profile summary
- City and country information
- Availability status
- Profile image upload
- Average rating and review count

This module improves discoverability and helps customers compare laborers before booking.

### 8.3 Job Management Module

Customers can create job posts with:

- Job title
- Description
- Category
- Budget
- City and address
- Status

Jobs can be browsed by users, and the system also shows category-matched laborers on the individual job page to simplify the hiring workflow.

### 8.4 Booking Management Module

The booking module is one of the core workflows of the application. Customers can:

- Book a laborer for an existing job
- Create a direct booking request from a laborer profile
- Provide preferred date and time
- Add location and notes
- Mention an agreed price

Laborers can:

- View received bookings
- Accept or reject requests
- Mark work as completed

Customers can:

- View their booking history
- Cancel pending or accepted bookings

### 8.5 Review and Rating Module

Customers can submit reviews for laborers with:

- Rating from 1 to 5
- Optional comment
- Optional job reference

The system recalculates and stores:

- Average rating
- Total number of reviews

This module improves trust and helps future customers make better hiring decisions.

### 8.6 Admin Dashboard Module

Admin users can access a dashboard showing:

- Total number of users
- Total number of laborers
- Total number of customers
- Recent admin log entries

This module provides basic monitoring and platform-level visibility.

### 8.7 Notification and Media Module

The project includes support for:

- Laborer profile image upload using Cloudinary
- Email notification to customers when a booking is accepted
- Frontend analytics integration through Firebase Analytics

## 9. Database Design

The project uses MongoDB with Mongoose schemas. The main collections are described below.

### 9.1 User Collection

| Field | Type | Purpose |
|---|---|---|
| `name` | String | User full name |
| `email` | String | Unique login identifier |
| `password` | String | Hashed password |
| `role` | String | `customer`, `laborer`, or `admin` |
| `isActive` | Boolean | Account enable / disable flag |
| `lastLoginAt` | Date | Last successful login time |
| `createdAt`, `updatedAt` | Date | Audit timestamps |

### 9.2 LaborerProfile Collection

| Field | Type | Purpose |
|---|---|---|
| `user` | ObjectId | Reference to `User` |
| `age` | Number | Laborer age |
| `experienceYears` | Number | Experience in years |
| `categories` | Array | Service categories |
| `skills` | Array | Skill keywords |
| `hourlyRate` | Number | Pricing per hour |
| `bio` | String | Profile description |
| `location` | Object | Geo-ready location data |
| `availability` | String | `available`, `busy`, `offline` |
| `averageRating` | Number | Calculated average rating |
| `totalReviews` | Number | Review count |
| `profileImageUrl` | String | Cloudinary image URL |
| `galleryImages` | Array | Additional images |

### 9.3 Job Collection

| Field | Type | Purpose |
|---|---|---|
| `customer` | ObjectId | Job owner |
| `laborer` | ObjectId | Optional assigned laborer |
| `title` | String | Job headline |
| `description` | String | Detailed job information |
| `category` | String | Type of work |
| `budget` | Number | Budget amount |
| `location` | Object | City and address |
| `status` | String | `open`, `in_progress`, `completed`, `cancelled` |
| `dueDate` | Date | Optional deadline |

### 9.4 Booking Collection

| Field | Type | Purpose |
|---|---|---|
| `customer` | ObjectId | Customer making booking |
| `laborer` | ObjectId | Assigned laborer |
| `job` | ObjectId | Related job |
| `scheduledAt` | Date | Planned job schedule |
| `status` | String | `pending`, `accepted`, `rejected`, `completed`, `cancelled` |
| `totalPrice` | Number | Final or agreed price |
| `location` | Object | Job city and address |
| `notes` | String | Extra instructions |

### 9.5 Review Collection

| Field | Type | Purpose |
|---|---|---|
| `job` | ObjectId | Optional job reference |
| `customer` | ObjectId | Reviewer |
| `laborer` | ObjectId | Reviewed laborer |
| `rating` | Number | Score from 1 to 5 |
| `comment` | String | Review text |

### 9.6 AdminLog Collection

| Field | Type | Purpose |
|---|---|---|
| `admin` | ObjectId | Admin performing action |
| `action` | String | Action type |
| `targetUser` | ObjectId | User affected by action |
| `metadata` | Mixed | Extra action details |
| `ipAddress` | String | Source IP |
| `userAgent` | String | Browser or device info |

## 10. Functional Workflow

### 10.1 Customer Workflow

1. Register as a customer.
2. Log in securely.
3. Browse laborers or jobs.
4. Post a job with work details and budget.
5. Select a matching laborer.
6. Send a booking request with schedule and location.
7. Track booking status.
8. Submit a review after service completion.

### 10.2 Laborer Workflow

1. Register as a laborer.
2. Log in and complete profile setup.
3. Upload profile image and add work details.
4. Appear in laborer search results.
5. Receive booking requests.
6. Accept, reject, or complete bookings.
7. Build profile credibility using customer reviews.

### 10.3 Admin Workflow

1. Log in with admin role.
2. Open admin dashboard.
3. Monitor total users, laborers, and customers.
4. Review recent admin log entries.

## 11. Key Features Implemented

- Role-based registration for customer and laborer accounts
- Secure login with Passport.js and bcrypt-based password hashing
- MongoDB-backed session storage
- Laborer profile management with image upload
- Job creation and listing
- Category-based laborer matching from job pages
- Direct booking workflow from laborer profile
- Booking status management for both customer and laborer
- Review and rating aggregation
- Admin dashboard with platform statistics
- Flash messaging for user feedback
- Centralized 404 and 500 error pages
- Email notification when a laborer accepts a booking
- Client-side Firebase Analytics setup

## 12. Security and Reliability Features

The project includes several practical security and reliability measures:

- Passwords are hashed before being stored in the database
- Authentication is handled using Passport local strategy
- Authorization middleware restricts protected routes by role
- Sessions are stored in MongoDB using `connect-mongo`
- CSRF protection is enabled for form submissions
- Helmet adds HTTP security headers
- Rate limiting is applied to login and API traffic
- Input validation is used during registration and laborer profile submission
- Centralized error handling prevents raw server crashes from reaching users
- Compression improves response performance
- Request logging is enabled in development mode

## 13. Functional Requirements

- The system must allow users to register and log in.
- The system must support multiple user roles.
- The system must allow laborers to create and edit profiles.
- The system must allow customers to create jobs.
- The system must allow customers to book laborers.
- The system must allow laborers to manage booking requests.
- The system must allow customers to rate laborers.
- The system must store all user, job, booking, and review data in MongoDB.
- The system must provide an admin dashboard for monitoring.

## 14. Non-Functional Requirements

- The application should be easy to use for non-technical users.
- The application should support responsive rendering on desktop and mobile browsers.
- User credentials must be stored securely.
- The platform should handle invalid form input gracefully.
- The codebase should be modular and maintainable.
- The application should support cloud-ready deployment with environment variables.

## 15. Route Summary

| Route | Method | Purpose |
|---|---|---|
| `/` | GET | Home page |
| `/register` | GET, POST | User registration |
| `/login` | GET, POST | User login |
| `/logout` | POST | User logout |
| `/laborers` | GET | Browse laborers |
| `/laborers` | POST | Create or update laborer profile |
| `/laborers/profile/edit` | GET | Laborer profile form |
| `/laborers/:id` | GET | Laborer detail page |
| `/jobs` | GET | Browse jobs |
| `/jobs` | POST | Create a job |
| `/jobs/new` | GET | Job creation form |
| `/jobs/:id` | GET | Job detail page |
| `/bookings` | GET | View bookings |
| `/bookings` | POST | Create booking for a job |
| `/bookings/request/:laborerId` | GET, POST | Direct booking request to laborer |
| `/bookings/:id/status` | POST | Update booking status |
| `/reviews` | POST | Add a review |
| `/reviews/:id/delete` | POST | Delete a review |
| `/admin/dashboard` | GET | Admin dashboard |

## 16. User Interface Overview

The frontend is built using EJS templates and Bootstrap with a custom theme. The interface includes:

- Landing page with quick access to laborers and jobs
- Login and registration screens
- Laborer directory with profile cards
- Detailed laborer profile page with reviews
- Job list and job posting page
- Booking request forms
- Booking dashboard table
- Admin dashboard cards and activity list
- Custom 404 and 500 error pages

The UI is server-rendered, lightweight, and suitable for fast page loads and straightforward navigation.

## 17. Development Approach

The project was developed using a modular backend structure:

- `config/` contains database, passport, and session configuration
- `models/` defines MongoDB schemas
- `controllers/` contains business logic
- `routes/` maps HTTP endpoints to controllers
- `middleware/` contains authorization, validation, rate limiting, and error handling
- `utils/` contains reusable integrations and helper classes
- `views/` contains EJS templates for server-rendered pages
- `public/` contains CSS, images, and frontend JavaScript

This structure improves readability, separation of concerns, and future maintainability.

## 18. Testing and Validation Status

The project includes a Jest-based testing setup in `package.json`, along with `supertest` as a development dependency. However, no dedicated project-level automated test files were found in the current codebase.

Testing currently appears to rely mainly on:

- Manual testing of route flows and forms
- Middleware-based validation using `express-validator`
- Schema-level validation through Mongoose
- Error handling for invalid states and missing records

For placement discussion, it is accurate to state that the application has validation and defensive programming in place, while automated test coverage is a future improvement area.

## 19. Challenges Faced and Solutions

### 19.1 Managing Multiple User Roles

Challenge:
The platform serves customers, laborers, and admins with different permissions.

Solution:
Role-based middleware was added to protect routes and separate workflows cleanly.

### 19.2 Secure Form Handling

Challenge:
Forms for registration, booking, and profile management are vulnerable to invalid or malicious input.

Solution:
CSRF protection, rate limiting, and validation middleware were introduced to secure form submissions.

### 19.3 File Upload Management

Challenge:
Laborer profiles needed image upload support without storing files directly on the application server.

Solution:
Cloudinary and Multer were integrated for hosted image storage and upload processing.

### 19.4 Trust and Quality Signals

Challenge:
Customers need confidence before hiring a laborer.

Solution:
A review and rating module was implemented, and average ratings are recalculated dynamically.

### 19.5 Booking Communication

Challenge:
Customers need a clear response when their booking is accepted.

Solution:
Mailtrap-based email notification was added for booking acceptance.

## 20. Limitations of the Current Version

The current implementation is strong as an academic and portfolio project, but some enhancements are still possible:

- Automated test coverage is not yet implemented
- In-app chat and real-time messaging are not available
- Online payments are not integrated
- Advanced geo-location search and maps are not implemented
- Admin controls are currently limited to dashboard visibility
- Deployment scripts and CI/CD configuration are not included

## 21. Future Enhancements

The following features can be added in future versions:

- Real-time chat between customer and laborer
- Payment gateway integration
- OTP or email verification during registration
- Advanced search by exact location and distance radius
- Laborer availability calendar
- Push notifications or SMS alerts
- Rich admin moderation features
- Automated unit, integration, and end-to-end testing
- Docker-based deployment and CI/CD pipeline
- Recommendation engine for matching laborers to jobs

## 22. Outcome and Learning

This project helped demonstrate and strengthen practical skills in:

- Backend development with Node.js and Express.js
- Schema design and data relationships using MongoDB and Mongoose
- Session authentication and role-based authorization
- Server-side rendering with EJS
- Secure web development practices
- Integration of third-party services such as Cloudinary, Mailtrap, and Firebase
- Building a complete workflow-oriented application instead of isolated CRUD screens

From a placement perspective, this project reflects the ability to design, build, and organize a complete full-stack product with real user roles and operational workflows.

## 23. Conclusion

MY Labour is a complete service marketplace prototype that solves a relevant real-world problem: connecting customers with local skilled laborers in a structured and reliable way. The application includes secure user authentication, laborer profile creation, job posting, booking management, reviews, admin monitoring, media upload, and email notification. Its modular code structure and realistic features make it a strong academic and placement project.

The project can be presented confidently as a full-stack web application demonstrating backend engineering, database design, user workflow planning, and secure web development fundamentals.

## 24. Placement-Ready Summary

### 24.1 One-Paragraph Summary

MY Labour is a full-stack labor marketplace web application built with Node.js, Express.js, MongoDB, and EJS. It connects customers with skilled laborers by allowing customers to browse profiles, post jobs, and send booking requests, while laborers can create detailed profiles, manage bookings, and receive reviews. The project includes practical features such as role-based authentication, MongoDB session storage, password hashing, CSRF protection, rate limiting, Cloudinary image uploads, Mailtrap email notifications, and an admin dashboard.

### 24.2 Resume-Friendly Bullet Points

- Built a full-stack labor marketplace platform using Node.js, Express.js, MongoDB, Mongoose, EJS, and Bootstrap.
- Implemented role-based authentication and authorization for customer, laborer, and admin users using Passport.js and session-based login.
- Developed modules for laborer profiles, job posting, booking management, reviews and ratings, admin statistics, and Cloudinary-based image uploads.
- Added security features including bcrypt password hashing, CSRF protection, Helmet headers, rate limiting, validation middleware, and centralized error handling.
- Integrated email notifications through Mailtrap and analytics setup through Firebase Analytics.

### 24.3 Interview Talking Points

- Why MVC-style structure was chosen for maintainability
- How role-based authorization was enforced
- How ratings are recalculated after review creation or deletion
- How booking workflow supports both direct and job-based hiring
- Why MongoDB was suitable for flexible profile and booking data
- What production improvements would be implemented next

