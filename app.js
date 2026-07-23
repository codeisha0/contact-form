import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = "https://daxphuqyhasrpuhbaqgh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRheHBodXF5aGFzcnB1aGJhcWdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ2MjMyMDEsImV4cCI6MjEwMDE5OTIwMX0.za3WF_gTJuxzjuaBVdASuvQFTM_bF9ju7hm2H1Jc52g";

const supabase = createClient(supabaseUrl, supabaseKey);

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const gender = document.getElementById("gender").value;

    const { data, error } = await supabase
        .from("contacts")
        .insert([
            {
                name: name,
                gender: gender
            }
        ]);

    const message = document.getElementById("message");

    if (error) {
        console.error(error);
        message.innerText = "Error: " + error.message;
        message.style.color = "red";
    } else {
        message.innerText = "Data inserted successfully!";
        message.style.color = "green";

        form.reset();
    }

});