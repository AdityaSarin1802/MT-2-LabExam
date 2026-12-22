import express from 'express';

const app = express();

app.use(express.json());

// Initial Events
let events = [
    {
        id: 1,
        name: "Web Dev Bootcamp",
        club: "Coding Club",
        category: "Technical",
        fee: 200,
        seatsLeft: 30
    },
    {
        id: 2,
        name: "Photography Walk",
        club: "Photo Club",
        category: "Cultural",
        fee: 100,
        seatsLeft: 20
    },
    {
        id: 3,
        name: "24-Hour Hackathon",
        club: "Coding Club",
        category: "Technical",
        fee: 300,
        seatsLeft: 12
    }
];


// =====================================
// Q1. HTML RESPONSES
// =====================================

// GET /
app.get('/', (req, res) => {
    res.status(200).send(`
        <h1>Welcome to College Fest 2026!</h1>
        <p>Welcome to our annual cultural fest.</p>
    `);
});


// GET /rules
app.get('/rules', (req, res) => {
    res.status(200).send(`
        <h1>Event Rules</h1>
        <ul>
            <li>Carry your college ID card.</li>
            <li>Complete registration before participating.</li>
            <li>Follow the instructions of event coordinators.</li>
        </ul>
    `);
});


// =====================================
// Q2. JSON RESPONSES
// =====================================

// GET /events
app.get('/events', (req, res) => {
    res.status(200).json(events);
});


// GET /events/:id
app.get('/events/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const event = events.find(e => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    res.status(200).json(event);
});


// =====================================
// Q3. ADD, UPDATE AND DELETE EVENTS
// =====================================

// POST /events - Add Event
app.post('/events', (req, res) => {

    const { id, name, club, category, fee, seatsLeft } = req.body;

    // Check missing fields
    if (
        id == null ||
        !name ||
        !club ||
        !category ||
        fee == null ||
        seatsLeft == null
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Check positive fee
    if (typeof fee !== 'number' || fee <= 0) {
        return res.status(400).json({
            message: "Fee must be a positive number"
        });
    }

    // Check duplicate ID
    const exists = events.find(e => e.id === id);

    if (exists) {
        return res.status(409).json({
            message: "Event ID already exists"
        });
    }

    const newEvent = {
        id,
        name,
        club,
        category,
        fee,
        seatsLeft
    };

    events.push(newEvent);

    res.status(201).json({
        message: "Event added successfully",
        event: newEvent
    });
});


// PUT /events/:id - Update Event
app.put('/events/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const event = events.find(e => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    const { name, club, category, fee, seatsLeft } = req.body;

    if (name !== undefined) event.name = name;
    if (club !== undefined) event.club = club;
    if (category !== undefined) event.category = category;
    if (fee !== undefined) event.fee = fee;
    if (seatsLeft !== undefined) event.seatsLeft = seatsLeft;

    res.status(200).json({
        message: "Event updated successfully",
        event: event
    });
});


// DELETE /events/:id - Delete Event
app.delete('/events/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const index = events.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    events.splice(index, 1);

    res.status(200).json({
        message: "Event deleted successfully"
    });
});


// POST /events/:id/register - Register Student
app.post('/events/:id/register', (req, res) => {

    const id = parseInt(req.params.id);

    const event = events.find(e => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    if (event.seatsLeft === 0) {
        return res.status(400).json({
            message: "No seats available"
        });
    }

    event.seatsLeft--;

    res.status(200).json({
        message: "Student registered successfully",
        event: event
    });
});


// =====================================
// Q4. ERROR HANDLING
// =====================================

// Unknown Route
app.use((req, res) => {

    res.status(404).json({
        message: "Route not found"
    });

});


// Error Handling Middleware
app.use((err, req, res, next) => {

    // Invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {

        return res.status(400).json({
            message: "Invalid JSON format"
        });

    }

    // Other Server Errors
    res.status(500).json({
        message: "Internal Server Error"
    });

});


// =====================================
// START SERVER
// =====================================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});