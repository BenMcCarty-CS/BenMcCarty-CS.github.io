---
title: 'Trip Planner API App'
description: 'Java RESTful API in Java'
tech: ['java', 'agile-development', 'software-engineering', 'rest-apis', 'databases', 'server']
kind: class # personal | class | hackathon | research | work
date: 2026-05-20
featured: false
order: 2
---

## What It Was

As a part of my CS314: Software engineering couse, I worked in the same 5 person Agile team for the semester to develop a RESTful API as a backend to a trip planning web app.
We worked in 5 3-week springs, with different group members taking the lead for each sprint.
We acted as a software development team, with our professor being the client, and the TAs being the DevOps team.

## The Professor

The course was taught by [Dave Matthews](https://www.cs.colostate.edu/~davematt/#/) who primarily worked for Hewlett-Packard in software Research & Development as a Program manager.
Dave brought his real world experience in industry and made the course as a way to prepare students for industry.

## The Format

#### Sprint Planning

Starting the sprint involved building our issue boards: assigning labels, comments, story points, relevant epics, story points.
We would then make decisions about how to improve our process for this sprint.

#### Sprint Development

Once planning ended we would assign our issues to ourselves. During the sprint we would develop code and create pull requests to be reviewed by other group members.
We would explain our reasoning behind our programming decisions, update when code didn't meet our standards, and potentially create new issues if our original planning fell short.
We used a review process that required test-driven development, passing tests, small commits and pull requests, no merge conflicts, and approval from two reviewers.
We participated in scrums three times a week, we were able to improve throughout the semester our flow, getting faster, improving our communication, and keeping other members knowledgeable on what we've worked on.
We also documented a wiki in GitHub that tracked our progress and other relevant information.

#### Sprint Review

At the end of the sprint, we created an official release to be graded.
We presented our results to our client (either the professor or a TA), and answered questions about our implementation.
We would then reflect on our sprint about what went well, what went poorly, what needed improvement, and where we needed to improve.

## Sprints

#### Sprint 1

Sprint 1 gave our team an introduction to:

- Configuration Management practices with GitHub, GitHub Actions, and GitHub Releases.
- Requirement Management, Planning, Estimation, Monitoring & Control, and Process Quality Assurance practices with Scrum and GitHub Projects.
- Setting up our local development environment
- Learn about JSON and JSON schemas used in the API for the project.

We started with a full class activity with 140+ students attempting to open PRs to add a line to a file and keep it in order while relying on a teammate to merge your change, and being unable to edit other students lines. It gave an excellent demonstration of what happens when many people don't utilize good merge practices and the difficulty of organizing in large groups.

We also completed our first two epics: "About Team" and "About Member". Where we updated an about request from the RESTful API, that included images, descriptions, and a mission statement for our group.

#### Sprint 2

Sprint 2 involved two epics:

- Distances Protocol: returning a distance between two places based on input from the user via their API request and implementing a factory design pattern.
- Distances Formulas: implementing different ways to calculate distances between locations with variable earth radii, different formulas, and utilizing the factory design pattern.

We completed both epics completely. But we ran into a backlog of unreviewed pull requests, so we updated our group policy to require someone to review all currently open PRs before their new PR would be reviewed.

Sprint 2 gaves un an opportunity to learn and practice good verification and validation practices including unit testing, integration testing, and test coverage.

#### Sprint 3

Sprint 3 introduced four new epics:

- Tour Protocol: being able to return the distance between many different places a user selects in order the user provides inside of a desired response time.
- Tour Construction: included shortening the distance between a users list of desired places by implementing a nearest neighbor algorithm.
- Tour Optimizer 2 opt: improve a users places by utilizing a two-opt algorithm for a better route.
- Tour Optimizer 3 opt: shorten a users places further using a 3-opt algorithm.

We completed all of our sprints utilizing another factory design for our optimizers. We also added in benchmarking to use the best optimization algorithm for the user's number of places and desired response time.

Sprint 3 focused on peer review practices, including pull request reviews, formal code inspections, and bug hunts reviewed as a team. It also began our usage of Postman API testing, giving us better and more in-depth testing.

#### Sprint 4

Sprint 4 included three new epics:

- Find Protocol: adding in a new request type for users to find nearby cities, and airports from a given location using database connections.
- Near Cities: connecting a MongoDB(NoSQL) data source on another machine to the server in order to return a list of cities that are similar the the user's query.
- Near Airports: connecting a MariaDB(SQL) database to the server to return airports similar to a user's search.

We once again completed all three of our epics. We succeeded in providing users dynamic responses to their searches that were accurate to what they were looking for.

Sprint 4 focused on refactoring, technical solutions, and product integration. This was a much more complicated sprint than previously, with less guidance from the course. This required us to be willing to accept that our code needed to be changed, and think more carefully about our solutions and how it interacted with the rest of the system.

#### Sprint 5

Sprint 5 did not have any new epics. Instead it focused on going back and improving our existing work.

We focused on improving test coverage, improving error handling, fixing a few bugs leftover from Sprint 4, and cleaning up the codebase in it's entirety.

While we didn't have anything new, the point was to learn about CMMI (Capability Maturity Model Integration). It let us go back and think about how we could've done better earlier in the class, improve currently on working code, and how the platform can be built on in the future.

## Reflction

This is what I think was my most important class in my academic career. I got close to real experience working in a software development group, guidance from a professor with experience in industry, and a chance to work in a growing codebase utilizing real software engineering practices.

I didn't love my group members the whole time, I stressed more than I should've, I put in late hours to get it ready for a release to present, but I had fun, I got better at programming, I learned, I got better at working in a team with people I didn't know and never met in-person. So, all-in-all I think it was worth it.
