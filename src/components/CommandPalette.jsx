import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Mail, Sun, Search, Cpu, Bomb, Zap, Moon, PartyPopper, Check, ArrowLeft, Code } from 'lucide-react';
import confetti from 'canvas-confetti';
import './CommandPalette.css';

// Local verified exam programs (Hidden until searched)
const examPrograms = {
    "p1": `<!DOCTYPE html>
<html>
<head>
    <title>Student Details</title>
</head>
<body>
    <form method="GET" action="">
        Name: <input type="text" name="name" required><br><br>
        Age: <input type="number" name="age" required><br><br>
        <input type="submit" name="submit" value="Submit">
    </form>

    <?php
    if (isset($_GET['submit'])) {
        $name = htmlspecialchars($_GET['name']);
        $age = htmlspecialchars($_GET['age']);

        echo "<h3>Output:</h3>";
        echo "Name: " . $name . "<br>";
        echo "Age: " . $age;
    }
    ?>
</body>
</html>`,

    "p2": `<!DOCTYPE html>
<html>
<head>
    <title>Student Information</title>
</head>
<body>
    <form method="POST" action="">
        Name: <input type="text" name="name" required><br><br>
        Email: <input type="email" name="email" required><br><br>
        Course: <input type="text" name="course" required><br><br>
        <input type="submit" name="submit" value="Submit">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $name = htmlspecialchars($_POST['name']);
        $email = htmlspecialchars($_POST['email']);
        $course = htmlspecialchars($_POST['course']);

        echo "<h3>Submitted Information:</h3>";
        echo "Name: " . $name . "<br>";
        echo "Email: " . $email . "<br>";
        echo "Course: " . $course;
    }
    ?>
</body>
</html>`,

    "p3": `<!DOCTYPE html>
<html>
<head>
    <title>Registration Form</title>
</head>
<body>
    <form method="POST" action="">
        Name: <input type="text" name="name" required><br><br>
        Email: <input type="email" name="email" required><br><br>
        Mobile Number: <input type="text" name="mobile" required><br><br>
        Gender: 
        <input type="radio" name="gender" value="Male" required> Male
        <input type="radio" name="gender" value="Female"> Female<br><br>
        Course: <input type="text" name="course" required><br><br>
        <input type="submit" name="submit" value="Register">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $name = htmlspecialchars($_POST['name']);
        $email = htmlspecialchars($_POST['email']);
        $mobile = htmlspecialchars($_POST['mobile']);
        $gender = htmlspecialchars($_POST['gender']);
        $course = htmlspecialchars($_POST['course']);

        echo "<h3>Registration Details:</h3>";
        echo "Name: " . $name . "<br>";
        echo "Email: " . $email . "<br>";
        echo "Mobile: " . $mobile . "<br>";
        echo "Gender: " . $gender . "<br>";
        echo "Course: " . $course;
    }
    ?>
</body>
</html>`,

    "p4": `<!DOCTYPE html>
<html>
<head>
    <title>Search Student</title>
</head>
<body>
    <form method="GET" action="">
        Student Name: <input type="text" name="student_name" required>
        <input type="submit" name="search" value="Search">
    </form>

    <?php
    if (isset($_GET['search'])) {
        $searchName = trim($_GET['student_name']);
        $students = array("Darshan", "Aman", "Rohan", "Priya", "Neha");

        $found = false;
        foreach ($students as $student) {
            if (strcasecmp($student, $searchName) === 0) {
                $found = true;
                break;
            }
        }

        echo "<h3>Search Result:</h3>";
        if ($found) {
            echo "Student found";
        } else {
            echo "Student not found";
        }
    }
    ?>
</body>
</html>`,

    "p5": `<!DOCTYPE html>
<html>
<head>
    <title>Marksheet</title>
</head>
<body>
    <form method="POST" action="">
        Student Name: <input type="text" name="name" required><br><br>
        Subject 1: <input type="number" name="m1" min="0" max="100" required><br><br>
        Subject 2: <input type="number" name="m2" min="0" max="100" required><br><br>
        Subject 3: <input type="number" name="m3" min="0" max="100" required><br><br>
        Subject 4: <input type="number" name="m4" min="0" max="100" required><br><br>
        Subject 5: <input type="number" name="m5" min="0" max="100" required><br><br>
        <input type="submit" name="calculate" value="Calculate">
    </form>

    <?php
    if (isset($_POST['calculate'])) {
        $name = htmlspecialchars($_POST['name']);
        $m1 = $_POST['m1'];
        $m2 = $_POST['m2'];
        $m3 = $_POST['m3'];
        $m4 = $_POST['m4'];
        $m5 = $_POST['m5'];

        $total = $m1 + $m2 + $m3 + $m4 + $m5;
        $percentage = $total / 5;

        if ($percentage >= 90) {
            $grade = "A+";
        } elseif ($percentage >= 75) {
            $grade = "A";
        } elseif ($percentage >= 60) {
            $grade = "B";
        } elseif ($percentage >= 50) {
            $grade = "C";
        } elseif ($percentage >= 35) {
            $grade = "D";
        } else {
            $grade = "F";
        }

        echo "<h3>Result:</h3>";
        echo "Student Name: " . $name . "<br>";
        echo "Total Marks: " . $total . " / 500<br>";
        echo "Percentage: " . $percentage . "%<br>";
        echo "Grade: " . $grade;
    }
    ?>
</body>
</html>`,

    "p6": `<!DOCTYPE html>
<html>
<head>
    <title>Feedback Form</title>
</head>
<body>
    <form method="POST" action="">
        Name: <input type="text" name="name" required><br><br>
        Email: <input type="email" name="email" required><br><br>
        Rating: 
        <select name="rating" required>
            <option value="5">5</option>
            <option value="4">4</option>
            <option value="3">3</option>
            <option value="2">2</option>
            <option value="1">1</option>
        </select><br><br>
        Comments:<br>
        <textarea name="comments" rows="4" cols="30" required></textarea><br><br>
        <input type="submit" name="submit" value="Submit Feedback">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $name = htmlspecialchars($_POST['name']);
        $email = htmlspecialchars($_POST['email']);
        $rating = htmlspecialchars($_POST['rating']);
        $comments = nl2br(htmlspecialchars($_POST['comments']));

        echo "<h3>Submitted Feedback:</h3>";
        echo "Name: " . $name . "<br>";
        echo "Email: " . $email . "<br>";
        echo "Rating: " . $rating . "<br>";
        echo "Comments: " . $comments;
    }
    ?>
</body>
</html>`,

    "p7": `<!DOCTYPE html>
<html>
<head>
    <title>Admission Form</title>
</head>
<body>
    <form method="POST" action="">
        Student Name: <input type="text" name="name" required><br><br>
        Date of Birth: <input type="date" name="dob" required><br><br>
        Gender: 
        <input type="radio" name="gender" value="Male" required> Male
        <input type="radio" name="gender" value="Female"> Female<br><br>
        Address:<br>
        <textarea name="address" rows="3" cols="30" required></textarea><br><br>
        Course: <input type="text" name="course" required><br><br>
        Mobile Number: <input type="text" name="mobile" required><br><br>
        <input type="submit" name="submit" value="Submit Admission">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $name = htmlspecialchars($_POST['name']);
        $dob = htmlspecialchars($_POST['dob']);
        $gender = htmlspecialchars($_POST['gender']);
        $address = nl2br(htmlspecialchars($_POST['address']));
        $course = htmlspecialchars($_POST['course']);
        $mobile = htmlspecialchars($_POST['mobile']);

        echo "<h3>Submitted Admission Details:</h3>";
        echo "Name: " . $name . "<br>";
        echo "DOB: " . $dob . "<br>";
        echo "Gender: " . $gender . "<br>";
        echo "Address: " . $address . "<br>";
        echo "Course: " . $course . "<br>";
        echo "Mobile Number: " . $mobile;
    }
    ?>
</body>
</html>`,

    "variables_scope": `<?php
$globalVar = 50;

function testLocalScope() {
    $localVar = 10;
    echo "Local variable inside function: " . $localVar . "<br>";
}

function testGlobalScope() {
    global $globalVar;
    echo "Global variable inside function: " . $globalVar . "<br>";
}

function testStaticScope() {
    static $count = 0;
    $count++;
    echo "Static count: " . $count . "<br>";
}

testLocalScope();
testGlobalScope();
testStaticScope();
testStaticScope();
testStaticScope();
?>`,

    "loops": `<?php
echo "For loop: ";
for ($i = 1; $i <= 5; $i++) {
    echo $i . " ";
}
echo "<br>";

echo "While loop: ";
$j = 1;
while ($j <= 5) {
    echo $j . " ";
    $j++;
}
echo "<br>";

echo "Do While loop: ";
$k = 1;
do {
    echo $k . " ";
    $k++;
} while ($k <= 5);
echo "<br>";

echo "Foreach loop: ";
$fruits = array("Apple", "Mango", "Banana");
foreach ($fruits as $fruit) {
    echo $fruit . " ";
}
?>`,

    "arrays": `<?php
$indexedArray = array("Red", "Green", "Blue");
echo "Indexed Array: " . $indexedArray[0] . ", " . $indexedArray[1] . "<br>";

$assocArray = array("name" => "Darshan", "course" => "IMSC", "year" => 2);
echo "Associative Array: " . $assocArray["name"] . " studies " . $assocArray["course"] . "<br>";

$multiArray = array(
    array("Darshan", 20, "IMSC"),
    array("Riya", 21, "BCA")
);
echo "Multidimensional Array: " . $multiArray[0][0] . " is in " . $multiArray[0][2];
?>`,

    "functions": `<?php
function greet() {
    echo "Hello, welcome to PHP!<br>";
}

function add($a, $b) {
    return $a + $b;
}

function greetUser($name = "Guest") {
    echo "Hello, " . $name . "!<br>";
}

greet();
echo "Sum = " . add(15, 25) . "<br>";
greetUser();
greetUser("Darshan");
?>`,

    "switch": `<?php
$day = "Tue";

switch ($day) {
    case "Mon":
        echo "Start of week";
        break;
    case "Tue":
        echo "Second day";
        break;
    default:
        echo "Some other day";
}
?>`,

    "oop_constructor": `<?php
class Student {
    public $name;
    public $course;

    public function __construct($name, $course) {
        $this->name = $name;
        $this->course = $course;
    }

    public function displayDetails() {
        echo "Student Name: " . $this->name . "<br>";
        echo "Course: " . $this->course . "<br>";
    }
}

$student1 = new Student("Darshan", "Computer Science");
$student1->displayDetails();
?>`,

    "oop_inheritance": `<?php
class Person {
    public $name;

    public function __construct($name) {
        $this->name = $name;
    }
}

class Student extends Person {
    public $course;

    public function __construct($name, $course) {
        parent::__construct($name);
        $this->course = $course;
    }

    public function show() {
        echo "Name: " . $this->name . "<br>Course: " . $this->course;
    }
}

$s = new Student("Darshan", "BCA");
$s->show();
?>`,

    "mysql_connect": `<?php
$host = "localhost";
$user = "root";
$pass = "";
$db = "college_db";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "INSERT INTO students (name, email) VALUES ('Darshan', 'darshan@example.com')";

if ($conn->query($sql) === TRUE) {
    echo "New record created successfully";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>`,

    "file_upload": `<!DOCTYPE html>
<html>
<body>
    <form action="" method="POST" enctype="multipart/form-data">
        Select file to upload:
        <input type="file" name="uploadFile" required><br><br>
        <input type="submit" name="submit" value="Upload">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $fileName = $_FILES['uploadFile']['name'];
        $tempPath = $_FILES['uploadFile']['tmp_name'];
        $targetDir = "uploads/";

        if (!is_dir($targetDir)) {
            mkdir($targetDir, 0777, true);
        }

        if (move_uploaded_file($tempPath, $targetDir . $fileName)) {
            echo "File uploaded successfully: " . htmlspecialchars($fileName);
        } else {
            echo "File upload failed";
        }
    }
    ?>
</body>
</html>`,

    "session_login": `<!DOCTYPE html>
<html>
<body>
    <form method="POST" action="">
        Username: <input type="text" name="username" required><br><br>
        Password: <input type="password" name="password" required><br><br>
        <input type="submit" name="login" value="Login">
        <input type="submit" name="logout" value="Logout">
    </form>

    <?php
    session_start();

    if (isset($_POST['login'])) {
        $username = htmlspecialchars($_POST['username']);
        $password = $_POST['password'];

        if ($username === "admin" && $password === "12345") {
            $_SESSION['user'] = $username;
            echo "<h3>Login successful! Welcome, " . $_SESSION['user'] . "</h3>";
        } else {
            echo "<h3>Invalid username or password</h3>";
        }
    }

    if (isset($_POST['logout'])) {
        session_destroy();
        echo "<h3>Logged out successfully</h3>";
    }
    ?>
</body>
</html>`,

    "calculator": `<!DOCTYPE html>
<html>
<body>
    <form method="POST" action="">
        Number 1: <input type="number" name="n1" required><br><br>
        Number 2: <input type="number" name="n2" required><br><br>
        Operation:
        <select name="op">
            <option value="add">Add (+)</option>
            <option value="sub">Subtract (-)</option>
            <option value="mul">Multiply (*)</option>
            <option value="div">Divide (/)</option>
        </select><br><br>
        <input type="submit" name="calc" value="Calculate">
    </form>

    <?php
    if (isset($_POST['calc'])) {
        $n1 = $_POST['n1'];
        $n2 = $_POST['n2'];
        $op = $_POST['op'];
        $res = 0;

        switch ($op) {
            case "add": $res = $n1 + $n2; break;
            case "sub": $res = $n1 - $n2; break;
            case "mul": $res = $n1 * $n2; break;
            case "div": $res = ($n2 != 0) ? ($n1 / $n2) : "Cannot divide by zero"; break;
        }

        echo "<h3>Result: " . $res . "</h3>";
    }
    ?>
</body>
</html>`,

    "prime": `<!DOCTYPE html>
<html>
<body>
    <form method="POST" action="">
        Enter Number: <input type="number" name="num" required><br><br>
        <input type="submit" name="check" value="Check Prime">
    </form>

    <?php
    if (isset($_POST['check'])) {
        $n = (int)$_POST['num'];
        $isPrime = ($n > 1);

        for ($i = 2; $i <= sqrt($n); $i++) {
            if ($n % $i === 0) {
                $isPrime = false;
                break;
            }
        }

        echo "<h3>" . $n . ($isPrime ? " is a Prime Number" : " is NOT a Prime Number") . "</h3>";
    }
    ?>
</body>
</html>`,

    "fibonacci": `<!DOCTYPE html>
<html>
<body>
    <form method="POST" action="">
        Number of terms: <input type="number" name="terms" required><br><br>
        <input type="submit" name="submit" value="Generate">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $n = (int)$_POST['terms'];
        $n1 = 0;
        $n2 = 1;

        echo "<h3>Fibonacci Series:</h3>";
        for ($i = 0; $i < $n; $i++) {
            echo $n1 . " ";
            $n3 = $n1 + $n2;
            $n1 = $n2;
            $n2 = $n3;
        }
    }
    ?>
</body>
</html>`,

    "palindrome": `<!DOCTYPE html>
<html>
<body>
    <form method="POST" action="">
        Enter string: <input type="text" name="str" required><br><br>
        <input type="submit" name="submit" value="Check Palindrome">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $str = htmlspecialchars($_POST['str']);
        $rev = strrev($str);

        if (strcasecmp($str, $rev) === 0) {
            echo "<h3>'$str' is a Palindrome.</h3>";
        } else {
            echo "<h3>'$str' is NOT a Palindrome.</h3>";
        }
    }
    ?>
</body>
</html>`,

    "factorial": `<!DOCTYPE html>
<html>
<body>
    <form method="POST" action="">
        Enter number: <input type="number" name="num" min="0" required><br><br>
        <input type="submit" name="submit" value="Calculate Factorial">
    </form>

    <?php
    if (isset($_POST['submit'])) {
        $n = (int)$_POST['num'];
        $fact = 1;
        for ($i = 1; $i <= $n; $i++) {
            $fact *= $i;
        }
        echo "<h3>Factorial of $n is: $fact</h3>";
    }
    ?>
</body>
</html>`
};

