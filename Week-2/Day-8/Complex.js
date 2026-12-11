/*
 * DAY 8 — INTERMEDIATE ARRAY METHODS
 * Scenario: Report on a developer portfolio's projects.
 * Run: node Complex.js
 */

// PURPOSE: Store project records as objects with consistent property names.
const projects = [
  { name: "Portfolio", category: "frontend", complete: true, hours: 12 },
  { name: "Financial Buddy", category: "fullstack", complete: false, hours: 30 },
  { name: "API Service", category: "backend", complete: true, hours: 18 },
  { name: "Learning Platform", category: "frontend", complete: false, hours: 45 },
  { name: "Cloud Dashboard", category: "fullstack", complete: true, hours: 24 }
];

// LOGIC: Each object represents one project. The consistent fields let the same callback inspect every project.
console.table(projects);

// PURPOSE: Print a numbered summary of every project.
projects.forEach(function (project, index) {
  console.log(`${index + 1}. ${project.name} | ${project.category} | Complete: ${project.complete}`);
});

// LOGIC: forEach() performs an action for each project. It does not create a new array of callback results.

// PURPOSE: Convert each project object into a short display label.
const projectLabels = projects.map(function (project) {
  return `${project.name} (${project.category})`;
});

// LOGIC: map() creates a new array with one transformed string for every project.
console.log("Project labels:", projectLabels);

// PURPOSE: Select only projects marked complete.
const completedProjects = projects.filter(function (project) {
  return project.complete === true;
});

// LOGIC: filter() returns the original project objects that pass the condition.
console.log("Completed projects:");
console.table(completedProjects);

// PURPOSE: Select completed projects and then convert the selected objects into names.
const completedProjectNames = projects
  .filter(function (project) {
    return project.complete === true;
  })
  .map(function (project) {
    return project.name;
  });

// LOGIC: Chaining runs in order. filter() selects objects first; map() transforms those objects into names.
console.log("Completed project names:", completedProjectNames);

// PURPOSE: Select completed projects that took fewer than twenty-five hours.
const quickCompletedProjects = projects.filter(function (project) {
  const isComplete = project.complete === true;
  const isUnder25Hours = project.hours < 25;
  console.log(project.name, { isComplete, isUnder25Hours });
  return isComplete && isUnder25Hours;
});

// LOGIC: && means both conditions must be true for a project to remain in the filtered array.
console.log("Completed projects under 25 hours:");
console.table(quickCompletedProjects);

// PURPOSE: Show how inspecting object properties can reveal a spelling mistake.
projects.forEach(function (project) {
  console.log("Property inspection:", project.name, project.category, project.catagory);
});

// LOGIC: category exists, but catagory does not. A misspelled property name evaluates to undefined.

// PURPOSE: Find incomplete frontend projects and return only their names.
function getIncompleteFrontendProjectNames(projectList) {
  return projectList
    .filter(function (project) {
      return project.complete === true && project.catagory === "frontend";
    })
    .map(function (project) {
      return project.name;
    });
}

// LOGIC: STUDENT CHALLENGE — there are two bugs. Incomplete projects should have complete === false, and the property is category, not catagory.

// PURPOSE: Run the challenge and compare the actual result with the requirement.
console.log("\nCHALLENGE");
console.log("Requirement: names of incomplete frontend projects.");
console.log("Expected after correction: [ 'Learning Platform' ]");
console.log("Current result:", getIncompleteFrontendProjectNames(projects));

// LOGIC: Inspect each condition separately, correct both bugs, and run the program again.

// PURPOSE: Display independent tasks for students to complete.
console.log("\nSTUDENT TASKS");
console.log("A. Filter projects in the backend category.");
console.log("B. Use map() to create an array of backend project names.");
console.log("C. Use forEach() to print 'Backend project:' before each name.");
console.log("D. Filter projects requiring fewer than 25 hours.");
console.log("E. Explain why forEach() is suitable for task C.");
console.log("F. Explain both bugs in getIncompleteFrontendProjectNames().");

// LOGIC: The tasks move from selecting data, to transforming data, to choosing a method based on the requirement.
