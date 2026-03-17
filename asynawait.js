async function fetchData() {
    // Simulate an API call
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const data = await response.json();
        console.log("Data:", data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

fetchData();