function checkLocalMatch(q) {
    const query = q.toLowerCase().trim();
    if (query === '1' || (query.includes('student') && query.includes('age') && query.includes('get'))) return examPrograms["p1"];
    if (query === '2' || (query.includes('student') && query.includes('email') && query.includes('course') && query.includes('post'))) return examPrograms["p2"];
    if (query === '3' || query.includes('registration')) return examPrograms["p3"];
    if (query === '4' || (query.includes('search') && query.includes('student'))) return examPrograms["p4"];
    if (query === '5' || query.includes('marks') || query.includes('percentage') || query.includes('grade')) return examPrograms["p5"];
    if (query === '6' || query.includes('feedback') || query.includes('rating')) return examPrograms["p6"];
    if (query === '7' || query.includes('admission') || (query.includes('dob') && query.includes('address'))) return examPrograms["p7"];
    
    // OOP & Class
    if (query.includes('class') || query.includes('constructor') || query.includes('object')) return examPrograms["oop_constructor"];
    if (query.includes('inheritance') || query.includes('extends')) return examPrograms["oop_inheritance"];

    // Web & DB
    if (query.includes('mysql') || query.includes('database') || query.includes('connect')) return examPrograms["mysql_connect"];
    if (query.includes('file upload') || query.includes('upload file') || query.includes('upload')) return examPrograms["file_upload"];
    if (query.includes('session') || query.includes('login') || query.includes('logout')) return examPrograms["session_login"];
    if (query.includes('calculator') || query.includes('calc')) return examPrograms["calculator"];

    // Algorithms
    if (query.includes('prime')) return examPrograms["prime"];
    if (query.includes('fibonacci')) return examPrograms["fibonacci"];
    if (query.includes('palindrome')) return examPrograms["palindrome"];
    if (query.includes('factorial')) return examPrograms["factorial"];

    // Viva Concepts
    if (query.includes('variable') || query.includes('scope') || query.includes('static')) return examPrograms["variables_scope"];
    if (query.includes('loop') || query.includes('foreach') || query.includes('while') || query.includes('for loop')) return examPrograms["loops"];
    if (query.includes('array') || query.includes('associative') || query.includes('multidimensional')) return examPrograms["arrays"];
    if (query.includes('function') || query.includes('parameter') || query.includes('default argument')) return examPrograms["functions"];
    if (query.includes('switch') || query.includes('day')) return examPrograms["switch"];
    
    return null;
}

