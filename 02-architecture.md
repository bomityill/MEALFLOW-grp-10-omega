# BU-SEN _ Second Assignment
## 1. Shape of system decision
For our student management system,I have decided to use Monolithic Architecture.A monolithic architecture means that different parts of the application are developed and managed as one complete system.For example the login page,result management and other functions will all be part of the same application.Another reason for choosing this architecture is that it is suitable for a small development team.the system will have different sections,but they'll all work together as one application For example
# User Management
This will allow users such as students and administrators to log in and access the system 
# Student Management 
This will handle student registration and personal information 
# Course Management
This will help manage courses offered by students 
# Result Management 
This will allow staffs to enter and manage students result 
In conclusion I believe a monolithic architecture is a good choice for this system because it is simple affordable and easier for our team to develop and maintain 
## 2. Database decision and how to host it
I have decided to use MySQL.MySQL is a type of relational DBMS it can help store,organize and manage various types of related data, such as the details of student,courses,registration and exam results.With MySQL I will be able to store each piece of data in it's appropriate table and connect them as needed.For example the database will contain the following tables 
# Students Table
This table will contain students names,registration numbers,email addresses and personal details.
# Course Table 
This table will contain details of users and their login information 
# Result Table 
This will store students examination scores and grades 
# Registration Table 
This table will contain details of courses a student has registered for 
We will create relationships between the tables so that the data can be integrated and represented as such.
# How we plan to host the Database
While developing the database we will host it locally on our computers using MySQL.This will allow us to create,edit and test the database operations.Once the system is complete and ready to use,the database can be moved to a cloud serve.This would enable users to access the system online.We will set up passwords to secure the database.We will also perform backups to ensure we don't lose any student data.I'm taking this
approach to keep development cost low as it allows us to test the system locally.
## 3. What to buy and what to build 
Our software project will use a monolithic architecture,with MySQL as database.Based on this we've identified which components we need to buy or create.These include 
# What we will buy
Web Hosting
We will purchase a cloud VPS to host the application.This will give users access to the system over the internet 
Domain Name 
We will purchase a domain name to give the application a unique name and URL address 
We will develop these components ourselves 
Frontend; We wil create the user interface of the application,through which users will interact with the system 
Backend; We will develop the backend to implement application logic to process user request and link various parts of the system together 
User Authentication; We will develop the features for users to create,sign in and out of their accounts 
We decided to purchase web hosting services,domain name etc as they are easily available and will assist in publishing the application on the internet 

