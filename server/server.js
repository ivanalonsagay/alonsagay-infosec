const express = require('express');

const app = express();

app.use(express.json());
app.use(express.urlencoded ({extended:true}));

app.get('/', (request, response) => {
    response.send('Hej, Mark Kieth Ivan Alonsagay!');
});


app.post('/greetings', (request,response) => {
    try{
        const { name, course, section} = request.body;
        response.status(200).json({ 
            name: name,
            course: course,
            section: section,
            message: `Hello, ${name}! You are enrolled in ${course} of the course ${section}.`
        });
    } catch (error){
        response.status(500).json({message: "An error occurred.",
            error
         });
    }
});

app.post('/login', (request, response) => {
    try{
        const { username, password } = request.body;

        if (username === 'admin' && password === '1234') {
            response.status(200).json({ 
                message: 'Login successful',
                success: true
            });
        } else {
            response.status(401).json({ 
                message: 'Invalid credentials',
                success: false
            });
        }
        
    } catch (error) {
        response.status(500).json({  message: 'Error loggin in',
            error
         });
    }
});

app.listen (8000, error => {
    if (error){
        console.log("Failed to start server");
        console.log("error", error);

    }
    console.log("server is running now at 8000");

});