function sanitizeCode(text) {
    if (!text) return '';
    let code = text.trim();

    const fenceMatch = code.match(/```(?:[a-zA-Z]*)\n([\s\S]*?)```/);
    if (fenceMatch) {
        code = fenceMatch[1];
    } else {
        code = code.replace(/^```[a-zA-Z]*\n?/, '').replace(/\n?```$/, '');
    }

    code = code.replace(/<!--[\s\S]*?-->/g, '');
    code = code.replace(/\/\*[\s\S]*?\*\//g, '');

    code = code.split('\n').map(line => {
        const idx = line.indexOf('//');
        if (idx !== -1) {
            const prev = line.substring(0, idx);
            if (!prev.endsWith('http:') && !prev.endsWith('https:')) {
                return prev.trimEnd();
            }
        }
        if (/^\s*#(?![0-9a-fA-F]{3,8}\b)/.test(line)) {
            return '';
        }
        return line;
    }).join('\n');

    code = code.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
    code = code.replace(/\n{3,}/g, '\n\n').trim();

    return code;
}

const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [generatedCode, setGeneratedCode] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const navigate = useNavigate();
    const inputRef = useRef(null);
    const lastSpaceTime = useRef(0);

    const resetState = () => {
        setSearch('');
        setErrorMsg('');
        setGeneratedCode(null);
        setIsLoading(false);
        setCopied(false);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === ' ' && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

            if (e.key === ' ') {
                const now = Date.now();
                if (now - lastSpaceTime.current < 300) {
                    e.preventDefault();
                    setIsOpen(true);
                    resetState();
                    lastSpaceTime.current = 0;
                } else {
                    lastSpaceTime.current = now;
                }
            }
            if (e.key === 'Escape' && isOpen) {
                if (generatedCode) {
                    setGeneratedCode(null);
                } else {
                    setIsOpen(false);
                }
            }
        };

        const handleOpenEvent = () => {
            setIsOpen(true);
            resetState();
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('open-command-palette', handleOpenEvent);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('open-command-palette', handleOpenEvent);
        };
    }, [isOpen, generatedCode]);

    useEffect(() => {
        if (isOpen && inputRef.current && !generatedCode) {
            inputRef.current.focus();
        }
    }, [isOpen, generatedCode]);

    const handleGenerateCode = async (queryText) => {
        const q = (queryText || search).trim();
        if (!q) return;

        setIsLoading(true);
        setErrorMsg('');
        setCopied(false);

        // 1. Check local match
        const localMatch = checkLocalMatch(q);
        if (localMatch) {
            setGeneratedCode(sanitizeCode(localMatch));
            setIsLoading(false);
            return;
        }

        // 2. Query AI Model with model fallbacks
        try {
            const systemPrompt = "You are an expert college PHP practical exam solution engine. Generate clean, executable, error-free PHP 7.4/8.x code.\\n" +
                "RULES:\\n" +
                "1. Self-contained single file with complete HTML structure <!DOCTYPE html><html><body>.\\n" +
                "2. Form method must match request with action=\\\"\\\".\\n" +
                "3. Process logic in same file with isset().\\n" +
                "4. Sanitize with htmlspecialchars().\\n" +
                "5. STRICTLY NO comments (no //, no /* */, no <!-- -->, no #).\\n" +
                "6. STRICTLY NO emojis.\\n" +
                "7. STRICTLY NO introductory text, NO explanations, NO markdown backticks.\\n" +
                "8. ONLY raw, correctly formatted code.";

            const candidateModels = ['openai-fast', 'gpt-oss-20b'];
            let rawText = '';
            let success = false;

            for (const model of candidateModels) {
                try {
                    const response = await fetch('https://text.pollinations.ai/', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            messages: [
                                { role: 'system', content: systemPrompt },
                                { role: 'user', content: q }
                            ],
                            model: model
                        })
                    });

                    if (response.ok) {
                        const txt = await response.text();
                        if (txt && !txt.includes('Free limit reached') && !txt.includes('SERVICE_UNAVAILABLE') && !txt.includes('"status":503')) {
                            rawText = txt;
                            success = true;
                            break;
                        }
                    }
                } catch (e) {
                    // Try next candidate
                }
            }

            if (!success || !rawText) {
                throw new Error('All AI models unavailable');
            }

            const cleaned = sanitizeCode(rawText);
            if (!cleaned) throw new Error('Empty code received');
            setGeneratedCode(cleaned);
        } catch (err) {
            console.error('Code generation failed:', err);
            setErrorMsg('AI rate limit reached. Please wait 15s and retry, or use topic keywords (e.g. class, prime, login, calculator, mysql).');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        if (!generatedCode) return;
        navigator.clipboard.writeText(generatedCode).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        });
    };

    const commands = [
        {
            id: 'hire_me',
            title: 'Hire Me / Contact',
            icon: <Mail size={16} />,
            action: () => {
                navigate('/contact');
                setIsOpen(false);
            }
        },
        {
            id: 'windeck_architecture',
            title: 'View WinDeck Architecture',
            icon: <Cpu size={16} />,
            action: () => {
                setIsOpen(false);
                window.dispatchEvent(new Event('open-windeck-overlay'));
            }
        },
        {
            id: 'self_destruct',
            title: 'Initiate Self-Destruct',
            icon: <Bomb size={16} color="#ff3b30" />,
            action: () => {
                setIsOpen(false);
                window.dispatchEvent(new Event('trigger-self-destruct'));
            }
        },
        {
            id: 'matrix_protocol',
            title: 'Matrix Protocol',
            icon: <Zap size={16} color="#00ff41" />,
            action: () => {
                setIsOpen(false);
                window.dispatchEvent(new Event('trigger-matrix'));
            }
        },
        {
            id: 'invert_reality',
            title: 'Invert Reality',
            icon: <Moon size={18} />,
            action: () => {
                document.documentElement.classList.toggle('invert-reality');
                setIsOpen(false);
            }
        },
        {
            id: 'deploy_confetti',
            title: 'Deploy Confetti',
            icon: <PartyPopper size={16} color="#ffbd2e" />,
            action: () => {
                setIsOpen(false);
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#ffffff', '#888888', '#333333']
                });
            }
        },
        {
            id: 'light_mode',
            title: 'Toggle Light Mode',
            icon: <Sun size={16} />,
            action: () => {
                setErrorMsg('Error: Engineers only work in the dark.');
                setTimeout(() => {
                    setIsOpen(false);
                    setErrorMsg('');
                }, 3000);
            }
        }
    ];

    const filteredCommands = commands.filter(cmd => 
        cmd.title.toLowerCase().includes(search.toLowerCase()) || 
        cmd.id.toLowerCase().includes(search.toLowerCase())
    );

    const handleInputKeyDown = (e) => {
        if (e.key === 'Enter') {
            if (filteredCommands.length === 1 && search.length > 2) {
                filteredCommands[0].action();
            } else if (search.trim()) {
                handleGenerateCode(search.trim());
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="cp-overlay" onClick={() => setIsOpen(false)}>
                    <motion.div 
                        className={`cp-modal ${generatedCode ? 'has-code' : ''}`}
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="cp-search-header">
                            <div className="cp-apple-buttons">
                                <button className="apple-btn close" onClick={() => setIsOpen(false)} title="Close"></button>
                                <button className="apple-btn minimize" onClick={() => setIsOpen(false)} title="Minimize"></button>
                                <button className="apple-btn expand" onClick={() => setIsOpen(false)} title="Expand"></button>
                            </div>
                            <Search size={20} className="cp-search-icon" style={{ marginLeft: '12px' }} />
                            <input 
                                ref={inputRef}
                                type="text"
                                className="cp-input"
                                placeholder="Type a command or search..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    if (generatedCode) setGeneratedCode(null);
                                }}
                                onKeyDown={handleInputKeyDown}
                            />
                            <div className="cp-badge">ESC</div>
                        </div>

                        {errorMsg && (
                            <div className="cp-error">
                                <span className="cp-error-text">{errorMsg}</span>
                            </div>
                        )}

                        {isLoading && (
                            <div className="cp-loading-view">
                                <div className="cp-spinner"></div>
                                <span>Generating code...</span>
                            </div>
                        )}

                        {!isLoading && generatedCode && (
                            <div className="cp-code-container">
                                <div className="cp-code-toolbar">
                                    <button 
                                        className="cp-code-back-btn" 
                                        onClick={() => setGeneratedCode(null)}
                                        title="Back to commands"
                                    >
                                        <ArrowLeft size={14} /> Back
                                    </button>
                                    <button 
                                        className={`cp-code-copy-btn ${copied ? 'copied' : ''}`}
                                        onClick={handleCopy}
                                    >
                                        {copied ? (
                                            <>
                                                <Check size={14} /> Copied!
                                            </>
                                        ) : (
                                            'Copy'
                                        )}
                                    </button>
                                </div>
                                <div className="cp-code-scroll">
                                    <pre className="cp-code-content">{generatedCode}</pre>
                                </div>
                            </div>
                        )}

                        {!isLoading && !generatedCode && (
                            <div className="cp-list">
                                <div className="cp-list-label">Suggestions</div>
                                {filteredCommands.length > 0 ? (
                                    filteredCommands.map((cmd) => (
                                        <button 
                                            key={cmd.id} 
                                            className="cp-item interactive"
                                            onClick={cmd.action}
                                        >
                                            <div className="cp-item-icon">{cmd.icon}</div>
                                            <span>{cmd.title}</span>
                                        </button>
                                    ))
                                ) : null}

                                {search.trim().length > 0 && (
                                    <button 
                                        className="cp-item interactive"
                                        onClick={() => handleGenerateCode(search)}
                                    >
                                        <div className="cp-item-icon"><Code size={16} /></div>
                                        <span>Generate Code for "{search}"</span>
                                    </button>
                                )}
                            </div>
                        )}
                        
                        <div className="cp-footer">
                            <Command size={14} /> <span>Command Palette</span>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
