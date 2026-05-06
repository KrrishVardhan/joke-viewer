import { useEffect, useState } from "react";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJoke = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomjokes"
      );

      const result = await response.json();

      const jokes = result.data.data;

      const randomIndex = Math.floor(
        Math.random() * jokes.length
      );

      setJoke(jokes[randomIndex]);
    } catch (error) {
      console.log("Error fetching joke:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>Random Joke</h1>

      <h2>{joke.content}</h2>

      <button onClick={fetchJoke}>
        Get Another Joke
      </button>
    </div>
  );
}

export default App;