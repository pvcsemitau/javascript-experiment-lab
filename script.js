
// Store student records in an array
let students = [];

// Get the form
const form = document.getElementById("studentForm");

// Listen for form submission
form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get values from input fields
    const name = document.getElementById("studentName").value;
    const subject = document.getElementById("subject").value;
    const mark = Number(document.getElementById("marks").value);

    // Validate the input
    if (name.trim() === "" || subject.trim() === "" ||
        document.getElementById("marks").value === "" ||
        mark < 0 || mark > 100) {

        alert("Please enter valid student details and marks (0-100).");
        return;
    }

    // Create a student object
    const student = {
        id: Date.now(),
        name: name,
        subject: subject,
        mark: mark
    };

    // Add student to array
students.push(student);

// Display student records
displayStudents();

// Update statistics
calculateStatistics();

// Clear the form
form.reset();

alert("Student added successfully!");
});

// Function to display students
function displayStudents(records = students) {

    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    records.forEach(function(student) {

        const record = document.createElement("p");

        record.textContent =
            "Name: " + student.name +
            " | Subject: " + student.subject +
            " | Marks: " + student.mark;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            students = students.filter(function(s) {
            return s.id !== student.id;
            });

    displayStudents();
    calculateStatistics();
};

        studentList.appendChild(record);
        studentList.appendChild(deleteButton);

    });
}

// Search student records
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const query = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(query) ||
               student.subject.toLowerCase().includes(query);

    });

    displayStudents(filteredStudents);

});


// Calculate student statistics
function calculateStatistics() {

    // Total number of students
    const total = students.length;

    // Calculate average marks
    const totalMarks = students.reduce(function(sum, student) {
        return sum + student.mark;
    }, 0);

    const average = total === 0 ? 0 : totalMarks / total;

    // Find highest mark
    const highest = total === 0
        ? 0
        : Math.max(...students.map(student => student.mark));

    // Display statistics
    document.getElementById("totalStudents").textContent = total;

    document.getElementById("averageMarks").textContent =
        average.toFixed(2);

    document.getElementById("highestMarks").textContent = highest;
}

calculateStatistics();


document.getElementById("exportBtn").addEventListener("click", function() {

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "student-records.json";

    link.click();

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);
});


document.getElementById("importFile").addEventListener("change", async function(event) {

    const file = event.target.files[0];

    if (!file) return;

    try {
        const text = await file.text();
        const records = JSON.parse(text);

        const valid = Array.isArray(records) &&
            records.every(function(student) {
                return student !== null &&
                    typeof student === "object" &&
                    !Array.isArray(student) &&
                    Number.isFinite(student.id) &&
                    typeof student.name === "string" &&
                    student.name.trim() !== "" &&
                    typeof student.subject === "string" &&
                    student.subject.trim() !== "" &&
                    Number.isFinite(student.mark) &&
                    student.mark >= 0 &&
                    student.mark <= 100;
            });

        if (!valid) {
            throw new Error("Invalid student records");
        }

        students = records;

        document.getElementById("searchInput").value = "";

        displayStudents();
        calculateStatistics();

        alert("Student records imported successfully!");

    } catch (error) {
        alert("Invalid JSON file! Please select a valid student records file.");
    }

    event.target.value = "";
});
