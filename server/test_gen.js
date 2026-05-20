
async function test() {
    try {
        const response = await fetch('http://localhost:3000/api/generate-summary', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                patientName: "John Doe",
                roomNumber: "101",
                clinicalStatus: "Stable, resting comfortably."
            })
        });

        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Response:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("Error:", e);
    }
}

test();
